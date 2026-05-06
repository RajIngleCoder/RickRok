// Child component
function Q6_Child(props) {
  return <h2>Hello! I am the Child Component. My name prop is: <strong>{props.name}</strong></h2>;
}

// Parent component
function Q6_Parent() {
  return (
    <div>
      <h1>This is the Parent Component</h1>
      <Q6_Child name="Propname" />
    </div>
  );
}

export default Q6_Parent;
