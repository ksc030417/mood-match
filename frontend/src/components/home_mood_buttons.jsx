import React, { useState } from "react";

export default function MoodButtons({ moods, onSelect }) {
  const [showButtons, setShowButtons] = useState(true);

  const handleClick = (moodObj) => {
    setShowButtons(false);
    onSelect(moodObj);
  };

  if (!showButtons) return null;

  return (
    <div>
      {moods?.map((moodObj, index) => (
        <button key={index} onClick={() => handleClick(moodObj)}>
          {moodObj.mood}
        </button>
      ))}
    </div>
  );
}
