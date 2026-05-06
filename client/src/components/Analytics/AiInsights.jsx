import React from 'react';
import styles from './AiInsights.module.css';

const AiInsights = () => {
  return (
    <div className={`card ${styles.insightsCard}`}>
      <div className={styles.header}>
        <span className={`material-symbols-rounded filled ${styles.icon}`}>lightbulb</span>
        <span className={styles.headerTitle}>AI INSIGHTS</span>
      </div>
      
      <h2 className={styles.mainTitle}>Your focus is shifting, Alex.</h2>
      
      <p className={styles.description}>
        You've spent 40% more time on <span className={styles.highlight}>Molecular Biology</span> this week, but your recall in <span className={styles.highlight}>Modern History</span> has dropped by 15%. Consider a quick 20-min review session tonight to maintain your streak.
      </p>
      
      <div className={styles.actionRow}>
        <button className={styles.btnPrimary}>
          Start Review Session
        </button>
        <button className={styles.btnSecondary}>
          <span className="material-symbols-rounded">more_horiz</span>
        </button>
      </div>

      <div className={styles.bgDecoration}></div>
    </div>
  );
};

export default AiInsights;
