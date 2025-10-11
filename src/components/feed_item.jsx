import React, { useState } from "react";
import "../styles/feed.css";

export default function FeedItem({ feed, feeds, setFeeds }) {
    const [liked, setLiked] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [comment, setComment] = useState("");

    const toggleLike = () => {
        setLiked(!liked);
        const updatedFeeds = feeds.map((f) =>
            f.id === feed.id
                ? { ...f, likes: liked ? f.likes - 1 : f.likes + 1 }
                : f
        );
        setFeeds(updatedFeeds);
    };

    const addComment = () => {
        if (comment.trim() === "") return;
        const updatedFeeds = feeds.map((f) =>
            f.id === feed.id ? { ...f, comments: [...f.comments, comment] } : f
        );
        setFeeds(updatedFeeds);
        setComment("");
    };

    return (
        <div
            style={{
                border: "1px solid #ddd",
                marginTop: "10px",
                padding: "10px",
            }}
        >
            <img src={feed.image} alt="post" className="feed-image" />

            <p>{feed.caption}</p>
            <button onClick={toggleLike}>
                {liked ? "❤️" : "🤍"} {feed.likes}
            </button>
            <button onClick={() => setShowComments(!showComments)}>
                💬 댓글
            </button>

            {showComments && (
                <div style={{ marginTop: "10px" }}>
                    {feed.comments.map((c, idx) => (
                        <p key={idx}>- {c}</p>
                    ))}
                    <input
                        type="text"
                        placeholder="댓글 입력"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                    <button onClick={addComment}>등록</button>
                </div>
            )}
        </div>
    );
}
