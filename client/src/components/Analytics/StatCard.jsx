import React from 'react';
import styles from './StatCard.module.css';

const StatCard = ({ 
  icon, 
  iconBg, 
  iconColor,
  badgeText, 
  badgeColor, 
  badgeBg,
  title, 
  value, 
  progressValue 
}) => {
  return (
    <div className={`card ${styles.statCard}`}>
      <div className={styles.topRow}>
        <div 
          className={styles.iconWrapper} 
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          <span className="material-symbols-rounded filled">{icon}</span>
        </div>
        
        {badgeText && (
          <div 
            className={styles.badge} 
            style={{ backgroundColor: badgeBg, color: badgeColor }}
          >
            {badgeText}
          </div>
        )}
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.title}>{title}</div>
        <div className={styles.valueRow}>
          <div className={styles.value}>{value}</div>
          {progressValue && (
            <div className={styles.progressContainer}>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: progressValue }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
