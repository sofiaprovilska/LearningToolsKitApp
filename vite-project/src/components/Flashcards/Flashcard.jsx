import { useState, useEffect } from "react";
import "./Flashcards.css";

function Flashcard({ question, answer, index }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFlipped(false);
  }, [index]);

  return (
    <div
      className={`flashcard ${flipped ? "flipped" : ""}`}
      onClick={() => setFlipped(!flipped)}
    >
      <div className="flashcard-inner">
        <div className="flashcard-front">
          {question}
        </div>
        <div className="flashcard-back">
          {answer}
        </div>
      </div>
    </div>
  );
}
export default Flashcard;