import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SubscriptionSelection from './pages/SubscriptionSelection';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import PreAnalysisRoom from './pages/PreAnalysisRoom';
import PostAnalysisRoom from './pages/PostAnalysisRoom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/plans" element={<SubscriptionSelection />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/room/pre-analysis" element={<PreAnalysisRoom />} />
        <Route path="/room/post-analysis" element={<PostAnalysisRoom />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        {/* Fallback routes for NavLink demonstration */}
        <Route path="/explore" element={<Dashboard />} />
        <Route path="/social" element={<Dashboard />} />
        <Route path="/profile" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
