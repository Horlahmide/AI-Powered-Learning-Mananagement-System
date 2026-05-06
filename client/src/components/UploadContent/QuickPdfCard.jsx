import React from 'react';
import styles from './QuickPdfCard.module.css';

const QuickPdfCard = () => {
  return (
    <div className={`card ${styles.quickPdfCard}`}>
      <div className={styles.header}>
        <div className={styles.iconBg}>
          <span className="material-symbols-rounded filled">picture_as_pdf</span>
        </div>
        <span className={styles.title}>QUICK PDF</span>
      </div>
      <p className={styles.description}>
        Directly process textbook chapters or research papers for instant summaries.
      </p>
      <button className={styles.outlineBtn}>Choose PDF</button>
    </div>
  );
};

export default QuickPdfCard;
