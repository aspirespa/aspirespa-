// src/components/StatusDisplay.jsx
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function StatusDisplay() {
  const [screenTarget, setScreenTarget] = useState("inside");

  const sendCommand = async (status) => {
    const targets =
      screenTarget === "both" ? ["inside", "outside"] : [screenTarget];

    for (const screen of targets) {
      const { error } = await supabase.from("tv_commands").insert([
        {
          screen,
          type: "status",
          value: status,
        },
      ]);

      if (error) {
        console.error("Insert Error:", error.message);
        alert(`❌ Failed to send status to ${screen.toUpperCase()} TV.`);
      } else {
        console.log(`✅ "${status}" sent to ${screen.toUpperCase()} TV.`);
      }
    }
    alert(`✅ "${status}" sent to ${screenTarget.toUpperCase()} TV!`);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4">📢 Quick Status Display</h2>
      <p className="text-gray-400 mb-4">
        Choose a TV and click a status to instantly broadcast it.
      </p>

      {/* Select Target */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-1 text-white">
          Select Target Screen:
        </label>
        <select
          value={screenTarget}
          onChange={(e) => setScreenTarget(e.target.value)}
          className="bg-gray-700 text-white px-4 py-2 rounded"
        >
          <option value="inside">Inside TV</option>
          <option value="outside">Outside TV</option>
          <option value="both">Both TVs</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => sendCommand("🚿 WASH IN PROGRESS")}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded"
        >
          🚿 Wash in Progress
        </button>

        <button
          onClick={() => sendCommand("✅ READY TO COLLECT")}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded"
        >
          ✅ Ready to Collect
        </button>

        <button
          onClick={() => sendCommand("🟢 AVAILABLE")}
          className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded"
        >
          🟢 Available
        </button>
      </div>
    </div>
  );
}

export default StatusDisplay;