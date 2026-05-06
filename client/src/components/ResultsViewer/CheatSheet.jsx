import React from 'react';
import styles from './CheatSheet.module.css';

const takeaways = [
  {
    number: '01',
    title: 'EXPANSIONARY POLICY',
    text: 'Increasing spending or decreasing taxes to stimulate growth.',
    badge: 'Growth',
    badgeColor: 'orange'
  },
  {
    number: '02',
    title: 'CONTRACTIONARY POLICY',
    text: 'Decreasing spending or increasing taxes to slow inflation.',
    badge: 'Stability',
    badgeColor: 'gray'
  },
  {
    number: '03',
    title: 'BUDGET SURPLUS',
    text: 'When revenue (taxes) exceeds expenditure (spending).'
  },
  {
    number: '04',
    title: 'PUBLIC DEBT',
    text: 'The accumulation of deficits financed by borrowing (bonds).'
  }
];

const CheatSheet = () => {
  return (
    <div className={`card ${styles.cheatSheetCard}`}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <span className={`material-symbols-rounded filled ${styles.icon}`}>assignment</span>
          <span className={styles.title}>Cheat Sheet</span>
        </div>
        <span className={styles.badgeTop}>4 Key Takeaways</span>
      </div>
      
      <div className={styles.grid}>
        {takeaways.map((item, index) => (
          <div className={styles.gridItem} key={index}>
            <div className={styles.number}>{item.number}</div>
            <div className={styles.content}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
              {item.badge && (
                <span className={`${styles.badge} ${styles[item.badgeColor]}`}>
                  {item.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Floating Action Button */}
      <button className={styles.fabBtn}>
        <span className="material-symbols-rounded">magic_button</span>
      </button>
    </div>
  );
};

export default CheatSheet;
