//피드 전체를 감싸는 메인페이지
import React, { useState } from "react";
import FeedList from "../components/feed_list";
import UploadModal from "../components/upload_modal";

export default function FeedPage() {
    const [feeds, setFeeds] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 업로드 완료 시 Feed 추가
    const handleUpload = (newFeed) => {
        setFeeds([newFeed, ...feeds]);
        setIsModalOpen(false);
    };

    return (
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
            <h1>무드매치 피드</h1>
            <button onClick={() => setIsModalOpen(true)}>📸 업로드</button>
            <FeedList feeds={feeds} setFeeds={setFeeds} />
            {isModalOpen && (
                <UploadModal
                    onUpload={handleUpload}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
}
