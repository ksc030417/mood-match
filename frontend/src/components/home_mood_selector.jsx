import React, { useState } from "react";
import MoodButtons from "./home_mood_buttons";

export default function MoodSelector({ moods }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [advice, setAdvice] = useState("");
  const [changeDailyMood, setChangeDailyMood] = useState(false);

  // 선택된 감정 받아오기
  const handleSelectMood = (moodObj) => {
    setSelectedMood(moodObj.mood);
    setAdvice(moodObj.advice);
  };

  // 재선택 (한 번만 허용)
  const resetMood = () => {
    if (changeDailyMood) {
      alert("이미 감정 변경하셨습니다.");
      return;
    }

    const ok = window.confirm("감정을 다시 선택하시겠습니까? (한 번만 변경 가능합니다)");
    if (!ok) return;

    setSelectedMood(null);
    setAdvice("");
    setChangeDailyMood(true);
  };

  return (
    <div>
      {!selectedMood && <MoodButtons moods={moods} onSelect={handleSelectMood} />}

      {selectedMood && (
        <div>
          <h3>오늘의 감정: {selectedMood}</h3>
          <p>{advice}</p>

          {!changeDailyMood ? (
            <div>
              <button onClick={resetMood}>다시 감정을 선택하시겠습니까?</button>
              <p>※ 감정 선택은 1번만 바꿀 수 있습니다. ※</p>
            </div>
          ) : null }
        </div>
      )}
    </div>
  );
}
