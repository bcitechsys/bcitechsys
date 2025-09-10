import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Activity,
  TrendingUp,
  Layout,
  FileText,
  Settings,
  User,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import logo from '/logo.svg'
interface SidebarProps {
  user: any;
  onLogout: () => void;
}

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Layout, path: '/dashboard' },
  { id: 'sentiment', label: 'Sentiment Analysis', icon: BarChart3, path: '/dashboard/sentiment' },
  { id: 'monitoring', label: 'Real-time Monitoring', icon: Activity, path: '/dashboard/monitoring' },
  { id: 'trends', label: 'Trend Insights', icon: TrendingUp, path: '/dashboard/trends' },
  { id: 'custom', label: 'Custom Dashboards', icon: Layout, path: '/dashboard/custom' },
  { id: 'reports', label: 'Reporting', icon: FileText, path: '/dashboard/reports' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' }
];

export const Sidebar = ({ user, onLogout }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar when route changes
  const handleMobileClose = () => {
    setIsMobileOpen(false);
  };

  // Close mobile sidebar when location changes
  useEffect(() => {
    setIsMobileOpen(false);
    // Debug: Log current path to help identify issues
    console.log('Current path:', location.pathname);
  }, [location.pathname]);

  const sidebarVariants = {
    expanded: { width: '280px' },
    collapsed: { width: '80px' }
  };

  const SidebarContent = () => (
    <div className="sidebar-enterprise h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-36 h-12  rounded-lg flex items-center justify-center">
            <img src={logo} alt="" />
          </div>
          
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            // Simple and precise active state detection
            const isActive = location.pathname === item.path;
            
            // Debug: Log active state for each item
            if (isActive) {
              console.log(`Active item: ${item.label} (${item.path})`);
            }
            
            return (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                  style={{
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.2)' : 'transparent'
                  }}
                  onClick={handleMobileClose}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback className="bg-white/20 text-white">
              {user?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 min-w-0"
            >
              <p className="text-white font-medium text-sm truncate">{user?.name}</p>
              <p className="text-white/70 text-xs truncate">{user?.role}</p>
            </motion.div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="text-white/70 hover:text-white hover:bg-white/10 p-2"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        variants={sidebarVariants}
        animate={isCollapsed ? 'collapsed' : 'expanded'}
        className="hidden lg:block h-screen fixed left-0 top-0 z-40"
      >
        <SidebarContent />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-6 bg-white shadow-lg hover:bg-gray-50 text-gray-600 w-6 h-6 rounded-full p-0"
        >
          {isCollapsed ? <Menu className="w-3 h-3" /> : <X className="w-3 h-3" />}
        </Button>
      </motion.div>

      {/* Mobile Hamburger */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white shadow-lg hover:bg-gray-50"
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={handleMobileClose}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="lg:hidden fixed left-0 top-0 h-full w-80 z-50"
          >
            <SidebarContent />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMobileClose}
              className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </Button>
          </motion.div>
        </>
      )}
    </>
  );
};