import { useEffect, useState } from "react";

function PomodoroModule() {
  const START_TIME = 25 * 60;

  const [seconds, setSeconds] = useState(START_TIME);
  const [isRunning, setIsRunning] = useState(false);

  const minutes = Math.floor(seconds / 60);
  const restSeconds = seconds % 60;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 0) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  function resetTimer() {
    setIsRunning(false);
    setSeconds(START_TIME);
  }

  return (
    <div>
      <h2>Pomodoro</h2>

      <h1>
        {minutes}:{restSeconds.toString().padStart(2, "0")}
      </h1>

      <button onClick={() => setIsRunning(true)}>
        Start
      </button>

      <button onClick={() => setIsRunning(false)}>
        Stop
      </button>

      <button onClick={resetTimer}>
        Reset
      </button>
    </div>
  );
}
export default PomodoroModule;