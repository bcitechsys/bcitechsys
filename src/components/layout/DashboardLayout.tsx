import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface DashboardLayoutProps {
  user: any;
  onLogout: () => void;
}

export const DashboardLayout = ({ user, onLogout }: DashboardLayoutProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      <Header user={user} onLogout={onLogout} isCollapsed={isCollapsed} />
      
      <main 
        className={`transition-all duration-300 pt-16 ${
          isCollapsed ? 'lg:ml-20' : 'lg:ml-80'
        }`}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};