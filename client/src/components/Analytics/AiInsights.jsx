import React from 'react';
import styles from './AiInsights.module.css';

const AiInsights = () => {
  return (
    <div className={`card ${styles.insightsCard}`}>
      <div className={styles.accentBorder}></div>
      <div className={styles.header}>
        <span className={`material-symbols-rounded filled ${styles.icon}`}>auto_awesome</span>
        <span className={styles.headerTitle}>AI Insights</span>
      </div>
      
      <p className={styles.description}>
        Your focus is shifting, Alex. You've mastered 90% of Biology but History scores dropped by 12% this week. We suggest a quick recap session.
      </p>
      
      <div className={styles.actionRow}>
        <button className={styles.btnPrimary}>
          Start Review Session
        </button>
      </div>

      <div className={styles.bgDecoration}></div>
    </div>
  );
};

export default AiInsights;
