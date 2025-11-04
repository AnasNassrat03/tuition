import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Navbar.module.css'; // updated path

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <h1 className={styles.logo}>Ekmathtuition</h1>
      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/booking">Book</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
