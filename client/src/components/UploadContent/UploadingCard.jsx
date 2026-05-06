import React from 'react';
import styles from './UploadingCard.module.css';

const UploadingCard = () => {
  return (
    <div className={`card ${styles.uploadingCard}`}>
      <span className={styles.label}>UPLOADING</span>
      <div className={styles.fileRow}>
        <span className={styles.filename}>Organic_Chemistry_Review.docx</span>
        <span className={styles.percentage}>85%</span>
      </div>
      <div className={styles.progressBarBg}>
        <div className={styles.progressBarFill} style={{ width: '85%' }}></div>
      </div>
      <div className={styles.infoRow}>
        <span className="material-symbols-rounded">info</span>
        <span>Processing mathematical formulas and diagrams</span>
      </div>
    </div>
  );
};

export default UploadingCard;
