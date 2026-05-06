import React from 'react';
import styles from './MobileNav.module.css';

const MobileNav = () => {
  return (
    <nav className={styles.mobileNav}>
      <div className={`${styles.navItem} ${styles.active}`}>
        <span className="material-symbols-rounded">home</span>
        <span className={styles.label}>Home</span>
      </div>
      <div className={styles.navItem}>
        <span className="material-symbols-rounded">menu_book</span>
        <span className={styles.label}>Library</span>
      </div>
      <div className={styles.navItem}>
        <span className="material-symbols-rounded">ads_click</span>
        <span className={styles.label}>Practice</span>
      </div>
      <div className={styles.navItem}>
        <span className="material-symbols-rounded">person</span>
        <span className={styles.label}>Profile</span>
      </div>
    </nav>
  );
};

export default MobileNav;
