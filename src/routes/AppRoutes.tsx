import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import LandingPage from '../pages/LandingPage';
import AIAnalytics from '../pages/AIAnalytics';
import BlockchainExplorer from '../pages/BlockchainExplorer';
import Shipments from '../pages/Shipments';
import Settings from '../pages/Settings';
import MainLayout from '../components/layout/MainLayout';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="shipments" element={<Shipments />} />
        <Route path="analytics" element={<AIAnalytics />} />
        <Route path="blockchain" element={<BlockchainExplorer />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
