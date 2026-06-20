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
  const [colors, setColors] = React.useState({
    active: '#86f2e4',
    inactive: '#f0f3ff',
    text: '#76777d',
    tooltip: '#111c2d'
  });

  React.useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    setColors({
      active: style.getPropertyValue('--color-chart-active').trim() || '#86f2e4',
      inactive: style.getPropertyValue('--color-chart-inactive').trim() || '#f0f3ff',
      text: style.getPropertyValue('--color-outline').trim() || '#76777d',
      tooltip: style.getPropertyValue('--color-on-surface').trim() || '#111c2d'
    });
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: colors.tooltip,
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
        ticks: { color: colors.text, font: { family: 'Inter', size: 10 } },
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
          return index === 2 ? colors.active : colors.inactive;
        },
        hoverBackgroundColor: colors.active,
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
