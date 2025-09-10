import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Line } from 'react-chartjs-2';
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
import { mockTrendData } from '@/data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const TrendInsights = () => {
  const chartData = {
    labels: mockTrendData.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Positive',
        data: mockTrendData.map(d => d.positive),
        borderColor: 'hsl(var(--success))',
        backgroundColor: 'hsla(var(--success), 0.1)',
        tension: 0.4,
      },
      {
        label: 'Negative', 
        data: mockTrendData.map(d => d.negative),
        borderColor: 'hsl(var(--destructive))',
        backgroundColor: 'hsla(var(--destructive), 0.1)',
        tension: 0.4,
      },
      {
        label: 'Neutral',
        data: mockTrendData.map(d => d.neutral),
        borderColor: 'hsl(var(--muted-foreground))',
        backgroundColor: 'hsla(var(--muted-foreground), 0.1)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Sentiment Trends Over Time',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%';
          }
        }
      },
    },
  };

  const trends = [
    {
      id: 1,
      title: 'Positive Sentiment Rising',
      description: 'Customer satisfaction has increased by 15% over the past week',
      trend: 'up',
      value: '+15%',
      impact: 'high',
      category: 'sentiment'
    },
    {
      id: 2,
      title: 'Emerging Issue: Pricing',
      description: 'Multiple mentions about pricing concerns across platforms',
      trend: 'down',
      value: '+18 mentions',
      impact: 'medium',
      category: 'risk'
    },
    {
      id: 3,
      title: 'Feature Request Trend',
      description: 'Growing demand for mobile app features',
      trend: 'up',
      value: '+25%',
      impact: 'medium',
      category: 'opportunity'
    },
    {
      id: 4,
      title: 'Support Response Time',
      description: 'Improved response times leading to better satisfaction',
      trend: 'up',
      value: '-30% faster',
      impact: 'high',
      category: 'performance'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-dm-sans font-bold text-gray-900">Trend Insights</h1>
        <p className="text-gray-600 mt-2">AI-powered trend analysis and predictions</p>
      </motion.div>

      {/* Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle>Sentiment Trend Analysis</CardTitle>
            <CardDescription>
              7-day sentiment trend analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <Line data={chartData} options={options} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Trend Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle>AI-Detected Trends</CardTitle>
            <CardDescription>
              Automatically identified patterns and insights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trends.map((trend) => (
                <motion.div
                  key={trend.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: trend.id * 0.1 }}
                  className={`p-4 rounded-lg border-2 ${
                    trend.impact === 'high' ? 'border-red-200 bg-red-50' :
                    trend.impact === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                    'border-green-200 bg-green-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {trend.trend === 'up' ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      )}
                      <h3 className="font-semibold text-gray-900">{trend.title}</h3>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          trend.impact === 'high' ? 'destructive' :
                          trend.impact === 'medium' ? 'default' : 'secondary'
                        }
                        className="text-xs"
                      >
                        {trend.impact} impact
                      </Badge>
                      <span className={`text-sm font-medium ${
                        trend.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {trend.value}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">{trend.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {trend.category}
                    </Badge>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>AI Recommendations</span>
            </CardTitle>
            <CardDescription>
              Actionable insights based on trend analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">📈 Capitalize on Positive Momentum</h4>
              <p className="text-blue-700 text-sm">
                With positive sentiment rising 15%, consider launching a customer testimonial campaign to amplify the positive buzz.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-900 mb-2">⚠️ Address Pricing Concerns</h4>
              <p className="text-yellow-700 text-sm">
                Create content addressing value proposition and consider pricing transparency initiatives to address growing concerns.
              </p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">🚀 Mobile Feature Opportunity</h4>
              <p className="text-green-700 text-sm">
                High demand for mobile features detected. Consider prioritizing mobile development in the roadmap.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};