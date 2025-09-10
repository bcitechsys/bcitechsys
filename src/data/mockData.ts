// Mock data for BciTechSys dashboard

export interface SentimentData {
  id: string;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  source: string;
  timestamp: string;
}

export interface TrendData {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

export interface MentionData {
  id: string;
  platform: string;
  author: string;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  timestamp: string;
  engagement: number;
}

export const mockSentimentData: SentimentData[] = [
  {
    id: '1',
    text: 'BciTechSys has excellent customer service and their AI solutions are top-notch!',
    sentiment: 'positive',
    confidence: 0.95,
    source: 'Twitter',
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    text: 'The new BciTechSys platform is revolutionary. It has transformed our business operations.',
    sentiment: 'positive',
    confidence: 0.89,
    source: 'LinkedIn',
    timestamp: '2024-01-15T09:15:00Z'
  },
  {
    id: '3',
    text: 'Had some issues with the initial setup but support team resolved it quickly.',
    sentiment: 'neutral',
    confidence: 0.72,
    source: 'Facebook',
    timestamp: '2024-01-15T08:45:00Z'
  },
  {
    id: '4',
    text: 'BciTechSys pricing could be more competitive compared to other solutions.',
    sentiment: 'negative',
    confidence: 0.81,
    source: 'Reddit',
    timestamp: '2024-01-15T07:20:00Z'
  },
  {
    id: '5',
    text: 'Love the new dashboard interface! Very intuitive and user-friendly.',
    sentiment: 'positive',
    confidence: 0.93,
    source: 'Twitter',
    timestamp: '2024-01-15T06:10:00Z'
  }
];

export const mockTrendData: TrendData[] = [
  { date: '2024-01-08', positive: 65, negative: 15, neutral: 20 },
  { date: '2024-01-09', positive: 70, negative: 12, neutral: 18 },
  { date: '2024-01-10', positive: 68, negative: 18, neutral: 14 },
  { date: '2024-01-11', positive: 75, negative: 10, neutral: 15 },
  { date: '2024-01-12', positive: 72, negative: 13, neutral: 15 },
  { date: '2024-01-13', positive: 78, negative: 8, neutral: 14 },
  { date: '2024-01-14', positive: 80, negative: 7, neutral: 13 },
  { date: '2024-01-15', positive: 82, negative: 6, neutral: 12 }
];

export const mockMentions: MentionData[] = [
  {
    id: '1',
    platform: 'Twitter',
    author: '@techexpert2024',
    text: 'Just implemented BciTechSys AI solution - blown away by the results! #AI #TechInnovation',
    sentiment: 'positive',
    timestamp: '2024-01-15T11:45:00Z',
    engagement: 156
  },
  {
    id: '2',
    platform: 'LinkedIn',
    author: 'Sarah Johnson',
    text: 'BciTechSys has been a game-changer for our analytics team. Highly recommend!',
    sentiment: 'positive',
    timestamp: '2024-01-15T11:30:00Z',
    engagement: 89
  },
  {
    id: '3',
    platform: 'Facebook',
    author: 'Tech Reviews Daily',
    text: 'Reviewing BciTechSys platform today. Some pros and cons to discuss.',
    sentiment: 'neutral',
    timestamp: '2024-01-15T11:15:00Z',
    engagement: 34
  },
  {
    id: '4',
    platform: 'Reddit',
    author: 'u/dataanalyst123',
    text: 'Anyone else think BciTechSys is overpriced for what it offers?',
    sentiment: 'negative',
    timestamp: '2024-01-15T11:00:00Z',
    engagement: 67
  }
];

export const mockInsights = [
  {
    id: '1',
    title: 'Positive Sentiment Spike',
    description: 'Customer satisfaction increased by 15% this week, primarily driven by new dashboard features.',
    impact: 'high',
    category: 'sentiment',
    timestamp: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Emerging Issue: Pricing Concerns',
    description: 'Multiple mentions about pricing competitiveness detected across social platforms.',
    impact: 'medium',
    category: 'risk',
    timestamp: '2024-01-15T09:30:00Z'
  },
  {
    id: '3',
    title: 'Feature Request Trend',
    description: 'Growing demand for mobile app features based on customer feedback analysis.',
    impact: 'medium',
    category: 'opportunity',
    timestamp: '2024-01-15T08:15:00Z'
  }
];

export const mockMetrics = {
  totalMentions: 1247,
  sentimentScore: 7.8,
  engagementRate: 12.4,
  reachEstimate: 45600,
  trendsChange: {
    mentions: '+8.3%',
    sentiment: '+0.7',
    engagement: '+2.1%',
    reach: '+12.4%'
  }
};

export const mockWordCloudData = [
  { text: 'excellent', value: 85 },
  { text: 'innovative', value: 72 },
  { text: 'reliable', value: 68 },
  { text: 'user-friendly', value: 64 },
  { text: 'efficient', value: 58 },
  { text: 'support', value: 54 },
  { text: 'dashboard', value: 48 },
  { text: 'analytics', value: 42 },
  { text: 'AI', value: 39 },
  { text: 'platform', value: 36 },
  { text: 'solution', value: 33 },
  { text: 'features', value: 30 }
];