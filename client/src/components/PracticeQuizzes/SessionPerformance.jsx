import React, { useState } from 'react';
import styles from './SessionPerformance.module.css';

const SessionPerformance = () => {
  const [isOpen, setIsOpen] = useState(false);
  const answered = 12;
  const total = 30;
  const percent = 40;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = `${(percent / 100) * circumference} ${circumference}`;

  const toggleAccordion = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className={`card ${styles.performanceCard}`}>
      <div className={styles.cardHeader} onClick={toggleAccordion}>
        <div className={styles.headerContent}>
          <span className={`${styles.headerIcon} material-symbols-rounded`}>insights</span>
          <span className={styles.cardTitle}>LIVE PERFORMANCE STATS</span>
        </div>
        <span className={`material-symbols-rounded ${styles.chevron} ${isOpen ? styles.rotated : ''}`}>
          expand_more
        </span>
      </div>

      <div className={`${styles.collapsibleContent} ${isOpen ? styles.show : ''}`}>
        <div className={styles.statsRow}>
          <div className={styles.questionCount}>
            <span className={styles.bigNumber}>{answered}</span>
            <span className={styles.totalNumber}>/{total}</span>
            <div className={styles.countLabel}>Questions Answered</div>
          </div>
          <div className={styles.circleWrapper}>
            <svg viewBox="0 0 48 48" className={styles.circleSvg}>
              <circle
                cx="24" cy="24" r={radius}
                fill="none"
                stroke="var(--color-outline-variant)"
                strokeWidth="4"
              />
              <circle
                cx="24" cy="24" r={radius}
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth="4"
                strokeDasharray={strokeDasharray}
                strokeLinecap="round"
                transform="rotate(-90 24 24)"
              />
            </svg>
            <span className={styles.circleLabel}>{percent}%</span>
          </div>
        </div>

        <div className={styles.metricsRow}>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>ACCURACY</span>
            <span className={styles.metricValue}>82%</span>
          </div>
          <div className={styles.metricDivider}></div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>AVG TIME</span>
            <span className={styles.metricValue}>42s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionPerformance;
