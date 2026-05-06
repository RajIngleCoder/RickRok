import { useState } from 'react';

function Q10_InputLog() {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    console.log('Current input value:', e.target.value);
  };

  return (
    <div>
      <h2>Input Field — Logs Every Keystroke</h2>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
      />
      <p>Current value: <strong>{value}</strong></p>
      <p><em>(Open browser console to see every keystroke logged)</em></p>
    </div>
  );
}

export default Q10_InputLog;
