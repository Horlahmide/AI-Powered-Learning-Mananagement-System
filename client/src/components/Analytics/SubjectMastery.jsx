import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import styles from './SubjectMastery.module.css';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const SubjectMastery = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    scales: {
      r: {
        angleLines: {
          color: '#e2e8f0',
        },
        grid: {
          color: '#e2e8f0',
          circular: true,
        },
        pointLabels: {
          color: '#111c2d',
          font: {
            size: 10,
            family: "'Inter', sans-serif",
            weight: 700,
          },
        },
        ticks: {
          display: false,
          max: 100,
          min: 0,
          stepSize: 20,
        },
      },
    },
  };

  const data = {
    labels: ['MATH', 'PHYS', 'BIO', 'HIST'],
    datasets: [
      {
        label: 'Mastery',
        data: [90, 70, 85, 60],
        backgroundColor: 'rgba(0, 106, 97, 0.2)', // var(--color-secondary) with opacity
        borderColor: '#006a61',
        borderWidth: 2,
        pointBackgroundColor: '#006a61',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#006a61',
        pointRadius: 0,
      },
    ],
  };

  return (
    <div className={`card ${styles.masteryCard}`}>
      <div className="card-title">Subject Mastery</div>
      
      <div className={styles.chartWrapper}>
        <Radar data={data} options={options} />
      </div>

      <div className={styles.barsContainer}>
        <div className={styles.barWrapper}>
          <div className={styles.barHeader}>
            <span className={styles.subjectName}>Math & Analysis</span>
            <span className={styles.subjectScore}>94%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: '94%' }}></div>
          </div>
        </div>

        <div className={styles.barWrapper}>
          <div className={styles.barHeader}>
            <span className={styles.subjectName}>Physics II</span>
            <span className={styles.subjectScore}>76%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: '76%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectMastery;
