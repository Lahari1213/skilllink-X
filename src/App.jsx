import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { ThemeProvider } from '@/components/ThemeContext';

import Landing from './pages/Landing';
import DashboardLayout from './components/layout/DashboardLayout';
import ClientDashboard from './pages/ClientDashboard';
import ClientProjects from './pages/ClientProjects';
import ClientProposals from './pages/ClientProposals';
import AIRecommendations from './pages/AIRecommendations';
import ClientPayments from './pages/ClientPayments';
import AppSettings from './pages/AppSettings';
import PostProject from './pages/PostProject';
import ProjectDetails from './pages/ProjectDetails';
import FreelancerDashboard from './pages/FreelancerDashboard';
import BrowseProjects from './pages/BrowseProjects';
import SubmitProposal from './pages/SubmitProposal';
import MyProposals from './pages/MyProposals';
import FreelancerActive from './pages/FreelancerActive';
import Earnings from './pages/Earnings';
import FreelancerProfile from './pages/FreelancerProfile';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
          <p className="text-sm text-slate-400">Loading SkillLink X...</p>
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Landing" replace />} />
      <Route path="/Landing" element={<Landing />} />

      {/* Client Routes */}
      <Route element={<DashboardLayout role="client" />}>
        <Route path="/ClientDashboard" element={<ClientDashboard />} />
        <Route path="/ClientProjects" element={<ClientProjects />} />
        <Route path="/ClientProposals" element={<ClientProposals />} />
        <Route path="/AIRecommendations" element={<AIRecommendations />} />
        <Route path="/ClientPayments" element={<ClientPayments />} />
        <Route path="/AppSettings" element={<AppSettings />} />
        <Route path="/PostProject" element={<PostProject />} />
        <Route path="/ProjectDetails" element={<ProjectDetails />} />
      </Route>

      {/* Freelancer Routes */}
      <Route element={<DashboardLayout role="freelancer" />}>
        <Route path="/FreelancerDashboard" element={<FreelancerDashboard />} />
        <Route path="/BrowseProjects" element={<BrowseProjects />} />
        <Route path="/SubmitProposal" element={<SubmitProposal />} />
        <Route path="/MyProposals" element={<MyProposals />} />
        <Route path="/FreelancerActive" element={<FreelancerActive />} />
        <Route path="/Earnings" element={<Earnings />} />
        <Route path="/FreelancerProfile" element={<FreelancerProfile />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App