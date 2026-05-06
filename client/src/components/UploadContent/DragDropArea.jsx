import React from 'react';
import styles from './DragDropArea.module.css';

const DragDropArea = () => {
  return (
    <div className={styles.dragDropWrapper}>
      <h2 className={styles.sectionTitle}>Upload Files</h2>
      <div className={styles.dragDropArea}>
        <div className={styles.iconContainer}>
          <span className="material-symbols-rounded">upload_file</span>
        </div>
        <h3>Drag and drop or browse</h3>
        <p>Support for PDF, CSV, and TXT files</p>
        <button className={styles.browseBtn}>Select Files</button>
      </div>
    </div>
  );
};

export default DragDropArea;
