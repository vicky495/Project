import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InfluencerDashboard from "./pages/InfluencerDashboard";
import BrandDashboard from "./pages/BrandDashboard";
import SearchInfluencers from "./pages/SearchInfluencers";
import CampaignCreate from "./pages/CampaignCreate";
import Chat from "./pages/Chat";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/influencer-dashboard"
          element={<InfluencerDashboard />}
        />

        <Route
          path="/brand-dashboard"
          element={<BrandDashboard />}
        />

        <Route
          path="/search"
          element={<SearchInfluencers />}
        />

        <Route
          path="/create-campaign"
          element={<CampaignCreate />}
        />

        <Route path="/chat" element={<Chat />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;