import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase-config";
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  doc, updateDoc, deleteDoc, serverTimestamp 
} from "firebase/firestore";

const Board = () => {
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);
  const [editingId, setEditingId] = useState(null); // 수정 모드 상태
  const [editContent, setEditContent] = useState("");

  // 글 등록 (Create)
  const onSubmit = async (e) => {
    e.preventDefault();
    if (content.trim() === "" || !auth.currentUser) return;

    await addDoc(collection(db, "posts"), {
      content: content,
      date: serverTimestamp(), // 클라이언트 시간 대신 서버 시간 권장
      uid: auth.currentUser.uid,
      email: auth.currentUser.email
    });
    setContent("");
  };

  // 글 삭제 (Delete)
  const onDelete = async (id) => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      await deleteDoc(doc(db, "posts", id));
    }
  };

  // 수정 모드 진입
  const toggleEditing = (post) => {
    setEditingId(post.id);
    setEditContent(post.content);
  };

  // 글 수정 완료 (Update)
  const onUpdate = async (e) => {
    e.preventDefault();
    if (editContent.trim() === "") return;

    await updateDoc(doc(db, "posts", editingId), {
      content: editContent,
      updatedAt: serverTimestamp()
    });
    setEditingId(null);
  };

  // 글 목록 조회 (실시간)
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postArray = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(postArray);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="mt-4">
      <form onSubmit={onSubmit} className="mb-4">
        <div className="input-group">
          <input className="form-control" value={content} onChange={(e) => setContent(e.target.value)} placeholder="내용을 입력하세요..." />
          <button className="btn btn-success" type="submit">Post</button>
        </div>
      </form>

      <h4>Post List</h4>
      <ul className="list-group">
        {posts.map((post) => (
          <li key={post.id} className="list-group-item d-flex justify-content-between align-items-center">
            {editingId === post.id ? (
              <form onSubmit={onUpdate} className="w-100 d-flex">
                <input className="form-control me-2" value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                <button className="btn btn-primary btn-sm me-1" type="submit">Save</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
              </form>
            ) : (
              <>
                <div>
                  <span className="badge bg-light text-dark me-2">{post.email}</span>
                  <span>{post.content}</span>
                </div>
                {/* 본인이 쓴 글일 때만 수정/삭제 버튼 노출 */}
                {auth.currentUser && post.uid === auth.currentUser.uid && (
                  <div>
                    <button className="btn btn-outline-warning btn-sm me-1" onClick={() => toggleEditing(post)}>Edit</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(post.id)}>Delete</button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Board;