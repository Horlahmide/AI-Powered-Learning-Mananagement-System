import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import styles from './PerformanceChart.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PerformanceChart = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#111c2d',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        padding: 12,
        displayColors: false,
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        display: true,
        grid: {
          color: '#e2e8f0',
          drawBorder: false,
        },
        border: { display: false },
        ticks: { display: false },
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        border: { display: false },
        ticks: {
          color: '#76777d',
          font: {
            size: 10,
            family: "'Inter', sans-serif",
            weight: 600,
          },
        },
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
  };

  const labels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const data = {
    labels,
    datasets: [
      {
        label: 'Mastery',
        data: [20, 28, 22, 45, 58, 52, 72, 80, 88], // Mock data to match curve
        borderColor: '#006a61',
        backgroundColor: '#006a61',
        borderWidth: 3,
        pointRadius: 0,
        pointHoverRadius: 6,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className={`card ${styles.chartCard}`}>
      <div className={styles.chartHeader}>
        <div className={styles.headerTop}>
          <div className="card-title" style={{ marginBottom: 0 }}>
            Mastery Index
          </div>
          <div className={`${styles.comparison} ${styles.mobileOnly}`}>
            <span className={styles.trendValue}>+4.5%</span>
            <span className={styles.trendLabel}>Last 30 days</span>
          </div>
        </div>
        <div className={styles.masteryValue}>92%</div>
        
        <div className={`${styles.legend} ${styles.desktopOnly}`}>
          <div className={styles.legendItem}>
            <span className={styles.dot} style={{ backgroundColor: '#006a61' }}></span>
            MASTERY
          </div>
          <div className={styles.legendItem}>
            <span className={styles.dot} style={{ backgroundColor: '#45464d' }}></span>
            RECALL
          </div>
        </div>
      </div>
      <div className={styles.chartWrapper}>
        <Line options={options} data={data} />
      </div>
    </div>
  );
};

export default PerformanceChart;
