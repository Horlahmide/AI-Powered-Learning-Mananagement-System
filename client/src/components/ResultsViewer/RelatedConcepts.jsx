import React from 'react';
import styles from './RelatedConcepts.module.css';

const concepts = [
  { name: 'Keynesian Economics', dotColor: '#facc15' },
  { name: 'Monetary Policy', dotColor: '#2dd4bf' },
  { name: 'Multiplier Effect', dotColor: '#818cf8' },
  { name: 'Inflation Targeting', dotColor: '#fb7185' }
];

const RelatedConcepts = () => {
  return (
    <div className={`card ${styles.conceptsCard}`}>
      <div className={styles.headerTitle}>RELATED CONCEPTS DISCOVERED</div>
      <div className={styles.pillContainer}>
        {concepts.map((concept, index) => (
          <div className={styles.pill} key={index}>
            <span className={styles.dot} style={{ backgroundColor: concept.dotColor }}></span>
            {concept.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedConcepts;
