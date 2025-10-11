//이미지 업로드(임시 미리보기)와 텍스트 작성

import React, { useState } from "react";

export default function UploadModal({ onUpload, onClose }) {
    const [image, setImage] = useState(null);
    const [caption, setCaption] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(URL.createObjectURL(file));
    };

    const handleSubmit = () => {
        const newFeed = {
            id: Date.now(),
            image,
            caption,
            likes: 0,
            comments: [],
        };
        onUpload(newFeed);
    };

    return (
        <div
            style={{
                objectFit: "cover", // 인스타처럼 꽉 차게
                border: "1px solid #aaa",
                borderRadius: "10px",
                padding: "10px",
                marginTop: "10px",
                width: "320px",
            }}
        >
            <h3>새 피드 업로드</h3>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {image && (
                <div
                    style={{
                        width: "300px",
                        height: "300px",
                        overflow: "hidden",
                        borderRadius: "10px",
                        marginTop: "10px",
                    }}
                >
                    <img
                        src={image}
                        alt="preview"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover", // 인스타처럼 꽉 채움
                        }}
                    />
                </div>
            )}
            <textarea
                placeholder="이미지에 어울리는 당신의 감정을 올려주세요"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                style={{ width: "100%", marginTop: "10px" }}
            />
            <button onClick={handleSubmit}>업로드</button>
            <button onClick={onClose}>닫기</button>
        </div>
    );
}
