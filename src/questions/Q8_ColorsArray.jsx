// Colors component
function Q8_Colors(props) {
  return (
    <div>
      <h1>List of Colors</h1>
      <ul>
        {props.list.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

// App-level wrapper for Q8
function Q8_ColorsApp() {
  const ColorArray = ["Blue", "Purple", "Green", "Red", "Golden", "Pink", "Black"];

  return (
    <div>
      <Q8_Colors list={ColorArray} />
    </div>
  );
}

export default Q8_ColorsApp;
