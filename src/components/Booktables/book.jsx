import React, { useState } from 'react';
import Styles from './Book.module.css';

const Book = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    persons: '',
    date: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (error) setError('');
  };

  // Validate email  
  const validateEmail = (email) => {
    if (
      !email.includes('@') ||
      !email.includes('.') ||
      email.startsWith('@') ||
      email.endsWith('.') ||
      email.indexOf('@') > email.lastIndexOf('.') ||
      email.includes(' ')
    ) {
      return false;
    }
    return true;
  };

  // Validate phone number 
  const validateNepalPhone = (phone) => {
    const cleaned = phone.replace(/\s|-/g, '');

    // Remove country code if present
    const number = cleaned.startsWith('+977') ? cleaned.slice(4) : cleaned;

    // Mobile: starts with 98/97/96 and exactly 10 digits
    if (
      (number.startsWith('98') || number.startsWith('97') || number.startsWith('96')) &&
      number.length === 10
    ) {
      return true;
    }

    // Landline: starts with 0, and total length 9 or 10
    if (number.startsWith('0') && number.length >= 9 && number.length <= 10) {
      return true;
    }

    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, email, persons, date } = formData;

    if (!name.trim()) {
      setError('❗ Please enter your name.');
      return;
    }

    if (!phone.trim()) {
      setError('❗ Please enter your phone number.');
      return;
    }

    if (!validateNepalPhone(phone)) {
      setError('❗ Invalid Nepal phone number. Use 9812345678 or +9779812345678 or 014123456.');
      return;
    }

    if (!email.trim()) {
      setError('❗ Please enter your email address.');
      return;
    }

    if (!validateEmail(email)) {
      setError('❗ Invalid email format. Example: yourname@example.com');
      return;
    }

    if (!persons) {
      setError('❗ Please select the number of persons.');
      return;
    }

    if (!date) {
      setError('❗ Please select a date.');
      return;
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('❗ Please choose a future date.');
      return;
    }

    setError('');
    console.log('Booking Data Submitted:', formData);
    alert('✅ Table Booked Successfully!');

    setFormData({
      name: '',
      phone: '',
      email: '',
      persons: '',
      date: '',
    });
  };

  return (
    <div className={Styles.bookingContainer}>
      <div className={Styles.bookingBox}>
        <h1 className={Styles.title}>Book A Table</h1>
        <form onSubmit={handleSubmit} className={Styles.bookingForm}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className={Styles.inputField}
          />

          <input
            type="number"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className={Styles.inputField}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className={Styles.inputField}
          />

          <div className={Styles.selectWrapper}>
            <select
              name="persons"
              value={formData.persons}
              onChange={handleChange}
              required
              className={Styles.inputField}
            >
              <option value="" disabled>How many persons?</option>
              {[...Array(10).keys()].map((i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
          </div>

          <div className={Styles.dateInputWrapper}>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className={Styles.inputField}
            />
          </div>

          {error && <div className={Styles.errorMessage}>{error}</div>}

          <button type="submit" className={Styles.bookNowButton}>
            BOOK NOW
          </button>
        </form>
      </div>
    </div>
  );
};

export default Book;