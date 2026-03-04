import React from "react";
import useHomeQuestion from "../components/home_question";
import MoodSelector from "../components/home_mood_selector";

export default function HomePage() {
  const { todayQuestion, todayQuote } = useHomeQuestion();

  return (
    <div>
      <div>
        <h2>오늘의 명언 - {todayQuote}</h2>
      </div>

      <hr/>

      {todayQuestion ? (
        <div>
          <h1>{todayQuestion.question}</h1>
          <hr />

          <MoodSelector moods={todayQuestion.moods} />
        </div>
      ) : (
        <p>질문을 불러오는 중...</p>
      )}
      
    </div>
  );
}
