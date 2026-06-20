import React from "react";
import styles from "./HistoryVault.module.css";
import HistoryCard from "./HistoryCard";

const HistoryVault = () => {
  const historyData = [
    {
      type: "text",
      subject: "Medicine",
      time: "2h ago",
      title: "Neurological Pathways in Acute Memory Loss",
      excerpt: '"Focusing on the hippocampus and synaptic...',
      tags: ["Neuroscience", "Sleep Cycle"],
      accentColor: "var(--vault-teal)", // Teal
    },
    {
      type: "image",
      subject: "Economics",
      time: "Oct 12",
      title: "Modern Fiscal Policies & Global Trade 2024",
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400",
      attachment: "Research_Paper_v2.pdf",
    },
    {
      type: "quiz",
      subject: "Quiz Results",
      time: "Yesterday",
      title: "Quantum Mechanics Basics",
      score: "80%",
      correctText: "12/15 Correct",
      accentColor: "var(--vault-orange)", // Orange
    },
    {
      type: "list",
      subject: "History",
      time: "Oct 10",
      title: "The Industrial Revolution: Social Impacts",
      points: ["Urbanization patterns", "Labor law evolution"],
      accentColor: "var(--vault-green)", // Green
    },
    {
      type: "text",
      subject: "Computer Science",
      time: "Oct 08",
      title: "Distributed Systems & Cap Theorem",
      tags: ["Architecture"],
      accentColor: "var(--vault-orange)", 
    },
    {
      type: "upload",
    },
    {
      type: "text",
      subject: "Biology",
      time: "Oct 05",
      title: "Cellular Metabolism: ATP Production",
      excerpt: "Summary of the Krebs cycle and oxidative...",
      accentColor: "var(--vault-teal)",
    },
    {
      type: "text",
      subject: "Law",
      time: "Oct 01",
      title: "Contract Law Fundamentals: Offer & Acceptance",
      attachment: "Meeting_Notes.docx",
      accentColor: "var(--vault-gray)", // Gray
    },
  ];

  return (
    <div className={styles.vaultContainer}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h1 className={styles.title}>History Vault</h1>
          <p className={styles.subtitle}>
            Manage and revisit 124 study sessions across all subjects.
          </p>
        </div>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles.badgeNew}`}>
            14 New This Week
          </span>
          <span className={`${styles.badge} ${styles.badgeStorage}`}>
            2.4 GB Used
          </span>
        </div>
      </div>

      <div className={styles.filterBar}>
        <div className={styles.filtersLeft}>
          <button className={styles.filterDropdown}>
            <span className="material-symbols-rounded">subject</span>
            All Subjects
            <span className="material-symbols-rounded">expand_more</span>
          </button>
          <button className={styles.filterDropdown}>
            <span className="material-symbols-rounded">calendar_month</span>
            Any Date
            <span className="material-symbols-rounded">expand_more</span>
          </button>
          <button className={styles.filterDropdown}>
            <span className="material-symbols-rounded">category</span>
            Content Type
            <span className="material-symbols-rounded">expand_more</span>
          </button>
        </div>
        <div className={styles.viewToggles}>
          <button className={`${styles.viewBtn} ${styles.activeView}`}>
            <span className="material-symbols-rounded">grid_view</span>
          </button>
          <button className={styles.viewBtn}>
            <span className="material-symbols-rounded">format_list_bulleted</span>
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {historyData.map((item, index) => (
          <HistoryCard key={index} {...item} />
        ))}
      </div>

      <div className={styles.footer}>
        <button className={styles.loadMoreBtn}>Load More History</button>
        <p className={styles.statsText}>Showing 8 of 124 records</p>
      </div>

      <button className={styles.fab}>
        <span className="material-symbols-rounded">add</span>
      </button>
    </div>
  );
};

export default HistoryVault;
