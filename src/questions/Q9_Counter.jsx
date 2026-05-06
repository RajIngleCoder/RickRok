import { useState } from 'react';

function Q9_Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter</h2>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>+ Increment</button>
      &nbsp;
      <button onClick={() => setCount(count - 1)}>− Decrement</button>
    </div>
  );
}

export default Q9_Counter;
