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
          title="Time Spent"
          value="14h 20m"
          comparison="+12% vs LW"
          trend="up"
        />
        <StatCard
          icon="local_fire_department"
          iconBg="#fde68a"
          iconColor="#d97706"
          title="Current Streak"
          value="12 Days"
          comparison="+2% vs LW"
          trend="up"
        />
        <StatCard
          icon="quiz"
          iconBg="#c4e8e4"
          iconColor="#006a61"
          title="Avg Quiz Score"
          value="88%"
          comparison="-5% vs LW"
          trend="down"
        />
        <StatCard
          icon="check_circle"
          iconBg="#e2e8f0"
          iconColor="#111c2d"
          title="Weekly Goal"
          value="75%"
          comparison="+10% vs LW"
          trend="up"
        />
      </div>

      <div className={styles.insightsSection}>
        <AiInsights />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Performance Mastery</h2>
        <PerformanceChart />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Subject Balance</h2>
        <SubjectMastery />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Subject Proficiency</h2>
        <SubjectProficiency />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Activity Intensity</h2>
        <ActivityIntensity />
      </div>
    </div>
  );
};

export default Analytics;
