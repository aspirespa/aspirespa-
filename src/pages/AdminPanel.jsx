// src/pages/AdminPanel.jsx
import { useState } from "react";
import TVControlPanel from "./sections/TVControlPanel";
import BookingPanel from "./sections/BookingPanel";
import StatusDisplay from "./sections/StatusDisplay";
import ManualMessage from "./sections/ManualMessage";
import MediaManager from "./sections/MediaManager"; // ✅ Correct updated import

const sections = [
  { key: "tv", label: "TV Control", component: <TVControlPanel /> },
  { key: "media", label: "Media Manager", component: <MediaManager /> }, // ✅ Use updated manager
  { key: "bookings", label: "Booking Panel", component: <BookingPanel /> },
  { key: "status", label: "Status Display", component: <StatusDisplay /> },
  { key: "manual", label: "Manual Message", component: <ManualMessage /> },
];

function AdminPanel() {
  const [activeTab, setActiveTab] = useState("tv");

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col">
        <img src="/aspire-logo.png" alt="Aspire Logo" className="w-32 mx-auto mb-8" />
        <nav className="flex flex-col gap-3">
          {sections.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`text-left px-4 py-2 rounded ${
                activeTab === key ? "bg-sky-600" : "hover:bg-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto text-xs text-gray-400 text-center pt-6 border-t border-gray-700">
          Aspire Admin v1.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {sections.find((s) => s.key === activeTab)?.component}
      </main>
    </div>
  );
}

export default AdminPanel;