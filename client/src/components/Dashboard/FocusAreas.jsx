import React from 'react';
import styles from './FocusAreas.module.css';

const areas = [
  {
    topic: 'Monetary Policy',
    score: 42,
    recommendation: 'Practice Quiz #4',
    colorClass: 'danger'
  },
  {
    topic: 'Backpropagation',
    score: 58,
    recommendation: 'AI-Review of Chapter 3',
    colorClass: 'warning'
  }
];

const FocusAreas = () => {
  return (
    <div className={`card ${styles.focusAreas}`}>
      <div className={styles.cardHeaderFlex}>
        <h2>
          <span className={`material-symbols-rounded filled ${styles.iconWarning}`}>warning</span>
          Focus Areas
        </h2>
      </div>
      <div className={styles.focusList}>
        {areas.map((area, index) => (
          <div className={`${styles.focusItem} ${styles[area.colorClass]}`} key={index}>
            <div className={styles.focusTopicRow}>
              <span className={styles.topicName}>{area.topic}</span>
              <span className={styles.topicScore}>{area.score}%</span>
            </div>
            <div className={styles.focusProgressBg}>
              <div className={styles.focusProgressFill} style={{ width: `${area.score}%` }}></div>
            </div>
            <div className={styles.focusRecommendation}>
              Recommended: {area.recommendation}
            </div>
          </div>
        ))}
      </div>
      <button className={`${styles.btnOutline} ${styles.fullWidth} ${styles.mtAuto}`}>
        START TARGETED REVIEW
      </button>
    </div>
  );
};

export default FocusAreas;
