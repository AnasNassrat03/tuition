import React from 'react';
import styles from '../styles/Home.module.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>Master Maths with Confidence</h1>
        <p>Ekmathtuition offers expert tutoring for GCSE & A-Level students, designed to boost understanding, confidence, and exam performance.</p>
        <Link to="/booking" className={styles.ctaButton}>Book a Session</Link>
      </section>

      <section className={styles.services}>
        <h2>Our Tutoring Focus</h2>
        <ul>
          <li>🧠 1-on-1 Personalised Tutoring</li>
          <li>📘 GCSE & A-Level Maths Support</li>
          <li>📊 Exam Techniques & Practice</li>
          <li>📅 Flexible Scheduling</li>
        </ul>
      </section>

      <section className={styles.why}>
        <h2>Why Choose Ekmathtuition?</h2>
        <p>
          With years of experience, a results-driven approach, and a passion for education, we help students not just pass — but excel.
        </p>
        <ul>
          <li>✅ Qualified & Experienced Tutor</li>
          <li>✅ Proven Exam Success</li>
          <li>✅ Patient, Supportive Teaching</li>
        </ul>
      </section>
    </div>
  );
};

export default Home;
