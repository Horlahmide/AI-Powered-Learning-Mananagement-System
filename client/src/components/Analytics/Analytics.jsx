import React from 'react';
import AnalyticsHeader from './AnalyticsHeader';
import StatCard from './StatCard';
import PerformanceChart from './PerformanceChart';
import SubjectMastery from './SubjectMastery';
import SubjectProficiency from './SubjectProficiency';
import AiInsights from './AiInsights';
import ActivityIntensity from './ActivityIntensity';
import styles from './Analytics.module.css';

const Analytics = () => {
  return (
    <div className={styles.analyticsContainer}>
      <AnalyticsHeader />

      <div className={styles.statsGrid}>
        <StatCard
          icon="schedule"
          iconBg="#c4e8e4"
          iconColor="#006a61"
          badgeText="+12%"
          badgeColor="#006a61"
          badgeBg="#c4e8e4"
          title="TOTAL TIME SPENT"
          value="142h 30m"
        />
        <StatCard
          icon="local_fire_department"
          iconBg="#fde68a"
          iconColor="#d97706"
          badgeText="Record"
          badgeColor="#d97706"
          badgeBg="#fde68a"
          title="STUDY STREAK"
          value="14 Days"
        />
        <StatCard
          icon="quiz"
          iconBg="#c4e8e4"
          iconColor="#006a61"
          badgeText="88%"
          badgeColor="#006a61"
          badgeBg="#c4e8e4"
          title="AVG. QUIZ SCORE"
          value="A- (92.4)"
        />
        <StatCard
          icon="check_circle"
          iconBg="#e2e8f0"
          iconColor="#111c2d"
          title="WEEKLY GOAL"
          value="17/20h"
          progressValue="85%"
        />
      </div>

      <div className={styles.middleGrid}>
        <div className={styles.chartSection}>
          <PerformanceChart />
        </div>
        <div className={styles.radarSection}>
          <SubjectMastery />
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.proficiencySection}>
          <SubjectProficiency />
        </div>
        <div className={styles.insightsSection}>
          <AiInsights />
        </div>
      </div>

      <div className={styles.activitySection}>
        <ActivityIntensity />
      </div>
    </div>
  );
};

export default Analytics;
