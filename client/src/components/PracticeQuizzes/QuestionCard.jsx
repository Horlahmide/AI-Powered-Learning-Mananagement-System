import React from 'react';
import styles from './QuestionCard.module.css';
import atomicImg from '../../assets/images/atomic_structure.png';

const options = [
  {
    letter: 'A',
    text: 'Mass and Velocity'
  },
  {
    letter: 'B',
    text: 'Position and Momentum',
    selected: true
  },
  {
    letter: 'C',
    text: 'Charge and Spin'
  },
  {
    letter: 'D',
    text: 'Energy and Time (Specific State)'
  }
];

const QuestionCard = () => {
  return (
    <div className={styles.questionCard}>
      <div className={`${styles.leftAccent} ${styles.desktopOnly}`}></div>
      
      {/* Mobile Image Header */}
      <div className={styles.mobileImageHeader}>
        <img src={atomicImg} alt="Atomic Structure" />
      </div>

      <div className={styles.cardContent}>
        <div className={styles.topRow}>
          <div className={styles.badges}>
            <span className={`${styles.topicBadge} ${styles.mobileOnly}`}>PHYSICS • QUANTUM MECHANICS</span>
            <span className={`${styles.topicBadge} ${styles.desktopOnly}`}>QUANTUM PHYSICS</span>
            <span className={`${styles.idBadge} ${styles.desktopOnly}`}>ID: 88241</span>
          </div>
          <button className={`${styles.bookmarkBtn} ${styles.desktopOnly}`}>
            <span className="material-symbols-rounded">bookmark</span>
          </button>
        </div>

        <p className={styles.questionText}>
          According to the Heisenberg Uncertainty Principle, which two properties of a particle cannot be simultaneously known with arbitrary precision?
        </p>

        <div className={styles.optionsList}>
          {options.map(option => (
            <div
              key={option.letter}
              className={`${styles.optionItem} ${option.selected ? styles.selected : ''}`}
            >
              <div className={`${styles.optionLetter} ${option.selected ? styles.selectedLetter : ''}`}>
                {option.letter}
              </div>
              <span className={styles.optionText}>{option.text}</span>
            </div>
          ))}
        </div>

        <div className={`${styles.bottomActions} ${styles.desktopOnly}`}>
          <button className={styles.hintBtn}>
            <span className="material-symbols-rounded filled">lightbulb</span>
            Need a Hint?
          </button>
          <div className={styles.rightActions}>
            <button className={styles.skipBtn}>Skip</button>
            <button className={styles.submitBtn}>Submit Answer</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
