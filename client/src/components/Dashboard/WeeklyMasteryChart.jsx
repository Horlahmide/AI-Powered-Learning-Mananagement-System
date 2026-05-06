import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import styles from './WeeklyMasteryChart.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip
);

const WeeklyMasteryChart = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#111c2d',
        padding: 8,
        displayColors: false,
        callbacks: {
          title: () => null,
          label: (context) => `${context.raw}%`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false, drawBorder: false },
        ticks: { color: '#76777d', font: { family: 'Inter', size: 10 } },
        border: { display: false }
      },
      y: {
        display: false,
        grid: { display: false }
      }
    },
    borderRadius: 4,
    borderSkipped: false,
  };

  const labels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  const data = {
    labels,
    datasets: [
      {
        data: [45, 60, 85, 55, 65, 45, 50],
        backgroundColor: (context) => {
          const index = context.dataIndex;
          return index === 2 ? '#86f2e4' : '#f0f3ff';
        },
        hoverBackgroundColor: '#86f2e4',
      },
    ],
  };

  return (
    <div className={`card ${styles.masteryCard}`}>
      <div className={styles.masteryHeader}>
        <h3>Weekly Mastery</h3>
        <div className={styles.dateFilter}>
          Last 7 Days
          <span className="material-symbols-rounded">expand_more</span>
        </div>
      </div>
      <div className={styles.chartContainer}>
        <Bar options={options} data={data} />
      </div>
    </div>
  );
};

export default WeeklyMasteryChart;
