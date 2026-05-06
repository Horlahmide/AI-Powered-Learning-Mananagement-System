import React from 'react';
import styles from './StreakCard.module.css';

const StreakCard = () => {
  const goalDays = 7;
  const currentDays = 5;

  return (
    <div className={`card ${styles.streakCard}`}>
      {/* Desktop View */}
      <div className={styles.desktopOnly}>
        <div className="card-title">
          <span>CURRENT STREAK</span>
          <span className="material-symbols-rounded filled" style={{ color: 'var(--color-warning)' }}>local_fire_department</span>
        </div>
        <div className={styles.streakValue}>
          12 Days
        </div>
        <div className={styles.streakProgress}>
          {Array.from({ length: goalDays }).map((_, i) => (
            <div key={i} className={`${styles.progressSegment} ${i < currentDays ? styles.active : ''}`}></div>
          ))}
        </div>
        <div className={styles.streakSubtextDesktop}>
          5 days to reach your goal
        </div>
      </div>

      {/* Mobile View */}
      <div className={styles.mobileOnly}>
        <div className={styles.streakHeader}>
          <span className="material-symbols-rounded filled" style={{ color: 'var(--color-secondary)', fontSize: '1.2rem' }}>local_fire_department</span>
          <span className={styles.streakTitle}>12-day current streak</span>
        </div>
        
        <p className={styles.streakSubtextMobile}>
          You're in the top 5% of active learners this month.
        </p>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '80%' }}></div>
        </div>

        <button className={styles.btnHistory}>
          View Progress History
        </button>
      </div>
    </div>
  );
};

export default StreakCard;
