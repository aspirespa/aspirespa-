import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import AdminPanel from "./pages/AdminPanel";
import DisplayScreen from "./pages/DisplayScreen";
import BookingPage from "./pages/BookingPage";
import MediaManager from "./pages/sections/MediaManager";
import TVControl from "./pages/sections/TVControlPanel";
import StatusDisplay from "./pages/sections/StatusDisplay";
import ManualMessage from "./pages/sections/ManualMessage";

// ✅ New screen-specific components
import TVInside from "./pages/TVInside";
import TVOutside from "./pages/TVOutside";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/media" element={<MediaManager />} />
        <Route path="/admin/tv" element={<TVControl />} />
        <Route path="/admin/status" element={<StatusDisplay />} />
        <Route path="/admin/message" element={<ManualMessage />} />
        <Route path="/display" element={<DisplayScreen />} />
        <Route path="/book" element={<BookingPage />} />
        {/* ✅ New routes for separate TVs */}
        <Route path="/tv-inside" element={<TVInside />} />
        <Route path="/tv-outside" element={<TVOutside />} />
      </Routes>
    </Router>
  );
}

export default App;