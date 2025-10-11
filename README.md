# 🌈 MoodMatch – 감정 기반 무드 피드 프로젝트

> 감정과 색으로 나를 표현하는 공간, **MoodMatch**  
> 이곳에서는 사용자가 자신만의 분위기와 감정을 이미지로 공유하고,  
> 다른 사람들의 감정 피드에 공감(❤️)과 댓글(💬)을 남길 수 있습니다.

---

## 📸 주요 기능 (Feed Part)

| 기능 | 설명 |
|------|------|
| 📷 **이미지 업로드** | 사진과 감정(캡션)을 함께 업로드할 수 있습니다. |
| ❤️ **좋아요 기능** | 게시물에 좋아요를 누르고 해제할 수 있습니다. |
| 💬 **댓글 기능** | 게시글에 댓글을 작성하고 소통할 수 있습니다. |
| 🧭 **피드 정렬** | 업로드된 게시물은 최신순으로 정렬됩니다. |
| 📱 **정사각형 이미지 표시** | 인스타그램 스타일로 이미지가 1:1 비율로 잘려 표시됩니다. |

---

## 🛠️ 기술 스택

| 영역 | 기술 |
|------|------|
| **Frontend** | React (CRA) + JSX + CSS-in-JS |
| **State Management** | useState / props drilling |
| **Backend (연동 예정)** | Node.js + Express + MariaDB |
| **Image Upload (추후)** | Firebase Storage or Cloudinary |
| **Version Control** | Git + GitHub |

---

## 🧱 프로젝트 구조

```bash
src/
 ├─ components/
 │   ├─ FeedItem.jsx        # 피드 카드 (좋아요 / 댓글)
 │   ├─ FeedList.jsx        # 피드 목록
 │   ├─ UploadModal.jsx     # 이미지 업로드 창
 │   └─ CommentModal.jsx    # 댓글 모달 (추가 예정)
 ├─ pages/
 │   └─ FeedPage.jsx        # 피드 전체 페이지
 ├─ assets/
 │   └─ sample.jpg          # 샘플 이미지
 ├─ App.js
 └─ index.js
