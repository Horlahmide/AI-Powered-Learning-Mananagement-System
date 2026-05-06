import React from 'react';
import DragDropArea from './DragDropArea';
import QuickPdfCard from './QuickPdfCard';
import ProcessingStatus from './ProcessingStatus';
import PasteNotes from './PasteNotes';
import UploadingCard from './UploadingCard';
import RecentUploadsTable from './RecentUploadsTable';
import styles from './UploadContent.module.css';
import securityImg from '../../assets/images/security_dashboard_tablet_1778034919249.png';

const UploadContent = () => {
  return (
    <div className={styles.uploadContainer}>
        {/* Mobile Header */}
        <div className={styles.mobileHeader}>
          <span className="material-symbols-rounded">arrow_back</span>
          <h2>Upload Content</h2>
        </div>

        {/* Desktop Header */}
        <div className={styles.headerSection}>
          <h1>Build Your Knowledge Base</h1>
          <p>Upload documents, textbooks, or paste notes. Our AI will analyze them to create your personalized study hub.</p>
        </div>

        <div className={styles.topGrid}>
          <DragDropArea />
          <div className={`${styles.rightColumn} ${styles.desktopOnly}`}>
            <QuickPdfCard />
            <ProcessingStatus />
          </div>
        </div>

        <div className={styles.middleGrid}>
          <PasteNotes />
          <div className={styles.desktopOnly}>
            <UploadingCard />
          </div>
        </div>

        <RecentUploadsTable />

        {/* Security Banner Mobile Only */}
        <div className={styles.securityBanner}>
          <div className={styles.securityImageWrapper}>
            <img src={securityImg} alt="Security Dashboard" />
          </div>
          <div className={styles.securityTextWrapper}>
            <p>"Your data is encrypted and processed with high-security standards."</p>
          </div>
        </div>
      </div>
    );
};

export default UploadContent;
