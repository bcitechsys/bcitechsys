import { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { mockSentimentData } from '@/data/mockData';

ChartJS.register(ArcElement, Tooltip, Legend);

export const SentimentChart = () => {
  const sentimentCounts = mockSentimentData.reduce((acc, item) => {
    acc[item.sentiment] = (acc[item.sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        data: [
          sentimentCounts.positive || 0,
          sentimentCounts.negative || 0,
          sentimentCounts.neutral || 0
        ],
        backgroundColor: [
          'hsl(var(--success))',
          'hsl(var(--destructive))',
          'hsl(var(--muted))'
        ],
        borderColor: [
          'hsl(var(--success))',
          'hsl(var(--destructive))',
          'hsl(var(--muted))'
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((context.raw / total) * 100).toFixed(1);
            return `${context.label}: ${context.raw} (${percentage}%)`;
          }
        }
      }
    },
  };

  return (
    <div className="h-80">
      <Pie data={data} options={options} />
    </div>
  );
};