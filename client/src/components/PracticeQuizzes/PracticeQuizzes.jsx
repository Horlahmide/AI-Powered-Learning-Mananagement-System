import { useNavigate } from 'react-router-dom';
import QuizSettings from './QuizSettings';
import QuizProgress from './QuizProgress';
import QuestionCard from './QuestionCard';
import AnswerExplanation from './AnswerExplanation';
import SessionPerformance from './SessionPerformance';
import QuickNavigation from './QuickNavigation';
import AiInsightCard from './AiInsightCard';
import styles from './PracticeQuizzes.module.css';

const PracticeQuizzes = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.quizContainer}>
      {/* Mobile Header */}
      <div className={styles.mobileHeader}>
        <div className={styles.headerLeft} onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="material-symbols-rounded">arrow_back</span>
          <h2>Practice Lab</h2>
        </div>
        <span className="material-symbols-rounded">more_vert</span>
      </div>

      <div className={styles.desktopOnly}>
        <QuizSettings />
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.leftColumn}>
          <QuizProgress />
          <QuestionCard />
          <div className={styles.desktopOnly}>
            <AnswerExplanation />
          </div>
        </div>
        <div className={styles.rightColumn}>
          <SessionPerformance />
          <QuickNavigation />
          <div className={styles.desktopOnly}>
            <AiInsightCard />
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar for Mobile */}
      <div className={styles.mobileActionBar}>
        <button className={styles.mobileSkipBtn}>
          <span className="material-symbols-rounded">skip_next</span> Skip
        </button>
        <button className={styles.mobileSubmitBtn}>
          Submit Answer <span className="material-symbols-rounded">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default PracticeQuizzes;
