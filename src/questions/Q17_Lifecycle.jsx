import { useState, useEffect } from 'react';

function Q17_Lifecycle() {
  const [count, setCount] = useState(0);
  const [log, setLog]     = useState([]);

  const addLog = (msg) => {
    setLog((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // ComponentDidMount — runs once on mount
  useEffect(() => {
    addLog('🟢 MOUNT: Component mounted (ComponentDidMount)');

    // ComponentWillUnmount — cleanup runs on unmount
    return () => {
      console.log('🔴 UNMOUNT: Component will unmount (ComponentWillUnmount)');
    };
  }, []); // empty dependency = mount only

  // ComponentDidUpdate — runs when `count` changes
  useEffect(() => {
    if (count > 0) {
      addLog(`🔵 UPDATE: count changed to ${count} (ComponentDidUpdate)`);
    }
  }, [count]);

  return (
    <div>
      <h2>Functional Component Lifecycle Phases</h2>
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>Trigger Update (+1)</button>
      <h3>Lifecycle Log:</h3>
      <div style={{ background: '#f0f0f0', padding: '10px', borderRadius: '6px', fontFamily: 'monospace' }}>
        {log.length === 0 && <p>No events yet...</p>}
        {log.map((entry, i) => (
          <p key={i} style={{ margin: '4px 0' }}>{entry}</p>
        ))}
      </div>
      <p><em>Note: Unmount log appears in the browser console when navigating away.</em></p>
    </div>
  );
}

export default Q17_Lifecycle;
