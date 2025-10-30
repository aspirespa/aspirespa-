import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function ManualMessage() {
  const [message, setMessage] = useState("");
  const [screenTarget, setScreenTarget] = useState("both");

  const handleDisplay = async () => {
    if (!message.trim()) {
      alert("Please type a message before sending.");
      return;
    }

    // ✅ Insert into Supabase tv_commands
    const { error } = await supabase.from("tv_commands").insert({
      type: "manual",
      value: message.trim(),
      screen: screenTarget, // inside / outside / both
    });

    if (error) {
      console.error("Supabase Error:", error.message);
      alert("❌ Failed to send message to TV.");
    } else {
      alert(`✅ Message displayed on ${screenTarget} screen(s).`);
      setMessage("");
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4">💬 Manual Message Display</h2>
      <p className="text-gray-400 mb-6">
        Type a custom message and broadcast it fullscreen on selected TV
        screens.
      </p>

      {/* ✅ Screen Target Dropdown */}
      <div className="mb-4">
        <label className="text-gray-300 text-sm mr-2">Select Screen:</label>
        <select
          value={screenTarget}
          onChange={(e) => setScreenTarget(e.target.value)}
          className="bg-gray-700 text-white px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
        >
          <option value="both">🖥 Both Screens</option>
          <option value="inside">🏠 Inside Screen</option>
          <option value="outside">🚗 Outside Screen</option>
        </select>
      </div>

      {/* ✅ Message Input */}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        placeholder="Enter message to display..."
        className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded p-3 focus:outline-none focus:border-sky-600"
      />

      {/* ✅ Send Button */}
      <div className="flex justify-end mt-4">
        <button
          onClick={handleDisplay}
          className="bg-sky-600 hover:bg-sky-700 px-6 py-2 rounded text-white font-semibold"
        >
          Display Message
        </button>
      </div>
    </div>
  );
}

export default ManualMessage;