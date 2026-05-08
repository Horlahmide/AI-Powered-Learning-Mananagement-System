import React from 'react';
import ResultsHeader from './ResultsHeader';
import OriginalDocument from './OriginalDocument';
import AiSummary from './AiSummary';
import SimplifiedExplanation from './SimplifiedExplanation';
import CheatSheet from './CheatSheet';
import RelatedConcepts from './RelatedConcepts';
import styles from './ResultsViewer.module.css';

const ResultsViewer = () => {
  return (
    <div className={styles.resultsContainer}>
      {/* Mobile Header */}
      <div className={styles.mobileHeader}>
        <button className={styles.backBtn}>
          <span className="material-symbols-rounded">arrow_back</span>
        </button>
        <h2 className={styles.mobileTitle}>Study Hub Results</h2>
        <button className={styles.moreBtn}>
          <span className="material-symbols-rounded">more_horiz</span>
        </button>
      </div>

      <div className={`${styles.desktopHeader} ${styles.desktopOnly}`}>
        <ResultsHeader />
      </div>

      <div className={styles.mainLayout}>
        <h1 className={`${styles.mainTitle} ${styles.mobileOnly}`}>
          Macroeconomic Policy Impact Analysis
        </h1>
        
        <div className={styles.topSection}>
          <OriginalDocument />
        </div>

        <div className={styles.middleSection}>
          <AiSummary />
          <SimplifiedExplanation />
        </div>

        <div className={styles.bottomSection}>
          <CheatSheet />
          <RelatedConcepts />
        </div>
      </div>

      {/* Mobile Sticky Footer */}
      <div className={styles.mobileActionBar}>
        <button className={styles.generateBtn}>
          <span className="material-symbols-rounded">edit_note</span>
          Generate Questions
        </button>
        <button className={styles.shareBtn}>
          <span className="material-symbols-rounded">ios_share</span>
        </button>
      </div>
    </div>
  );
};

export default ResultsViewer;
