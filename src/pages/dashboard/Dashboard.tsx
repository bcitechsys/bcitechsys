import { motion } from 'framer-motion';
import { TrendingUp, Users, MessageSquare, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockMetrics, mockInsights, mockSentimentData } from '@/data/mockData';

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Card className="card-enterprise">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{title}</p>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
          </div>
          <div className={`flex items-center space-x-1 ${
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'up' ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">{change}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

export const Dashboard = () => {
  const recentSentiments = mockSentimentData.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-dm-sans font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Monitor your AI-powered analytics and insights</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Mentions"
          value={mockMetrics.totalMentions.toLocaleString()}
          change={mockMetrics.trendsChange.mentions}
          icon={MessageSquare}
          trend="up"
        />
        <StatCard
          title="Sentiment Score"
          value={mockMetrics.sentimentScore.toFixed(1)}
          change={mockMetrics.trendsChange.sentiment}
          icon={TrendingUp}
          trend="up"
        />
        <StatCard
          title="Engagement Rate"
          value={`${mockMetrics.engagementRate}%`}
          change={mockMetrics.trendsChange.engagement}
          icon={BarChart3}
          trend="up"
        />
        <StatCard
          title="Reach Estimate"
          value={mockMetrics.reachEstimate.toLocaleString()}
          change={mockMetrics.trendsChange.reach}
          icon={Users}
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Insights */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                AI Insights
                <Button variant="outline" size="sm">View All</Button>
              </CardTitle>
              <CardDescription>
                Latest insights from your data analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockInsights.map((insight) => (
                <div key={insight.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    insight.impact === 'high' ? 'bg-red-500' :
                    insight.impact === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{insight.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant={insight.category === 'risk' ? 'destructive' : 'secondary'}>
                        {insight.category}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(insight.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Sentiment Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Sentiment Analysis
                <Button variant="outline" size="sm">View All</Button>
              </CardTitle>
              <CardDescription>
                Latest analyzed mentions and reviews
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentSentiments.map((item) => (
                <div key={item.id} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={
                        item.sentiment === 'positive' ? 'default' :
                        item.sentiment === 'negative' ? 'destructive' : 'secondary'
                      }
                    >
                      {item.sentiment}
                    </Badge>
                    <span className="text-sm text-gray-500">{item.source}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{item.text}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Confidence: {(item.confidence * 100).toFixed(0)}%
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Access your most used features quickly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <BarChart3 className="w-6 h-6" />
                <span className="text-sm">Sentiment Analysis</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <TrendingUp className="w-6 h-6" />
                <span className="text-sm">Trend Analysis</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <MessageSquare className="w-6 h-6" />
                <span className="text-sm">Live Monitoring</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2">
                <Users className="w-6 h-6" />
                <span className="text-sm">Generate Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};