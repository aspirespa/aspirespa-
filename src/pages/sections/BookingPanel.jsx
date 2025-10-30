import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function BookingPanel() {
  const [screenTarget, setScreenTarget] = useState("both");

  const bookings = [
    { id: 1001, name: "Ali M", service: "Foam Wash", status: "In Progress" },
    { id: 1002, name: "Sara B", service: "Interior Clean", status: "Waiting" },
    { id: 1003, name: "Irfan K", service: "Premium Polish", status: "Ready" },
    { id: 1004, name: "Zoya R", service: "Quick Wash", status: "Scheduled" },
    { id: 1005, name: "Ravi S", service: "Full Detail", status: "Completed" },
    { id: 1006, name: "Meena J", service: "Tyre Cleaning", status: "In Progress" },
    { id: 1007, name: "Faizal L", service: "Engine Bay", status: "Waiting" },
    { id: 1008, name: "Ayesha Z", service: "Interior Steam", status: "In Progress" },
    { id: 1009, name: "Omar H", service: "Paint Protection", status: "Completed" },
    { id: 1010, name: "Neha D", service: "Interior Vacuum", status: "Ready" },
  ];

  const handleDisplay = async () => {
    const { error } = await supabase.from("tv_commands").insert({
      type: "booking",
      value: "", // No specific value needed
      screen: screenTarget, // ✅ Target screen (inside / outside / both)
    });

    if (error) {
      console.error("Supabase Insert Error:", error.message);
      alert("❌ Failed to send command");
    } else {
      alert(`✅ Booking panel displayed on ${screenTarget} screen(s).`);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">📋 Live Bookings</h2>
        <div className="flex gap-3 items-center">
          <select
            value={screenTarget}
            onChange={(e) => setScreenTarget(e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded text-sm"
          >
            <option value="both">🖥 Both Screens</option>
            <option value="inside">🏠 Inside Screen</option>
            <option value="outside">🚗 Outside Screen</option>
          </select>
          <button
            onClick={handleDisplay}
            className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded"
          >
            Display on TV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full text-sm text-left text-gray-300">
          <thead className="bg-gray-700 text-gray-100 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Booking ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-gray-700 hover:bg-gray-700/30">
                <td className="px-4 py-2">{b.id}</td>
                <td className="px-4 py-2">{b.name}</td>
                <td className="px-4 py-2">{b.service}</td>
                <td
                  className={`px-4 py-2 font-medium ${
                    b.status === "Completed"
                      ? "text-green-400"
                      : b.status === "Waiting"
                      ? "text-yellow-300"
                      : b.status === "In Progress"
                      ? "text-sky-300"
                      : "text-gray-300"
                  }`}
                >
                  {b.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingPanel;