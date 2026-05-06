import React from 'react';
import styles from './SubjectProficiency.module.css';

const ProficiencyRow = ({ subject, level, blocks, filledColor, emptyColor, levelColor }) => {
  return (
    <div className={styles.row}>
      <span className={styles.subjectName}>{subject}</span>
      <div className={styles.blocksContainer}>
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={styles.block}
            style={{
              backgroundColor: index < blocks ? filledColor : emptyColor,
            }}
          ></div>
        ))}
      </div>
      <span className={styles.levelLabel} style={{ color: levelColor }}>
        {level}
      </span>
    </div>
  );
};

const SubjectProficiency = () => {
  return (
    <div className={`card ${styles.proficiencyCard}`}>
      <div className="card-title">Subject Proficiency</div>
      
      <div className={styles.rowsContainer}>
        <ProficiencyRow 
          subject="MATH" 
          level="Strong" 
          blocks={3} 
          filledColor="#006a61" // --color-secondary
          emptyColor="#c4e8e4" // Lighter green
          levelColor="#006a61"
        />
        <ProficiencyRow 
          subject="BIOLOGY" 
          level="Expert" 
          blocks={4} 
          filledColor="#006a61"
          emptyColor="#c4e8e4"
          levelColor="#006a61"
        />
        <ProficiencyRow 
          subject="HISTORY" 
          level="Weak" 
          blocks={1} 
          filledColor="#d97706" // Orange
          emptyColor="#fde68a" // Lighter orange
          levelColor="#d97706"
        />
        <ProficiencyRow 
          subject="CHEMISTRY" 
          level="Average" 
          blocks={1} 
          filledColor="#006a61"
          emptyColor="#c4e8e4"
          levelColor="#76777d" // --color-outline
        />
      </div>
    </div>
  );
};

export default SubjectProficiency;
