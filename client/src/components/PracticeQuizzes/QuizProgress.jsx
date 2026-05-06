import React from 'react';
import styles from './QuizProgress.module.css';

const QuizProgress = () => {
  const currentQuestion = 12;
  const totalQuestions = 30;
  const progressPercent = 40;

  return (
    <div className={styles.progressWrapper}>
      {/* Desktop Progress Section */}
      <div className={`${styles.progressSection} ${styles.desktopOnly}`}>
        <div className={styles.leftAccent}></div>
        <div className={styles.progressContent}>
          <div className={styles.progressHeader}>
            <span className={styles.questionLabel}>QUESTION {currentQuestion} OF {totalQuestions}</span>
            <div className={styles.progressRight}>
              <span className={styles.percentLabel}>{progressPercent}% COMPLETE</span>
              <button className={styles.actionBtn}>
                <span className={`material-symbols-rounded ${styles.checkIcon}`}>check_circle</span>
              </button>
              <button className={styles.actionBtn}>
                <span className={`material-symbols-rounded ${styles.closeIcon}`}>cancel</span>
              </button>
            </div>
          </div>
          <div className={styles.progressBarBg}>
            <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Mobile Progress Section */}
      <div className={`${styles.mobileProgressSection} ${styles.mobileOnly}`}>
        <div className={styles.mobileProgressHeader}>
          <span className={styles.mobileSessionLabel}>Session Progress</span>
          <span className={styles.mobilePercentLabel}>{progressPercent}% Complete</span>
        </div>
        <div className={styles.progressBarBg}>
          <div className={`${styles.progressBarFill} ${styles.mobileProgressBarFill}`} style={{ width: `${progressPercent}%` }}></div>
        </div>

        <h3 className={styles.mobileSessionTitle}>Adaptive Practice Session</h3>
        
        <div className={styles.mobileStatsBox}>
          <div className={styles.mobileStatItem}>
            <span className={styles.mobileStatLabel}>QUESTION</span>
            <span className={styles.mobileStatValue}>{currentQuestion} of {totalQuestions}</span>
          </div>
          <div className={styles.mobileStatDivider}></div>
          <div className={styles.mobileStatItem}>
            <span className={styles.mobileStatLabel}>DIFFICULTY</span>
            <span className={styles.mobileStatValue}>Hard</span>
          </div>
          <div className={styles.mobileStatDivider}></div>
          <div className={styles.mobileStatItem}>
            <span className={styles.mobileStatLabel}>EST. TIME</span>
            <span className={styles.mobileStatValue}>45s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizProgress;
