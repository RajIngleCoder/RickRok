import { useState } from 'react';

function Q13_DisableButton() {
  const [clicks, setClicks] = useState(0);
  const isDisabled = clicks >= 3;

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return (
    <div>
      <h2>Self-Disabling Button</h2>
      <p>This button disables itself after <strong>3 clicks</strong>.</p>
      <p>Click count: <strong>{clicks}</strong> / 3</p>
      <button onClick={handleClick} disabled={isDisabled}>
        {isDisabled ? 'Disabled (3 clicks reached)' : `Click Me (${3 - clicks} left)`}
      </button>
      {isDisabled && (
        <p style={{ color: 'red' }}>Button is now disabled after 3 clicks!</p>
      )}
    </div>
  );
}

export default Q13_DisableButton;
