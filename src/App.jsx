import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FarmerProvider } from "./context/FarmerContext.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Planner from "./pages/Planner.jsx";
import Crops from "./pages/Crops.jsx";
import Market from "./pages/Market.jsx";
import Schemes from "./pages/Schemes.jsx";
import Recommendations from "./pages/Recommendations.jsx";
import Weather from "./pages/Weather.jsx";
import FeaturePage from "./pages/FeaturePage.jsx";
import NotFound from "./pages/NotFound.jsx";
import Expenses from "./pages/Expenses.jsx";
import SavedSchemes from "./pages/SavedSchemes.jsx";
import Notifications from "./pages/Notifications.jsx";

function AppLayout() {
  return <div className="app-shell"><SiteHeader /><main className="main-content"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
    <Route path="/crops" element={<Crops />} />
    <Route path="/market" element={<Market />} />
    <Route path="/schemes" element={<Schemes />} />
    <Route path="/recommendations" element={<Recommendations />} />
    <Route path="/weather" element={<Weather />} />
    <Route path="/saved-schemes" element={<ProtectedRoute><SavedSchemes /></ProtectedRoute>} />
    <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
    <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
    <Route path="/help" element={<FeaturePage title="Help and Support" description="Support information will be expanded in the next stage." />} />
    <Route path="/admin" element={<ProtectedRoute><FeaturePage title="Admin Dashboard" description="Admin tools will be migrated in a later stage." /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><SiteFooter /></div>;
}

export default function App() {
  return <FarmerProvider><BrowserRouter><AppLayout /></BrowserRouter></FarmerProvider>;
}
