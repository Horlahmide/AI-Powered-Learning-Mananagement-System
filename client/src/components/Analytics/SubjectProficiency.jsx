import React from 'react';
import styles from './SubjectProficiency.module.css';

const ProficiencyRow = ({ subject, percentage, color }) => {
  return (
    <div className={styles.row}>
      <div className={styles.rowInfo}>
        <span className={styles.subjectName}>{subject}</span>
        <span className={styles.percentageText}>{percentage}%</span>
      </div>
      <div className={styles.progressBar}>
        <div 
          className={styles.progressFill} 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
};

const SubjectProficiency = () => {
  return (
    <div className={`card ${styles.proficiencyCard}`}>
      <div className="card-title">Subject Proficiency</div>
      
      <div className={styles.rowsContainer}>
        <ProficiencyRow 
          subject="Mathematics" 
          percentage={92} 
          color="#006a61"
        />
        <ProficiencyRow 
          subject="Biology" 
          percentage={85} 
          color="#006a61"
        />
        <ProficiencyRow 
          subject="History" 
          percentage={64} 
          color="#ba1a1a"
        />
        <ProficiencyRow 
          subject="Chemistry" 
          percentage={78} 
          color="#006a61"
        />
      </div>
    </div>
  );
};

export default SubjectProficiency;
