import React from 'react';
import styles from './RecentMaterials.module.css';

// Import images
import macroBookImg from '../../assets/images/macroeconomics_book_1778022927174.png';
import neuralNotesImg from '../../assets/images/neural_networks_notes_1778022956717.png';

const materials = [
  {
    title: 'Principles of Macroeconomics.pdf',
    meta: 'Added 2 hours ago • 142 Pages',
    status: 'PROCESSING AI SUMMARY',
    statusType: 'processing',
    icon: 'picture_as_pdf',
    iconColor: '#ef4444',
    iconBg: '#fee2e2',
    image: macroBookImg,
  },
  {
    title: 'Lecture Notes - Neural Networks.docx',
    meta: 'Added Yesterday • 12 Pages',
    status: 'READY TO QUIZ',
    statusType: 'ready',
    icon: 'description',
    iconColor: '#3b82f6',
    iconBg: '#dbeafe',
    image: neuralNotesImg,
  },
  {
    title: 'Data Science Seminar PPT.pdf',
    meta: 'Added 3 days ago • 45 Slides',
    status: 'READY TO QUIZ',
    statusType: 'ready',
    icon: 'slideshow',
    iconColor: '#f97316',
    iconBg: '#ffedd5',
    image: null, // No image generated for this one, optional fallback handling
  }
];

const RecentMaterials = () => {
  return (
    <div className={`card ${styles.recentMaterialsContainer}`}>
      <div className={styles.cardHeaderFlex}>
        <h2>Recent Materials</h2>
        <a href="#" className={styles.viewAll}>See all</a>
      </div>
      <div className={styles.materialsList}>
        {materials.map((item, index) => (
          <div className={`${styles.materialItem} ${styles.desktopLayout}`} key={`desktop-${index}`}>
            <div className={styles.materialIcon} style={{ backgroundColor: item.iconBg, color: item.iconColor }}>
              <span className="material-symbols-rounded filled">{item.icon}</span>
            </div>
            <div className={styles.materialInfo}>
              <h4>{item.title}</h4>
              <p>{item.meta}</p>
            </div>
            <div className={`${styles.materialStatus} ${styles[item.statusType]}`}>
              {item.status}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.materialsListMobile}>
        {materials.filter(m => m.image).map((item, index) => (
          <div className={`card ${styles.materialItemMobile}`} key={`mobile-${index}`}>
            <div className={styles.imageWrapper}>
              <img src={item.image} alt={item.title} />
            </div>
            <div className={styles.materialInfoMobile}>
              <h4>{item.title}</h4>
              <p>{item.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentMaterials;
