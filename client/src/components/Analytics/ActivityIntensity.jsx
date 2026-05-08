import React from 'react';
import styles from './ActivityIntensity.module.css';

const ActivityIntensity = () => {
  // Generate random intensities for demo purposes
  // 0: none, 1: low, 2: medium, 3: high, 4: very high
  const getBlockColor = (intensity) => {
    switch (intensity) {
      case 0: return '#f0f3ff'; // --color-surface-container-low
      case 1: return '#c4e8e4'; // Lighter green
      case 2: return '#86f2e4'; // --color-secondary-container
      case 3: return '#009a8d'; // Medium green
      case 4: return '#006a61'; // --color-secondary
      default: return '#f0f3ff';
    }
  };

  const blocks = [
    1, 3, 4, 0, 2, 4, 1, 3, 3, 4, 0, 1, 2, 4, 0, 1, 3, 2, 0, 4, 1, 3, 2, 0,
    0, 1, 2, 3, 4, 1, 2, 0, 3, 4, 1, 2, 3, 0, 4, 1, 2, 3, 4, 0, 1, 2, 3, 4,
    4, 3, 2, 1, 0, 4, 3, 2, 1, 0, 4, 3, 2, 1, 0, 4, 3, 2, 1, 0, 4, 3, 2, 1
  ];

  const days = ['Mon', 'Wed', 'Fri'];

  return (
    <div className={`card ${styles.activityCard}`}>
      <div className={styles.gridContainer}>
        <div className={styles.dayLabels}>
          {days.map(day => <span key={day}>{day}</span>)}
        </div>
        <div className={styles.blocksContainer}>
          {blocks.map((intensity, index) => (
            <div 
              key={index} 
              className={styles.activityBlock}
              style={{ backgroundColor: getBlockColor(intensity) }}
            ></div>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.legend}>
          <span>Less</span>
          <div className={styles.legendBlocks}>
            <div className={styles.legendBlock} style={{ backgroundColor: getBlockColor(0) }}></div>
            <div className={styles.legendBlock} style={{ backgroundColor: getBlockColor(1) }}></div>
            <div className={styles.legendBlock} style={{ backgroundColor: getBlockColor(2) }}></div>
            <div className={styles.legendBlock} style={{ backgroundColor: getBlockColor(3) }}></div>
            <div className={styles.legendBlock} style={{ backgroundColor: getBlockColor(4) }}></div>
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityIntensity;
