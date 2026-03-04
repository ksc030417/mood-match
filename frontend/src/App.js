import { Routes, Route, Link } from "react-router-dom";
import React from "react";
import { Home, PeopleMatch, Feed, Diary, MyPage } from "./pages";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match" element={<PeopleMatch />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="/mypage" element={<MyPage />} />
      </Routes>
      <footer>
        <nav>
          <Link to="/">홈</Link> | <Link to="/match">매칭</Link> |{" "}
          <Link to="/feed">피드</Link> | <Link to="/diary">다이어리</Link> |{" "}
          <Link to="/mypage">마이페이지</Link>
        </nav>
      </footer>
    </div>
  );
}

export default App;
