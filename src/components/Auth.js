import React, { useState } from "react";
import { auth } from "../firebase-config";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  GithubAuthProvider,
  signInWithPopup 
} from "firebase/auth";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 이메일 회원가입 및 로그인 
  const handleEmailAuth = async (type) => {
    try {
      if (type === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("회원가입 성공!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // 구글 인증 (필수 조건) 
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  // 깃허브 로그인 추가
  const handleGithubLogin = async () => {
    const provider = new GithubAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      alert("GitHub 로그인 성공!");
    } catch (err) {
      // 이미 동일한 이메일로 가입된 경우 에러가 발생할 수 있습니다.
      console.error(err.code);
      if (err.code === "auth/account-exists-with-different-credential") {
        alert("이미 다른 인증 방식으로 가입된 이메일입니다.");
      }
    }
  };  

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4">Post Board</h2>
      <input className="form-control mb-2" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="form-control mb-3" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100 mb-2" onClick={() => handleEmailAuth("login")}>Log In</button>
      <button className="btn btn-link w-100 mb-3" onClick={() => handleEmailAuth("signup")}>Create Account</button>
      <hr />
      <button className="btn btn-outline-danger w-100" onClick={handleGoogleLogin}>구글로 로그인</button>
      <button className="btn btn-outline-dark w-100" onClick={handleGithubLogin}>깃허브로 로그인</button>
    </div>
  );
};

export default Auth;