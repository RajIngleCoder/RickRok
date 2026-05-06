import { useState } from 'react';

function Q15_AadharForm() {
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    gender: '',
    address: '',
    phone: '',
    aadharNo: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Aadhar Registration Submitted!\n\n` +
      `Full Name : ${form.fullName}\n` +
      `DOB       : ${form.dob}\n` +
      `Gender    : ${form.gender}\n` +
      `Address   : ${form.address}\n` +
      `Phone     : ${form.phone}\n` +
      `Aadhar No : ${form.aadharNo}`
    );
  };

  return (
    <div>
      <h2>Aadhar Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name: </label>
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" />
        </div>
        <br />
        <div>
          <label>Date of Birth: </label>
          <input type="date" name="dob" value={form.dob} onChange={handleChange} />
        </div>
        <br />
        <div>
          <label>Gender: </label>
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">-- Select --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <br />
        <div>
          <label>Address: </label>
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Enter full address" rows="3" />
        </div>
        <br />
        <div>
          <label>Phone Number: </label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit phone number" />
        </div>
        <br />
        <div>
          <label>Aadhar Number: </label>
          <input type="text" name="aadharNo" value={form.aadharNo} onChange={handleChange} placeholder="12-digit Aadhar number" maxLength="12" />
        </div>
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Q15_AadharForm;
