import React from "react";
import styles from "./AiSummary.module.css";

const AiSummary = () => {
  return (
    <div className={`card ${styles.summaryCard}`}>
      <div className={styles.leftIndicator}></div>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <span className="material-symbols-rounded filled">description</span>
        </div>
        <span className={styles.title}>AI-Generated Summary</span>
      </div>
      <p className={styles.content}>
        This document outlines the fundamental mechanics of{" "}
        <strong>Fiscal Policy</strong>, emphasizing how government intervention
        through taxation and spending stabilizes economic fluctuations. Key
        focus is placed on the transition from traditional theories to active
        intervention strategies post-global financial crises.
      </p>
    </div>
  );
};

export default AiSummary;
