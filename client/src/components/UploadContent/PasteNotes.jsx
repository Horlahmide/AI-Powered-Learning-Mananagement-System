import React from 'react';
import styles from './PasteNotes.module.css';

const PasteNotes = () => {
  return (
    <div className={styles.pasteNotesWrapper}>
      {/* Mobile Header */}
      <div className={styles.mobileSectionHeader}>
        <h2>Paste Text Notes</h2>
        <span className="material-symbols-rounded">info</span>
      </div>

      <div className={`card ${styles.pasteNotesCard}`}>
        {/* Desktop Header */}
        <div className={styles.header}>
          <h3>Paste Text Notes</h3>
          <span className="material-symbols-rounded">content_paste</span>
        </div>
        
        <textarea 
          className={styles.textarea} 
          placeholder="Paste your research notes, lecture transcripts, or raw data here..."
        ></textarea>
        
        <div className={styles.mobileDivider}></div>

        <div className={styles.actions}>
          <button className={styles.analyzeBtn}>
            <span className={`material-symbols-rounded ${styles.btnIcon}`}>auto_awesome</span> Analyze Text
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasteNotes;
