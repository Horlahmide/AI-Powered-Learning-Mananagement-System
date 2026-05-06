import React from 'react';
import styles from './SimplifiedExplanation.module.css';

const SimplifiedExplanation = () => {
  return (
    <div className={`card ${styles.darkCard}`}>
      <div className={styles.header}>
        <span className={`material-symbols-rounded filled ${styles.icon}`}>lightbulb</span>
        <span className={styles.title}>SIMPLIFIED EXPLANATION</span>
      </div>
      <h2>The "Thermostat" Analogy</h2>
      <p>
        Think of fiscal policy like a thermostat for a house (the economy). When the economy gets too cold (recession), the government turns up the heat by spending more money or cutting taxes. When it gets too hot (inflation), they turn down the heat by spending less or raising taxes to cool things off.
      </p>
      <div className={styles.waveGraphic}></div>
    </div>
  );
};

export default SimplifiedExplanation;
