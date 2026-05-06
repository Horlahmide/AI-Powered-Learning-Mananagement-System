import React from 'react';
import styles from './AnalyticsHeader.module.css';

const AnalyticsHeader = () => {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>Learning Analytics</h1>
        <p className={styles.subtitle}>Tracking your progress from Sept 1, 2023 — Today</p>
      </div>
      <div className={styles.actionButtons}>
        <button className={styles.btnOutline}>
          <span className="material-symbols-rounded">calendar_month</span>
          Last 30 Days
        </button>
        <button className={styles.btnOutline}>
          <span className="material-symbols-rounded">download</span>
          Export Report
        </button>
      </div>
    </div>
  );
};

export default AnalyticsHeader;
