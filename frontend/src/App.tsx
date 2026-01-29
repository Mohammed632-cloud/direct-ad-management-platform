import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AdZones } from './components/direct-ads/AdZones';
import { DirectCampaigns } from './components/direct-ads/DirectCampaigns';
import { DirectAdvertisers } from './components/direct-ads/DirectAdvertisers';
import { Creatives } from './components/direct-ads/Creatives';
import { DirectAnalytics } from './components/direct-ads/DirectAnalytics';
import { NewAdUnitPage } from './components/direct-ads/pages/NewAdUnitPage';
import { NewOrderPage } from './components/direct-ads/pages/NewOrderPage';
import { NewAdvertiserPage } from './components/direct-ads/pages/NewAdvertiserPage';
import { NewCreativePage } from './components/direct-ads/pages/NewCreativePage';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = React.useState('orders');
  
  // Update active tab based on current path (ignore /new sub-routes for tab highlight)
  React.useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/units') || path.startsWith('/zones')) setActiveTab('units');
    else if (path.startsWith('/orders') || path.startsWith('/campaigns')) setActiveTab('orders');
    else if (path.startsWith('/advertisers')) setActiveTab('advertisers');
    else if (path.startsWith('/creatives')) setActiveTab('creatives');
    else if (path.includes('/reporting') || path.includes('/analytics')) setActiveTab('reporting');
  }, [location.pathname]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const routes: Record<string, string> = {
      units: '/units',
      orders: '/orders',
      advertisers: '/advertisers',
      creatives: '/creatives',
      reporting: '/reporting'
    };
    navigate(routes[tabId]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gradient-to-r from-ocean-700 via-ocean-600 to-ocean-500 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex h-14 items-center justify-between">
            <h1 className="text-lg font-semibold text-white">Ad Manager</h1>
            
            {/* Top nav tabs */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="rounded-md p-1 grid grid-cols-5 gap-1">
                <button
                  onClick={() => handleTabChange('units')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-normal ${
                    activeTab === 'units'
                      ? 'bg-ocean-700 text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-ocean-700/70'
                  }`}
                >
                  Inventory
                </button>
                <button
                  onClick={() => handleTabChange('orders')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-normal ${
                    activeTab === 'orders'
                      ? 'bg-ocean-700 text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-ocean-700/70'
                  }`}
                >
                  Orders
                </button>
                <button
                  onClick={() => handleTabChange('advertisers')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-normal ${
                    activeTab === 'advertisers'
                      ? 'bg-ocean-700 text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-ocean-700/70'
                  }`}
                >
                  Advertisers
                </button>
                <button
                  onClick={() => handleTabChange('creatives')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-normal ${
                    activeTab === 'creatives'
                      ? 'bg-ocean-700 text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-ocean-700/70'
                  }`}
                >
                  Creatives
                </button>
                <button
                  onClick={() => handleTabChange('reporting')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-normal ${
                    activeTab === 'reporting'
                      ? 'bg-ocean-700 text-white shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-ocean-700/70'
                  }`}
                >
                  Reporting
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/orders" />} />
        <Route path="/units" element={<AdZones />} />
        <Route path="/units/new" element={<NewAdUnitPage />} />
        <Route path="/orders" element={<DirectCampaigns />} />
        <Route path="/orders/new" element={<NewOrderPage />} />
        <Route path="/advertisers" element={<DirectAdvertisers />} />
        <Route path="/advertisers/new" element={<NewAdvertiserPage />} />
        <Route path="/creatives" element={<Creatives />} />
        <Route path="/creatives/new" element={<NewCreativePage />} />
        <Route path="/reporting" element={<DirectAnalytics />} />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="/zones" element={<Navigate to="/units" />} />
        <Route path="/campaigns" element={<Navigate to="/orders" />} />
        <Route path="/analytics" element={<Navigate to="/reporting" />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
