import { useState } from 'react';

function Q14_Dropdown() {
  const [selected, setSelected] = useState('');

  const options = ['React', 'Angular', 'Vue', 'Svelte', 'Next.js'];

  return (
    <div>
      <h2>Dropdown — Updates State on Selection</h2>
      <label htmlFor="framework-select">Choose a Framework: </label>
      <select
        id="framework-select"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">-- Select --</option>
        {options.map((opt, index) => (
          <option key={index} value={opt}>{opt}</option>
        ))}
      </select>
      {selected && (
        <p>You selected: <strong>{selected}</strong></p>
      )}
    </div>
  );
}

export default Q14_Dropdown;
