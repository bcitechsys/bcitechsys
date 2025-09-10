import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Play, Pause, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockMentions } from '@/data/mockData';

export const RealTimeMonitoring = () => {
  const [isLive, setIsLive] = useState(true);
  const [mentions, setMentions] = useState(mockMentions);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate new mentions
      const newMention = {
        id: Date.now().toString(),
        platform: ['Twitter', 'Facebook', 'LinkedIn', 'Reddit'][Math.floor(Math.random() * 4)],
        author: `User${Math.floor(Math.random() * 1000)}`,
        text: [
          'Just discovered BciTechSys - amazing AI capabilities!',
          'BciTechSys dashboard is exactly what we needed for our business.',
          'Trying out BciTechSys platform - initial impressions are positive.',
          'BciTechSys support team was very helpful with our setup.',
          'The analytics from BciTechSys have been really insightful.'
        ][Math.floor(Math.random() * 5)],
        sentiment: ['positive', 'negative', 'neutral'][Math.floor(Math.random() * 3)] as 'positive' | 'negative' | 'neutral',
        timestamp: new Date().toISOString(),
        engagement: Math.floor(Math.random() * 200)
      };
      
      setMentions(prev => [newMention, ...prev.slice(0, 19)]);
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <h1 className="text-2xl sm:text-3xl font-dm-sans font-bold text-gray-900">Real-Time Monitoring</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span className={`text-sm font-medium ${isLive ? 'text-green-600' : 'text-gray-500'}`}>
                {isLive ? 'LIVE' : 'PAUSED'}
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <Button 
              variant={isLive ? "destructive" : "default"}
              onClick={() => setIsLive(!isLive)}
              className="w-full sm:w-auto"
            >
              {isLive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isLive ? 'Pause' : 'Resume'}
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <Card className="card-enterprise">
          <CardContent className="p-3 sm:p-4">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-green-600">{mentions.filter(m => m.sentiment === 'positive').length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Positive</p>
            </div>
          </CardContent>
        </Card>
        <Card className="card-enterprise">
          <CardContent className="p-3 sm:p-4">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-red-600">{mentions.filter(m => m.sentiment === 'negative').length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Negative</p>
            </div>
          </CardContent>
        </Card>
        <Card className="card-enterprise">
          <CardContent className="p-3 sm:p-4">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-gray-600">{mentions.filter(m => m.sentiment === 'neutral').length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Neutral</p>
            </div>
          </CardContent>
        </Card>
        <Card className="card-enterprise">
          <CardContent className="p-3 sm:p-4">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-blue-600">{mentions.length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Total Today</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Live Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="card-enterprise">
          <CardHeader>
            <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-lg">Live Mention Feed</span>
              <Badge variant={isLive ? "default" : "secondary"} className="self-start sm:self-center">
                {isLive ? 'Streaming' : 'Paused'}
              </Badge>
            </CardTitle>
            <CardDescription>
              Real-time mentions across all monitored platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4 max-h-80 sm:max-h-96 overflow-y-auto">
              {mentions.map((mention, index) => (
                <motion.div
                  key={mention.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                      mention.sentiment === 'positive' ? 'bg-green-500' :
                      mention.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 space-y-1 sm:space-y-0">
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                        <span className="font-medium text-sm truncate">{mention.author}</span>
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {mention.platform}
                          </Badge>
                          <Badge 
                            variant={
                              mention.sentiment === 'positive' ? 'default' :
                              mention.sentiment === 'negative' ? 'destructive' : 'secondary'
                            }
                            className="text-xs"
                          >
                            {mention.sentiment}
                          </Badge>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(mention.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed break-words">{mention.text}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        Engagement: {mention.engagement}
                      </span>
                      {index === 0 && isLive && (
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          NEW
                        </Badge>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};