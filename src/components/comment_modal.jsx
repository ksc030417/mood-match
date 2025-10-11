import React, { useState } from "react";

export default function CommentModal({ comments, onAddComment, onClose }) {
    const [text, setText] = useState("");

    const handleSubmit = () => {
        if (text.trim() === "") return;
        onAddComment(text);
        setText("");
    };

    return (
        <div
            style={{
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                padding: "20px",
                zIndex: 1000,
            }}
        >
            <h3>댓글</h3>
            <div
                style={{
                    maxHeight: "150px",
                    overflowY: "auto",
                    marginBottom: "10px",
                }}
            >
                {comments.length ? (
                    comments.map((c, i) => <p key={i}>- {c}</p>)
                ) : (
                    <p>댓글이 없습니다.</p>
                )}
            </div>

            <input
                type="text"
                placeholder="댓글을 입력하세요"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button onClick={handleSubmit}>등록</button>
            <button onClick={onClose}>닫기</button>
        </div>
    );
}
