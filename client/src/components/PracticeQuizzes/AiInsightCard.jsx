import React from 'react';
import insightGraphic from '../../assets/ai-insight-graphic.png';
import styles from './AiInsightCard.module.css';

const AiInsightCard = () => {
  return (
    <div className={`card ${styles.insightCard}`}>
      <div className={styles.imageWrapper}>
        <img src={insightGraphic} alt="AI data visualization" />
      </div>

      <div className={styles.content}>
        <div className={styles.label}>
          <span className="material-symbols-rounded filled">lightbulb</span>
          AI INSIGHT
        </div>
        <p className={styles.text}>
          Based on your recent answers, we recommend reviewing
          <strong> Quantum Entanglement</strong> theory
          before your final exam simulation.
        </p>
        <button className={styles.reviewBtn}>Review Topic</button>
      </div>

      <button className={styles.fabBtn}>
        <span className="material-symbols-rounded">edit</span>
      </button>
    </div>
  );
};

export default AiInsightCard;
