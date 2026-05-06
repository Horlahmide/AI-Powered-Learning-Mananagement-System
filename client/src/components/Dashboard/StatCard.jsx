import React from 'react';
import styles from './StatCard.module.css';

const StatCard = ({ title, icon, value, trend, trendUp, subtext }) => {
  return (
    <div className={`card ${styles.statCard}`}>
      <div className={`card-title ${styles.cardTitle}`}>
        {icon && <span className={`material-symbols-rounded ${styles.mobileIcon}`}>{icon}</span>}
        <span>{title}</span>
      </div>
      <div className={styles.statContent}>
        <div className={styles.statValue}>
          {value}
        </div>
        {(trend || subtext) && (
          <div className={`${styles.statFooter} ${trend ? (trendUp ? styles.trendUp : styles.trendDown) : styles.subtextOnly}`}>
            {trend && <span className={`material-symbols-rounded ${styles.trendIcon}`}>{trendUp ? 'trending_up' : 'trending_down'}</span>}
            <span>{trend || subtext}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
