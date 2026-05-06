import React from 'react';
import styles from './AiSuggestion.module.css';

const AiSuggestion = () => {
  return (
    <div className={`card ${styles.aiSuggestion}`}>
      <div className={styles.aiLabel}>AI SUGGESTION</div>
      <p>
        "You're most productive between 9 AM and 11 AM. Schedule your 'Hard' topics then."
      </p>
      <div className={styles.bgIcon}>
        <span className="material-symbols-rounded filled">settings</span>
      </div>
    </div>
  );
};

export default AiSuggestion;
