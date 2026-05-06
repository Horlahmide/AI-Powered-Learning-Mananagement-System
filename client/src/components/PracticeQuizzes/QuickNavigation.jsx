import React, { useState } from 'react';
import styles from './QuickNavigation.module.css';

const questions = [
  { number: 1, status: 'answered' },
  { number: 2, status: 'answered' },
  { number: 3, status: 'answered' },
  { number: 4, status: 'current' },
  { number: 5, status: 'unanswered' },
  { number: 6, status: 'unanswered' },
  { number: 7, status: 'unanswered' },
  { number: 8, status: 'unanswered' },
  { number: 9, status: 'unanswered' },
  { number: 10, status: 'unanswered' }
];

const QuickNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className={`card ${styles.navCard}`}>
      <div className={styles.cardHeader} onClick={toggleAccordion}>
        <div className={styles.headerContent}>
          <span className={`${styles.headerIcon} material-symbols-rounded`}>grid_view</span>
          <span className={styles.cardTitle}>QUICK NAVIGATION</span>
        </div>
        <span className={`material-symbols-rounded ${styles.chevron} ${isOpen ? styles.rotated : ''}`}>
          expand_more
        </span>
      </div>

      <div className={`${styles.collapsibleContent} ${isOpen ? styles.show : ''}`}>
        <div className={styles.grid}>
          {questions.map(q => (
            <button
              key={q.number}
              className={`${styles.navBtn} ${styles[q.status]}`}
            >
              {q.number}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickNavigation;
