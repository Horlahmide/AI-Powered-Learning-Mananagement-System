import React from 'react';
import styles from './RecentUploadsTable.module.css';

const recentUploads = [
  {
    name: 'Q3_Financial_Report.pdf',
    type: 'DOCUMENT',
    typeClass: 'badgeDoc',
    date: '2m ago',
    size: '2.4 MB',
    icon: 'description',
    iconBg: '#e0e7ff', // light blue
    iconColor: '#312e81'
  },
  {
    name: 'Lecture Notes - Macroec...',
    type: 'PASTED TEXT',
    typeClass: 'badgeText',
    date: '1h ago',
    size: '1.2k words',
    icon: 'notes',
    iconBg: '#ffedd5', // light orange
    iconColor: '#9a3412'
  },
  {
    name: 'customer_churn_datase...',
    type: 'DATASET',
    typeClass: 'badgeDataset',
    date: '3h ago',
    size: '15.8 MB',
    icon: 'table_view',
    iconBg: '#ccfbf1', // light teal
    iconColor: '#115e59'
  }
];

const RecentUploadsTable = () => {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeaderSection}>
        <h2>Recent Uploads</h2>
        <a href="#" className={styles.viewAll}>View All</a>
      </div>
      
      {/* Desktop Table */}
      <div className={`card ${styles.tableCard} ${styles.desktopOnly}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>File Name</th>
              <th>Type</th>
              <th>Date</th>
              <th className={styles.actionColumn}>Action</th>
            </tr>
          </thead>
          <tbody>
            {recentUploads.map((file, index) => (
              <tr key={`desktop-${index}`}>
                <td>
                  <div className={styles.fileNameCell}>
                    <span className="material-symbols-rounded filled">{file.icon}</span>
                    <span>{file.name}</span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${styles[file.typeClass]}`}>
                    {file.type}
                  </span>
                </td>
                <td className={styles.dateCell}>{file.date}</td>
                <td className={styles.actionColumn}></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards List */}
      <div className={styles.mobileCardsList}>
        {recentUploads.map((file, index) => (
          <div className={styles.mobileCard} key={`mobile-${index}`}>
            <div className={styles.mobileIconWrapper} style={{ backgroundColor: file.iconBg, color: file.iconColor }}>
              <span className="material-symbols-rounded filled">{file.icon}</span>
            </div>
            <div className={styles.mobileCardContent}>
              <div className={styles.mobileCardTitle}>{file.name}</div>
              <div className={styles.mobileCardMeta}>
                <span className={`${styles.mobileBadge} ${styles[file.typeClass]}`}>{file.type}</span>
                <span className={styles.mobileSizeTime}>{file.size} • {file.date}</span>
              </div>
            </div>
            <button className={styles.mobileMoreBtn}>
              <span className="material-symbols-rounded">more_vert</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentUploadsTable;
