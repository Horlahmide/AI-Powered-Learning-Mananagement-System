import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <span className={`material-symbols-rounded ${styles.icon}`}>error</span>
        <h1 className={styles.title}>404</h1>
        <p className={styles.message}>The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className={styles.homeBtn}>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
