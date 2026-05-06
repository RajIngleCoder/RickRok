import { useState } from 'react';

function QB1_TravelForm() {
  const [form, setForm] = useState({
    passengerName: '',
    from: '',
    to: '',
    travelDate: '',
    seats: '1',
    travelClass: 'Economy',
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ ...form });
  };

  const handleReset = () => {
    setForm({ passengerName: '', from: '', to: '', travelDate: '', seats: '1', travelClass: 'Economy' });
    setSubmitted(null);
  };

  return (
    <div>
      <h2>✈️ Travel Booking Reservation System</h2>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Passenger Name: </label>
            <input type="text" name="passengerName" value={form.passengerName} onChange={handleChange} placeholder="Enter full name" required />
          </div>
          <br />
          <div>
            <label>From (City): </label>
            <input type="text" name="from" value={form.from} onChange={handleChange} placeholder="Departure city" required />
          </div>
          <br />
          <div>
            <label>To (City): </label>
            <input type="text" name="to" value={form.to} onChange={handleChange} placeholder="Destination city" required />
          </div>
          <br />
          <div>
            <label>Travel Date: </label>
            <input type="date" name="travelDate" value={form.travelDate} onChange={handleChange} required />
          </div>
          <br />
          <div>
            <label>Number of Seats: </label>
            <input type="number" name="seats" value={form.seats} onChange={handleChange} min="1" max="10" required />
          </div>
          <br />
          <div>
            <label>Travel Class: </label>
            <select name="travelClass" value={form.travelClass} onChange={handleChange}>
              <option value="Economy">Economy</option>
              <option value="Business">Business</option>
              <option value="First Class">First Class</option>
            </select>
          </div>
          <br />
          <button type="submit">Book Now</button>
        </form>
      ) : (
        <div style={{ background: '#e8f5e9', padding: '20px', borderRadius: '8px', marginTop: '16px' }}>
          <h3>✅ Booking Confirmed!</h3>
          <table>
            <tbody>
              <tr><td><strong>Passenger Name</strong></td><td>: {submitted.passengerName}</td></tr>
              <tr><td><strong>From</strong></td><td>: {submitted.from}</td></tr>
              <tr><td><strong>To</strong></td><td>: {submitted.to}</td></tr>
              <tr><td><strong>Travel Date</strong></td><td>: {submitted.travelDate}</td></tr>
              <tr><td><strong>Seats</strong></td><td>: {submitted.seats}</td></tr>
              <tr><td><strong>Class</strong></td><td>: {submitted.travelClass}</td></tr>
            </tbody>
          </table>
          <br />
          <button onClick={handleReset}>Book Another</button>
        </div>
      )}
    </div>
  );
}

export default QB1_TravelForm;
