import React, { useState, useEffect } from "react";
import { auth } from "./firebase-config"; // 설정한 firebase 파일 불러오기
import { onAuthStateChanged, signOut } from "firebase/auth";
import Auth from "./components/Auth";   // 로그인 컴포넌트
import Board from "./components/Board"; // 게시판 컴포넌트
import 'bootstrap/dist/css/bootstrap.min.css'; // 부트스트랩 적용

function App() {
  const [init, setInit] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 인증 상태 감시 (onAuthStateChanged) 
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true); // 로그인 성공 시
      } else {
        setIsLoggedIn(false); // 로그아웃 시
      }
      setInit(true); // 초기화 완료
    });
  }, []);

  const onLogOut = () => {
    signOut(auth);
  };

  return (
    <div className="container mt-5">
      {init ? (
        <>
          {isLoggedIn ? (
            <>
              {/* 로그인 성공 시 게시판과 로그아웃 버튼 표시 [cite: 11, 69] */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Post Board</h2>
                <button className="btn btn-danger" onClick={onLogOut}>Log Out</button>
              </div>
              <Board />
            </>
          ) : (
            /* 로그인 전에는 로그인/회원가입 화면 표시  */
            <Auth />
          )}
        </>
      ) : (
        "Initializing..."
      )}
      <footer className="mt-5 text-center text-muted">
        &copy; {new Date().getFullYear()} 그린온라인캠프 2차 과제 [cite: 81]
      </footer>
    </div>
  );
}

export default App;