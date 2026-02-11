import { useEffect, useState } from "react";
import LearningContent from "./LearningContent";


function PomodoroModule({ topicData }) {
    const START_TIME = (topicData?.estimatedMinutes || 25) * 60;
  
    const [seconds, setSeconds] = useState(START_TIME);
    const [isRunning, setIsRunning] = useState(false);
    const [completedSessions, setCompletedSessions] = useState(0);
  
    const minutes = Math.floor(seconds / 60);
    const restSeconds = seconds % 60;
  
    useEffect(() => {
      if (!isRunning) return;
  
      const interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 0) {
            setIsRunning(false);
            setCompletedSessions(prev => prev + 1); 
            return START_TIME;
          }
          return prev - 1;
        });
      }, 1000);
  
      return () => clearInterval(interval);
    }, [isRunning, START_TIME]);
  
    useEffect(() => {
      setSeconds(START_TIME);
    }, [START_TIME]);
  
    function resetTimer() {
      setIsRunning(false);
      setSeconds(START_TIME);
    }
  
    return (
      <div>
        <h2>{topicData?.title || "Pomodoro"}</h2>
  
        {topicData && <LearningContent learningContent={topicData.learningContent} />}
  
        <h1>
          {minutes}:{restSeconds.toString().padStart(2, "0")}
        </h1>
  
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
  
        <p>Ukończone sesje: {completedSessions}</p>
      </div>
    );
  }
  
export default PomodoroModule;