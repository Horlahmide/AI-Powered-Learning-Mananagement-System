import React from 'react';
import styles from './AnswerExplanation.module.css';

const AnswerExplanation = () => {
  return (
    <div className={`card ${styles.explanationCard}`}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <span className="material-symbols-rounded filled">auto_awesome</span>
        </div>
        <div className={styles.headerText}>
          <span className={styles.correctLabel}>Correct! Explaining the Logic:</span>
        </div>
      </div>
      <p className={styles.explanationText}>
        The principle states that the more precisely the position of some
        particle is determined, the less precisely its momentum can be
        known, and vice versa. This is not a limitation of technology, but a
        fundamental property of quantum systems.
      </p>
      <div className={styles.tags}>
        <span className={styles.tag}>WAVE MECHANICS</span>
        <span className={styles.tag}>MATRIX MECHANICS</span>
      </div>
    </div>
  );
};

export default AnswerExplanation;
