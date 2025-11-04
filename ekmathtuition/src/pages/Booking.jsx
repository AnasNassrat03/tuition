import React, { useState, useEffect } from 'react';
import styles from '../styles/Booking.module.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
  });

  const [slots, setSlots] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Fetch available time slots when date changes
  useEffect(() => {
    if (formData.date) {
      fetch(`http://localhost:5050/availability/${formData.date}`)
        .then(res => res.json())
        .then(data => {
          if (data && Array.isArray(data.slots)) {
            setSlots(data.slots);
          } else {
            setSlots([]);
          }
        })
        .catch(err => {
          console.error('Fetch error:', err);
          setSlots([]);
        });
    } else {
      setSlots([]);
    }
  }, [formData.date]);

  // Submit form data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitted(false);

    try {
      const response = await fetch('http://localhost:5050/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.status === 409) {
        setError('❌ This slot is already booked. Please choose another.');
      } else if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', date: '', time: '' });
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Server error. Please try again later.');
    }
  };

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={styles.container}>
      <h2>📘 Book a 1-on-1 Maths Session</h2>
      {submitted && <p className={styles.success}>✅ Booking confirmed!</p>}
      {error && <p className={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          Name:
          <input type="text" name="name" required value={formData.name} onChange={handleChange} />
        </label>

        <label>
          Email:
          <input type="email" name="email" required value={formData.email} onChange={handleChange} />
        </label>

        <label>
          Date:
          <input
            type="date"
            name="date"
            required
            min={today}
            value={formData.date}
            onChange={handleChange}
          />
        </label>

        <label>
          Time:
          <select name="time" required value={formData.time} onChange={handleChange}>
            <option value="">Select a time slot</option>
            {slots.length > 0 ? (
              slots.map((slot, index) => (
                <option key={index} value={slot}>{slot}</option>
              ))
            ) : (
              <option disabled>No slots available</option>
            )}
          </select>
        </label>

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
};

export default Booking;
