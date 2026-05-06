import React from 'react';
import styles from './ResultsHeader.module.css';

const ResultsHeader = () => {
  return (
    <div className={styles.headerSection}>
      <div className={styles.titleArea}>
        <div className={styles.metaInfo}>
          <span className={styles.badge}>ECONOMICS 101</span>
          <span className={styles.timestamp}>Processed 2 mins ago</span>
        </div>
        <h1>Macroeconomic Policy Impact Analysis</h1>
      </div>
      <div className={styles.actions}>
        <button className={styles.btnOutline}>
          <span className="material-symbols-rounded">picture_as_pdf</span>
          Export to PDF
        </button>
        <button className={styles.btnOutline}>
          <span className="material-symbols-rounded">bookmark</span>
          Save to Vault
        </button>
        <button className={styles.btnPrimary}>
          <span className="material-symbols-rounded filled">neurology</span>
          Generate Questions
        </button>
      </div>
    </div>
  );
};

export default ResultsHeader;
