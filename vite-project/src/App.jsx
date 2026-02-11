import { useState, useEffect } from 'react'
import TopicSelector from "./components/TopicSelector";
import Navigation from "./components/Navigation";
import PomodoroModule from "./components/PomodoroModule";
import FlashcardsModule from "./components/Flashcards/FlashcardsModule";
import LearningContent from "./components/LearningContent";
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState("pomodoro");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [topicData, setTopicData] = useState(null);

  useEffect(() => {
    if (!selectedTopic) return;

    fetch(`/data/topics/${selectedTopic}.json`)
      .then(res => res.json())
      .then(data => setTopicData(data))
      .catch(err => console.error(err));
  }, [selectedTopic]);

  return (
    <div>
      <h1>Learning Tools Kit</h1>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "pomodoro" && (
        <div>
          <PomodoroModule />
          
          <div style={{ marginTop: "20px" }}>
            <button onClick={() => setSelectedTopic("react-useState")}>useState</button>
            <button onClick={() => setSelectedTopic("react-useEffect")}>useEffect</button>
          </div>

          {topicData && <LearningContent learningContent={topicData.learningContent} />}
        </div>
      )}

      {activeTab === "flashcards" && selectedTopic && (
        <FlashcardsModule topic={selectedTopic} />
      )}
    </div>
  );
}

export default App;
