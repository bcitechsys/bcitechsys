import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Settings, Layout, BarChart3 } from 'lucide-react';

export const CustomDashboards = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Custom Dashboards</h1>
          <p className="text-muted-foreground">Create and manage your personalized dashboard views</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Dashboard
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-dashed border-2 hover:border-primary/50 transition-colors cursor-pointer">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Plus className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Create New Dashboard</h3>
            <p className="text-muted-foreground text-sm">Build a custom dashboard with your preferred widgets</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Sales Analytics</CardTitle>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
            <CardDescription>Revenue and sales performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Layout className="w-4 h-4" />
                6 widgets
              </div>
              <div className="flex items-center gap-1">
                <BarChart3 className="w-4 h-4" />
                Live data
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Customer Insights</CardTitle>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
            <CardDescription>Customer behavior and satisfaction metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Layout className="w-4 h-4" />
                4 widgets
              </div>
              <div className="flex items-center gap-1">
                <BarChart3 className="w-4 h-4" />
                Real-time
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dashboard Builder</CardTitle>
          <CardDescription>Drag and drop widgets to create your perfect dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Sentiment Chart", icon: BarChart3 },
              { name: "Activity Feed", icon: Layout },
              { name: "Metrics Cards", icon: BarChart3 },
              { name: "Trend Graph", icon: BarChart3 },
            ].map((widget) => (
              <div 
                key={widget.name}
                className="p-4 border border-dashed rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer"
              >
                <widget.icon className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">{widget.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};