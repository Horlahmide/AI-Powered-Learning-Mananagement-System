import React from 'react';
import styles from './ProcessingStatus.module.css';

const ProcessingStatus = () => {
  return (
    <div className={`card ${styles.processingCard}`}>
      <div className={styles.leftIndicator}></div>
      <div className={styles.iconWrapper}>
        <span className="material-symbols-rounded filled">description</span>
      </div>
      <div className={styles.info}>
        <span className={styles.filename}>Macroeconomics_Ch4.pdf</span>
        <span className={styles.statusText}>Extracting concepts...</span>
      </div>
      <div className={styles.spinner}>
        <span className="material-symbols-rounded">sync</span>
      </div>
    </div>
  );
};

export default ProcessingStatus;
