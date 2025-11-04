import React, { useEffect, useState } from 'react';
import styles from '../styles/Admin.module.css';

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [newDate, setNewDate] = useState('');
  const [newSlots, setNewSlots] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, availabilityRes] = await Promise.all([
          fetch('http://localhost:5050/admin/bookings'),
          fetch('http://localhost:5050/admin/availability'),
        ]);
        setBookings(await bookingsRes.json());
        const today = new Date().toISOString().split('T')[0];
        const rawAvailability = await availabilityRes.json();
        const futureAvailability = rawAvailability.filter(a => a.date >= today);
        setAvailability(futureAvailability);
        
      } catch {
        setError('❌ Failed to load data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const cancelBooking = async (id) => {
    await fetch(`http://localhost:5050/admin/bookings/${id}`, { method: 'DELETE' });
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const updateAvailability = async () => {
    const slots = newSlots.split(',').map((s) => s.trim());
    const res = await fetch(`http://localhost:5050/admin/availability/${newDate}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slots }),
    });
    const updated = await res.json();
    setAvailability((prev) => [...prev.filter((a) => a.date !== newDate), updated]);
    setNewDate('');
    setNewSlots('');
  };

  return (
    <div className={styles.container}>
      <h2>📋 Admin Panel</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className={styles.error}>{error}</p>
      ) : (
        <>
          {/* BOOKINGS ROTA */}
          <section className={styles.section}>
            <h3>Bookings Rota</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.name}</td>
                    <td>{b.email}</td>
                    <td>{b.date}</td>
                    <td>{b.time}</td>
                    <td>
                      <button className={styles.cancelBtn} onClick={() => cancelBooking(b.id)}>
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* AVAILABILITY TABLE */}
          <section className={styles.section}>
            <h3>Available Slots</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time Slots</th>
                </tr>
              </thead>
              <tbody>
                {availability.map((a) => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td>{a.slots.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className={styles.addAvailability}>
              <h4>Update/Add Availability</h4>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className={styles.input}
              />
              <input
                type="text"
                placeholder="e.g., 18:00, 19:00"
                value={newSlots}
                onChange={(e) => setNewSlots(e.target.value)}
                className={styles.input}
              />
              <button className={styles.saveBtn} onClick={updateAvailability}>
                Save Slots
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Admin;
