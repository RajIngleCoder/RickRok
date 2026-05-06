// Student component
function Q7_Student(props) {
  return (
    <div>
      <h1>Student Details</h1>
      {props.data.map((stud, index) => (
        <p key={index}>
          <strong>Name:</strong> {stud.name} &nbsp;|&nbsp;
          <strong>Roll No:</strong> {stud.rollNo} &nbsp;|&nbsp;
          <strong>Age:</strong> {stud.age}
        </p>
      ))}
    </div>
  );
}

// App-level wrapper for Q7
function Q7_StudentApp() {
  const StudArray = [
    { name: "John",  rollNo: "123", age: "20" },
    { name: "Alice", rollNo: "124", age: "21" },
    { name: "Bob",   rollNo: "125", age: "22" },
  ];

  return (
    <div>
      <Q7_Student data={StudArray} />
    </div>
  );
}

export default Q7_StudentApp;
