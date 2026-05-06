import React from 'react';
import styles from './OriginalDocument.module.css';

const OriginalDocument = () => {
  return (
    <div className={`card ${styles.docCard}`}>
      <div className={styles.cardHeader}>
        <span className={styles.headerTitle}>ORIGINAL DOCUMENT</span>
        <div className={styles.headerIcons}>
          <span className="material-symbols-rounded">zoom_in</span>
          <span className="material-symbols-rounded">open_in_full</span>
        </div>
      </div>
      <div className={styles.docContent}>
        <h2>Introduction to Fiscal Policy</h2>
        <p>
          Fiscal policy is the use of government spending and taxation to influence the economy. Governments typically use fiscal policy to promote strong and sustainable growth and reduce poverty. The role and objectives of fiscal policy gained prominence during the global financial crisis, when governments stepped in to support financial systems, jump-start growth, and mitigate the impact of the crisis on vulnerable groups.
        </p>
        <p>
          When a government receives more revenue than it spends, it has a budget surplus. A budget deficit occurs when the government spends more than it receives. To finance a deficit, the government borrows money by issuing bonds...
        </p>
        
        <div className={styles.diagramPlaceholder}>
          <span className={styles.placeholderText}>Handwritten diagrams detected in source... AI processing visual data.</span>
        </div>

        <p>
          The primary instruments of fiscal policy are government spending and taxation. Changes in the level and composition of taxation and government spending can impact various variables in the economy, including aggregate demand and the level of economic activity.
        </p>
      </div>
    </div>
  );
};

export default OriginalDocument;
