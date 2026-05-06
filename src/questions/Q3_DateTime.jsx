function Q3_DateTime() {
  const now = new Date().toLocaleString();
  return (
    <div>
      <p>Current date &amp; time is: {now}</p>
    </div>
  );
}

export default Q3_DateTime;
