import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Calendar, TrendingUp, Users, Activity } from 'lucide-react';

export const Reporting = () => {
  const reports = [
    {
      id: 1,
      title: "Monthly Sentiment Report",
      description: "Comprehensive analysis of customer sentiment trends",
      type: "Automated",
      status: "Ready",
      lastGenerated: "2 hours ago",
      icon: TrendingUp
    },
    {
      id: 2,
      title: "Customer Engagement Summary",
      description: "Overview of customer interactions and engagement metrics",
      type: "Manual",
      status: "Generating",
      lastGenerated: "1 day ago",
      icon: Users
    },
    {
      id: 3,
      title: "Real-time Activity Report",
      description: "Live monitoring and activity tracking summary",
      type: "Automated",
      status: "Ready",
      lastGenerated: "30 minutes ago",
      icon: Activity
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Reporting</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Generate and manage AI-powered reports and insights</p>
        </div>
        <Button className="gap-2 w-full sm:w-auto">
          <FileText className="w-4 h-4" />
          Generate Report
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">12</p>
                <p className="text-muted-foreground text-xs sm:text-sm">Total Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">3</p>
                <p className="text-muted-foreground text-xs sm:text-sm">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2 lg:col-span-1">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">47</p>
                <p className="text-muted-foreground text-xs sm:text-sm">Downloads</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Available Reports</CardTitle>
          <CardDescription>View and download your generated reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg hover:bg-muted/50 transition-colors gap-3 sm:gap-0">
                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <report.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-sm sm:text-base">{report.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{report.description}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-2">
                      <Badge variant="outline" className="text-xs self-start">{report.type}</Badge>
                      <span className="text-xs text-muted-foreground">Last generated: {report.lastGenerated}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <Badge variant={report.status === 'Ready' ? 'default' : 'secondary'} className="text-xs">
                    {report.status}
                  </Badge>
                  {report.status === 'Ready' && (
                    <Button size="sm" variant="outline" className="gap-2 text-xs">
                      <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Download</span>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Report Generator</CardTitle>
          <CardDescription>Create custom reports with AI-powered insights</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-sm sm:text-base">Report Types</h4>
              <div className="space-y-2">
                {[
                  "Sentiment Analysis Summary",
                  "Customer Engagement Report",
                  "Trend Analysis Report",
                  "Performance Metrics Report"
                ].map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-xs sm:text-sm">{type}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-sm sm:text-base">Export Formats</h4>
              <div className="space-y-2">
                {[
                  "PDF Report",
                  "Excel Spreadsheet",
                  "CSV Data Export",
                  "PowerPoint Presentation"
                ].map((format) => (
                  <div key={format} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0"></div>
                    <span className="text-xs sm:text-sm">{format}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};