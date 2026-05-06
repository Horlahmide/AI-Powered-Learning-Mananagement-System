import React from 'react';
import styles from './QuizSettings.module.css';

const QuizSettings = () => {
  return (
    <div className={styles.settingsRow}>
      <div className={`card ${styles.settingsCard}`}>
        <h2 className={styles.settingsTitle}>Adaptive Practice Session</h2>
        <div className={styles.controls}>
          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>QUESTION COUNT</span>
            <div className={styles.pillGroup}>
              <button className={`${styles.pill} ${styles.active}`}>10</button>
              <button className={styles.pill}>25</button>
              <button className={styles.pill}>50</button>
            </div>
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>DIFFICULTY LEVEL</span>
            <button className={styles.dropdownBtn}>
              Undergraduate
              <span className="material-symbols-rounded">expand_more</span>
            </button>
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>INTERACTION MODE</span>
            <div className={styles.pillGroup}>
              <button className={`${styles.modeBtn} ${styles.active}`}>
                <span className="material-symbols-rounded">ballot</span>
                MCQ
              </button>
              <button className={styles.modeBtn}>
                <span className="material-symbols-rounded">edit_note</span>
                Theory
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`card ${styles.examCard}`}>
        <div className={styles.examToggleRow}>
          <span className={`material-symbols-rounded filled ${styles.timerIcon}`}>timer</span>
          <span className={styles.examLabel}>Exam Simulation: ON</span>
          <div className={styles.toggle}>
            <div className={styles.toggleThumb}></div>
          </div>
        </div>
        <div className={styles.timerDisplay}>
          TIME REMAINING: <span className={styles.timerValue}>14:52</span>
        </div>
      </div>
    </div>
  );
};

export default QuizSettings;
