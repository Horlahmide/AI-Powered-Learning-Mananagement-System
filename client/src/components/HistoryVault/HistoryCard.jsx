import React from "react";
import styles from "./HistoryCard.module.css";

const HistoryCard = ({
  type,
  subject,
  time,
  title,
  excerpt,
  tags,
  image,
  attachment,
  score,
  correctText,
  points,
  accentColor,
}) => {
  if (type === "upload") {
    return (
      <div className={`${styles.card} ${styles.uploadCard}`}>
        <div className={styles.uploadContent}>
          <span className={`material-symbols-rounded ${styles.uploadIcon}`}>
            upload_file
          </span>
          <h3>Upload to Vault</h3>
          <p>Add documents or notes</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {accentColor && (
        <div 
          className={styles.accentBorder} 
          style={{ backgroundColor: accentColor }} 
        />
      )}
      
      <div className={styles.cardHeader}>
        <div className={styles.headerInfo}>
          <span className={styles.subject} style={{ color: accentColor }}>
            {subject}
          </span>
          <span className={styles.time}>{time}</span>
        </div>
      </div>

      <div className={styles.cardBody}>
        {image && (
          <div className={styles.imageContainer}>
            <img src={image} alt={title} className={styles.image} />
          </div>
        )}

        <h3 className={styles.title}>{title}</h3>

        {type === "quiz" && (
          <div className={styles.quizSection}>
            <div className={styles.progressCircle}>
              <svg viewBox="0 0 36 36" className={styles.circularChart}>
                <path
                  className={styles.circleBg}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={styles.circle}
                  strokeDasharray={`${score.replace("%", "")}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  style={{ stroke: accentColor }}
                />
                <text x="18" y="20.35" className={styles.percentage}>
                  {score}
                </text>
              </svg>
            </div>
            <div className={styles.quizInfo}>
              <h4>Basics</h4>
              <p>{correctText}</p>
            </div>
          </div>
        )}

        {excerpt && <p className={styles.excerpt}>{excerpt}</p>}

        {points && (
          <ul className={styles.pointsList}>
            {points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        )}

        {tags && (
          <div className={styles.tags}>
            {tags.map((tag, i) => (
              <span key={i} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {attachment && (
          <div className={styles.attachment}>
            <span className="material-symbols-rounded">description</span>
            <span className={styles.attachmentName}>{attachment}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryCard;
