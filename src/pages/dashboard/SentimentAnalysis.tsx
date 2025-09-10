import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Download, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SentimentChart } from '@/components/charts/SentimentChart';
import { mockSentimentData, mockWordCloudData } from '@/data/mockData';

export const SentimentAnalysis = () => {
  const [filterSource, setFilterSource] = useState('all');
  const [filterSentiment, setFilterSentiment] = useState('all');

  const filteredData = mockSentimentData.filter(item => {
    if (filterSource !== 'all' && item.source.toLowerCase() !== filterSource) return false;
    if (filterSentiment !== 'all' && item.sentiment !== filterSentiment) return false;
    return true;
  });

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting sentiment analysis data...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-dm-sans font-bold text-gray-900">Sentiment Analysis</h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">AI-powered sentiment insights from customer feedback</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <Button variant="outline" onClick={handleExport} className="w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            <span className="hidden xs:inline">Export Data</span>
            <span className="xs:hidden">Export</span>
          </Button>
          <Button className="w-full sm:w-auto">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="card-enterprise">
          <CardContent className="p-4">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <span className="text-sm font-medium">Filters</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                    <label className="text-sm font-medium whitespace-nowrap">Source:</label>
                    <Select value={filterSource} onValueChange={setFilterSource}>
                      <SelectTrigger className="w-full sm:w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Sources</SelectItem>
                        <SelectItem value="twitter">Twitter</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="reddit">Reddit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                    <label className="text-sm font-medium whitespace-nowrap">Sentiment:</label>
                    <Select value={filterSentiment} onValueChange={setFilterSentiment}>
                      <SelectTrigger className="w-full sm:w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="positive">Positive</SelectItem>
                        <SelectItem value="neutral">Neutral</SelectItem>
                        <SelectItem value="negative">Negative</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Badge variant="secondary" className="self-start sm:self-center">
                  {filteredData.length} results
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Sentiment Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-2 xl:col-span-1"
        >
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle className="text-lg">Sentiment Distribution</CardTitle>
              <CardDescription>
                Overall sentiment breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-80">
                <SentimentChart />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Word Cloud Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="md:col-span-2 xl:col-span-1"
        >
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle className="text-lg">Key Terms</CardTitle>
              <CardDescription>
                Most mentioned keywords
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockWordCloudData.slice(0, 8).map((word, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate flex-1 mr-2">{word.text}</span>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <div className="w-16 sm:w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(word.value / 100) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500 w-8 text-right">{word.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="md:col-span-2 xl:col-span-1"
        >
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle className="text-lg">AI Insights</CardTitle>
              <CardDescription>
                Automated analysis results
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900 text-sm">Positive Trend</h4>
                <p className="text-xs sm:text-sm text-green-700 mt-1">
                  Customer satisfaction has increased by 12% this week
                </p>
              </div>
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-medium text-yellow-900 text-sm">Attention Needed</h4>
                <p className="text-xs sm:text-sm text-yellow-700 mt-1">
                  Pricing concerns mentioned in 18% of negative feedback
                </p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 text-sm">Opportunity</h4>
                <p className="text-xs sm:text-sm text-blue-700 mt-1">
                  High demand for mobile features detected
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle className="text-lg">Detailed Analysis</CardTitle>
            <CardDescription>
              Individual sentiment analysis results
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredData.map((item) => (
                <div key={item.id} className="p-3 sm:p-4 border border-gray-200 rounded-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 space-y-2 sm:space-y-0">
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                      <Badge 
                        variant={
                          item.sentiment === 'positive' ? 'default' :
                          item.sentiment === 'negative' ? 'destructive' : 'secondary'
                        }
                        className="self-start"
                      >
                        {item.sentiment}
                      </Badge>
                      <span className="text-sm font-medium">{item.source}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4">
                      <span className="text-xs sm:text-sm text-gray-500">
                        Confidence: {(item.confidence * 100).toFixed(0)}%
                      </span>
                      <span className="text-xs sm:text-sm text-gray-500">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};