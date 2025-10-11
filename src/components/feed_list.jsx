//피드 목록과 개별 피드 카드
import React from "react";
import FeedItem from "./feed_item";

export default function FeedList({ feeds, setFeeds }) {
    return (
        <div style={{ marginTop: "20px" }}>
            {feeds.length ? (
                feeds.map((feed) => (
                    <FeedItem
                        key={feed.id}
                        feed={feed}
                        feeds={feeds}
                        setFeeds={setFeeds}
                    />
                ))
            ) : (
                <p>게시물이 없습니다.</p>
            )}
        </div>
    );
}
