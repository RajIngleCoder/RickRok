import { useState } from 'react';

function Q11_ColorButton() {
  const [bgColor, setBgColor] = useState('#ffffff');
  const [clicked, setClicked] = useState(false);

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
  let colorIndex = 0;

  const handleClick = () => {
    colorIndex = (colorIndex + 1) % colors.length;
    setBgColor(colors[Math.floor(Math.random() * colors.length)]);
    setClicked(true);
  };

  return (
    <div>
      <h2>Color-Changing Button</h2>
      <p>Click the button to change its background color.</p>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: bgColor,
          padding: '12px 24px',
          fontSize: '16px',
          border: '2px solid #333',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
      >
        Click Me!
      </button>
      {clicked && <p>Current color: <strong>{bgColor}</strong></p>}
    </div>
  );
}

export default Q11_ColorButton;
