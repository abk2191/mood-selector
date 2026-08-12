import { useState, useEffect } from "react";

function App() {
  const [currentMood, setCurrentMood] = useState("");

  // Load mood from localStorage when component mounts
  useEffect(() => {
    const savedMood = localStorage.getItem("selectedMood");
    if (savedMood) {
      setCurrentMood(savedMood);
    }
  }, []);

  const handleEmojiClick = (mood) => {
    setCurrentMood(mood);
    // Save mood to localStorage
    localStorage.setItem("selectedMood", mood);
  };

  return (
    <>
      <div className="container">
        <p className="mood-text">{currentMood}</p>
        <div className="wrapper">
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Happy" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Happy")}
          >
            <p>😊</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Sad" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Sad")}
          >
            <p>😔</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Angry" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Angry")}
          >
            <p>😡</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Tired" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Tired")}
          >
            <p>😴</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Cool" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Cool")}
          >
            <p>😎</p>
          </div>
        </div>
        <div className="wrapper">
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Anxious" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Anxious")}
          >
            <p>😰</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Relieved" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Relieved")}
          >
            <p>😌</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Thoughtful" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Thoughtful")}
          >
            <p>🤔</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Loving" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Loving")}
          >
            <p>🥰</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Annoyed" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Annoyed")}
          >
            <p>😒</p>
          </div>
        </div>
        <div className="wrapper">
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Amused" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Amused")}
          >
            <p>😏</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Proud" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Proud")}
          >
            <p>😤</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Grateful" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Grateful")}
          >
            <p>🙏</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor: currentMood === "Bored" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Bored")}
          >
            <p>😑</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Hopeful" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Hopeful")}
          >
            <p>🤞</p>
          </div>
        </div>
        <div className="wrapper">
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Sarcastic" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Sarcastic")}
          >
            <p>🙄</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Nostalgic" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Nostalgic")}
          >
            <p>🥲</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Curious" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Curious")}
          >
            <p>🧐</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Wondering" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Wondering")}
          >
            <p>😒</p>
          </div>
          <div
            className="emoji-cont"
            style={{
              backgroundColor:
                currentMood === "Peaceful" ? "#d6e9f8" : "inherit",
            }}
            onClick={() => handleEmojiClick("Peaceful")}
          >
            <p>☺️</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
