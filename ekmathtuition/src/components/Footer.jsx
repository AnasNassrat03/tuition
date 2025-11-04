import React from 'react';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; {new Date().getFullYear()} Ekmathtuition. All rights reserved.</p>
        <p>Contact: ekmathtuition@gmail.com</p>
      </div>
    </footer>
  );
};

export default Footer;
