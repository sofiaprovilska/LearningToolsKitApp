import { useState } from 'react'
import TopicSelector from "./components/TopicSelector";
import Navigation from "./components/Navigation";
import PomodoroModule from "./components/PomodoroModule";
import FlashcardsModule from "./components/FlashcardsModule";
import './App.css'

function App() {
    const [activeTab, setActiveTab] = useState("pomodoro");
    const [selectedTopic, setSelectedTopic] = useState(null);
    return(
      <h1>HELLO REACT</h1>,
      <div >
      <h1>Learning Tools Kit</h1>

      <TopicSelector setSelectedTopic={setSelectedTopic} />

      <Navigation setActiveTab={setActiveTab} />
      <nav>
        <button onClick={() => setActiveTab("pomodoro")}>
          Pomodoro
        </button>

        <button onClick={() => setActiveTab("flashcards")}>
          Flashcards
        </button>
      </nav>


      {activeTab === 'pomodoro' ? (
        <PomodoroModule topic={selectedTopic} />
      ) : (
        <FlashcardsModule topic={selectedTopic} />
      )}
    </div>
    );
  
}

export default App
