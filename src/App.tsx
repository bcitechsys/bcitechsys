import { ReactNode } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SignIn } from "./pages/auth/SignIn";
import { SignUp } from "./pages/auth/SignUp";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { SentimentAnalysis } from "./pages/dashboard/SentimentAnalysis";
import { RealTimeMonitoring } from "./pages/dashboard/RealTimeMonitoring";
import { TrendInsights } from "./pages/dashboard/TrendInsights";
import { CustomDashboards } from "./pages/dashboard/CustomDashboards";
import { Reporting } from "./pages/dashboard/Reporting";
import { Settings } from "./pages/dashboard/Settings";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import NotFound from "./pages/NotFound";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Firebase authentication is now handled in AuthContext.tsx

const queryClient = new QueryClient();

// Protected Route component
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/auth/signin" replace />;
};

const App = () => {
  const AppContent = () => {
    const { user, login, register, logout, isLoading } = useAuth();

    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route 
            path="/auth/signin" 
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <SignIn onLogin={login} isLoading={isLoading} />
              )
            } 
          />
          <Route 
            path="/auth/signup" 
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <SignUp onRegister={register} isLoading={isLoading} />
              )
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              user ? (
                <DashboardLayout user={user} onLogout={logout} />
              ) : (
                <Navigate to="/auth/signin" replace />
              )
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="sentiment" element={<SentimentAnalysis />} />
            <Route path="monitoring" element={<RealTimeMonitoring />} />
            <Route path="trends" element={<TrendInsights />} />
            <Route path="custom" element={<CustomDashboards />} />
            <Route path="reports" element={<Reporting />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    );
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
