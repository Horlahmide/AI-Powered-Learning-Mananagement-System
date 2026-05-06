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
      <ResultsHeader />
      <div className={styles.contentGrid}>
        <div className={styles.leftColumn}>
          <OriginalDocument />
        </div>
        <div className={styles.rightColumn}>
          <AiSummary />
          <SimplifiedExplanation />
          <CheatSheet />
          <RelatedConcepts />
        </div>
      </div>
    </div>
  );
};

export default ResultsViewer;
