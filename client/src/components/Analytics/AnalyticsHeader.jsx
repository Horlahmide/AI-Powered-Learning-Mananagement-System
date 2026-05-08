import { useNavigate } from 'react-router-dom';
import styles from './AnalyticsHeader.module.css';

const AnalyticsHeader = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.headerContainer}>
      {/* Mobile Header */}
      <div className={styles.mobileHeader}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <span className="material-symbols-rounded">arrow_back</span>
        </button>
        <h2 className={styles.mobileTitle}>Learning Insights</h2>
        <button className={styles.shareBtn}>
          <span className="material-symbols-rounded">share</span>
        </button>
      </div>

      {/* Desktop Header */}
      <div className={`${styles.desktopHeader} ${styles.desktopOnly}`}>
        <div className={styles.titleSection}>
          <h1 className={styles.title}>Learning Analytics</h1>
          <p className={styles.subtitle}>Tracking your progress from Sept 1, 2023 — Today</p>
        </div>
        <div className={styles.actionButtons}>
          <button className={styles.btnOutline}>
            <span className="material-symbols-rounded">calendar_month</span>
            Last 30 Days
          </button>
          <button className={styles.btnOutline}>
            <span className="material-symbols-rounded">download</span>
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHeader;
