import { useState, useEffect } from 'react';

function Q18_Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    // Cleanup: clear interval when stopped or unmounted
    return () => clearInterval(interval);
  }, [running]);

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <h2>Timer — Seconds Elapsed</h2>
      <p style={{ fontSize: '48px', fontWeight: 'bold' }}>{seconds}s</p>
      <button onClick={() => setRunning(true)} disabled={running}>▶ Start</button>
      &nbsp;
      <button onClick={() => setRunning(false)} disabled={!running}>⏸ Pause</button>
      &nbsp;
      <button onClick={handleReset}>🔄 Reset</button>
    </div>
  );
}

export default Q18_Timer;
