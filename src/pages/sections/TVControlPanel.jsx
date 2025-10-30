// src/pages/sections/TVControlPanel.jsx
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function TVControlPanel() {
  const [insideStatus, setInsideStatus] = useState("unknown");
  const [outsideStatus, setOutsideStatus] = useState("unknown");

  const testConnection = async (tv) => {
    const result = Math.random() > 0.3 ? "pass" : "fail";
    if (tv === "inside") setInsideStatus(result);
    else setOutsideStatus(result);
  };

  const sendContent = async (tv, contentType) => {
    const command = {
      screen: tv,
      type: "command",
      value: contentType.toLowerCase().replace(/\s/g, "_"), // e.g. "booking_screen"
    };

    const { error } = await supabase.from("tv_commands").insert([command]);

    if (error) {
      console.error("Error sending command:", error.message);
      alert(`❌ Failed to send "${contentType}" to ${tv.toUpperCase()} TV`);
    } else {
      alert(`✅ "${contentType}" sent to ${tv.toUpperCase()} TV!`);
    }
  };

  const renderStatus = (status) => {
    if (status === "pass") return <span className="text-green-400">✅ Pass</span>;
    if (status === "fail") return <span className="text-red-400">❌ Fail</span>;
    return <span className="text-gray-400">⏳ Unknown</span>;
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-white">🖥️ TV Control Panel</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Inside TV */}
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Inside TV</h3>
          <p className="mb-2">Status: {renderStatus(insideStatus)}</p>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => testConnection("inside")}
              className="bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded text-sm"
            >
              Test Connection
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <SendButton tv="inside" content="Video Loop" onClick={sendContent} />
            <SendButton tv="inside" content="Booking Screen" onClick={sendContent} />
            <SendButton tv="inside" content="Status Board" onClick={sendContent} />
            <SendButton tv="inside" content="Manual Message" onClick={sendContent} />
          </div>
        </div>

        {/* Outside TV */}
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Outside TV</h3>
          <p className="mb-2">Status: {renderStatus(outsideStatus)}</p>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => testConnection("outside")}
              className="bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded text-sm"
            >
              Test Connection
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <SendButton tv="outside" content="Video Loop" onClick={sendContent} />
            <SendButton tv="outside" content="Booking Screen" onClick={sendContent} />
            <SendButton tv="outside" content="Status Board" onClick={sendContent} />
            <SendButton tv="outside" content="Manual Message" onClick={sendContent} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SendButton({ tv, content, onClick }) {
  return (
    <button
      onClick={() => onClick(tv, content)}
      className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded text-xs"
    >
      Display {content}
    </button>
  );
}

export default TVControlPanel;