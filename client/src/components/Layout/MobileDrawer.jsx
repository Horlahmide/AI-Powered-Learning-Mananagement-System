import { useState } from 'react';
import styles from './MobileDrawer.module.css';

const navItems = [
  { name: 'Dashboard', icon: 'grid_view', active: false },
  { name: 'Upload Content', icon: 'cloud_upload', active: false },
  { name: 'Results Viewer', icon: 'auto_awesome', active: false },
  { name: 'Practice Quizzes', icon: 'quiz', active: false },
  { name: 'History Vault', icon: 'history', active: false },
  { name: 'Analytics', icon: 'bar_chart', active: true },
];

const MobileDrawer = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      <nav className={`${styles.drawer} ${isOpen ? styles.open : ''}`}>
        <div className={styles.drawerHeader}>
          <div className={styles.logoBox}>
            <span className="material-symbols-rounded filled" style={{ color: 'white' }}>
              auto_awesome
            </span>
          </div>
          <h2>StudyAI</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <span className="material-symbols-rounded">close</span>
          </button>
        </div>

        <div className={styles.menuSection}>
          <span className={styles.sectionTitle}>MAIN MENU</span>
          <ul>
            {navItems.map((item) => (
              <li
                key={item.name}
                className={`${styles.navItem} ${item.active ? styles.active : ''}`}
                onClick={onClose}
              >
                <span className="material-symbols-rounded">{item.icon}</span>
                <span className={styles.label}>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.drawerFooter}>
          <button className={styles.sessionBtn}>
            <span className="material-symbols-rounded">add</span>
            New Study Session
          </button>
          <ul className={styles.footerLinks}>
            <li className={styles.navItem}>
              <span className="material-symbols-rounded">settings</span>
              <span className={styles.label}>Settings</span>
            </li>
            <li className={styles.navItem}>
              <span className="material-symbols-rounded">help</span>
              <span className={styles.label}>Support</span>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default MobileDrawer;
