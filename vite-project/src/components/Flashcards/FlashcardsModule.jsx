import { useState, useEffect } from "react";
import Flashcard from "./Flashcard";

function FlashcardsModule({ topic }) {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!topic) return;

    fetch(`/data/topics/${topic}.json`)
      .then(res => {
        if (!res.ok) throw new Error("Nie znaleziono pliku JSON");
        return res.json();
      })
      .then(data => {
        setCards(data.questions); 
        setCurrentIndex(0);
      })
      .catch(err => console.error(err));
  }, [topic]);

  if (cards.length === 0) return <p>Loading...</p>;

  const current = cards[currentIndex];

  return (
    <div>
      <Flashcard
        question={current.question}
        answer={current.answer}
        index={currentIndex}
      />

      <p>{currentIndex + 1} / {cards.length}</p>

      <button
        onClick={() => setCurrentIndex(prev => Math.max(prev - 1, 0))}
        disabled={currentIndex === 0}
      >
        Previous
      </button>

      <button
        onClick={() => setCurrentIndex(prev => Math.min(prev + 1, cards.length - 1))}
        disabled={currentIndex === cards.length - 1}
      >
        Next
      </button>
    </div>
  );
}
export default FlashcardsModule;