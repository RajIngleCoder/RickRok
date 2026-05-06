function Child() {
  return <h3>This is a Child Component</h3>;
}

function Q5_Nested() {
  return (
    <div>
      <h1>This is a Parent Component</h1>
      <Child />
    </div>
  );
}

export default Q5_Nested;
