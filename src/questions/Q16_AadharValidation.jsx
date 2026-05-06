import { useState } from 'react';

function Q16_AadharValidation() {
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    gender: '',
    address: '',
    phone: '',
    aadharNo: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error on change
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim())
      newErrors.fullName = 'Full name is required.';
    if (!form.dob)
      newErrors.dob = 'Date of birth is required.';
    if (!form.gender)
      newErrors.gender = 'Please select a gender.';
    if (!form.address.trim())
      newErrors.address = 'Address is required.';
    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = 'Phone must be exactly 10 digits.';
    if (!/^\d{12}$/.test(form.aadharNo))
      newErrors.aadharNo = 'Aadhar number must be exactly 12 digits.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert(
        `✅ Aadhar Registration Successful!\n\n` +
        `Full Name : ${form.fullName}\n` +
        `DOB       : ${form.dob}\n` +
        `Gender    : ${form.gender}\n` +
        `Address   : ${form.address}\n` +
        `Phone     : ${form.phone}\n` +
        `Aadhar No : ${form.aadharNo}`
      );
    }
  };

  return (
    <div>
      <h2>Aadhar Registration Form (With Validation)</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name: </label>
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" />
          {errors.fullName && <span style={{ color: 'red' }}> {errors.fullName}</span>}
        </div>
        <br />
        <div>
          <label>Date of Birth: </label>
          <input type="date" name="dob" value={form.dob} onChange={handleChange} />
          {errors.dob && <span style={{ color: 'red' }}> {errors.dob}</span>}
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
          {errors.gender && <span style={{ color: 'red' }}> {errors.gender}</span>}
        </div>
        <br />
        <div>
          <label>Address: </label>
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Enter full address" rows="3" />
          {errors.address && <span style={{ color: 'red' }}> {errors.address}</span>}
        </div>
        <br />
        <div>
          <label>Phone Number: </label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit phone number" maxLength="10" />
          {errors.phone && <span style={{ color: 'red' }}> {errors.phone}</span>}
        </div>
        <br />
        <div>
          <label>Aadhar Number: </label>
          <input type="text" name="aadharNo" value={form.aadharNo} onChange={handleChange} placeholder="12-digit Aadhar number" maxLength="12" />
          {errors.aadharNo && <span style={{ color: 'red' }}> {errors.aadharNo}</span>}
        </div>
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Q16_AadharValidation;
