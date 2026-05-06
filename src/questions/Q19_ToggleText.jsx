import { useState } from 'react';

function Q19_ToggleText() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <h2>Toggle Paragraph Visibility</h2>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Hide Paragraph' : 'Show Paragraph'}
      </button>
      {visible && (
        <p>
          This paragraph is toggled using <strong>useState</strong>. 
          Click the button above to show or hide it!
        </p>
      )}
    </div>
  );
}

export default Q19_ToggleText;
