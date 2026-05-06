import React from 'react';
import styles from './WelcomeSection.module.css';

const WelcomeSection = () => {
  return (
    <div className={styles.welcomeSection}>
      <div className={styles.welcomeText}>
        <h1>Good morning, Alex</h1>
        <p>Ready to master Macroeconomics today?</p>
      </div>
      <div className={styles.welcomeActions}>
        <button className={styles.btnSecondary}>
          <span className={`material-symbols-rounded ${styles.icon}`}>description</span>
          Upload PDF
        </button>
        <button className={styles.btnPrimary}>
          <span className={`material-symbols-rounded filled ${styles.icon}`}>play_arrow</span>
          New Study Session
        </button>
      </div>
    </div>
  );
};

export default WelcomeSection;
