import React from 'react';
import WelcomeSection from './WelcomeSection';
import StreakCard from './StreakCard';
import WeeklyMasteryChart from './WeeklyMasteryChart';
import StatCard from './StatCard';
import RecentMaterials from './RecentMaterials';
import FocusAreas from './FocusAreas';
import AiSuggestion from './AiSuggestion';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  return (
    <div className={styles.dashboardContent}>
      <WelcomeSection />
      
      <div className={styles.dashboardGridTop}>
        <StreakCard />
        <WeeklyMasteryChart />
        <div className={styles.statCardsColumn}>
          <StatCard 
            icon="schedule"
            title="TIME SPENT" 
            value="24.5 hrs" 
            trend="+12% from last week" 
            trendUp={true} 
          />
          <StatCard 
            icon="school"
            title="TOPICS MASTERED" 
            value="18" 
            subtext="Next goal: 20 Topics" 
          />
        </div>
      </div>

      <div className={styles.dashboardGridBottom}>
        <RecentMaterials />
        <div className={styles.focusColumn}>
          <FocusAreas />
          <AiSuggestion />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
