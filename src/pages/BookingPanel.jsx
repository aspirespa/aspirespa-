// src/components/BookingPanel.jsx
import { supabase } from "../lib/supabaseClient";

function BookingPanel() {
  const bookings = [
    { id: 101, name: "Ali M", service: "Foam Wash", status: "In Progress" },
    { id: 102, name: "Sara K", service: "Interior", status: "Waiting" },
    { id: 103, name: "Imran Z", service: "Full Detail", status: "Completed" },
  ];

  const handleDisplay = async () => {
    const { error } = await supabase.from("tv_commands").insert([
      {
        screen: "inside",    // or "outside" or "both"
        type: "booking",     // this will trigger 'mode === booking'
        value: "show",       // dummy value so it doesn't break
      },
    ]);

    if (error) {
      console.error("❌ Failed to send booking panel command:", error.message);
      alert("❌ Failed to send command to screen");
    } else {
      alert("✅ Booking panel sent to inside TV");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mt-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">📋 Booking Panel</h2>
        <button
          onClick={handleDisplay}
          className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
        >
          Display on TV
        </button>
      </div>

      <img src="/aspire-logo.png" alt="Aspire Logo" className="w-32 mb-4" />

      <table className="w-full text-sm text-left border border-gray-200">
        <thead className="bg-sky-300 text-white">
          <tr>
            <th className="px-3 py-2">Booking ID</th>
            <th className="px-3 py-2">Customer</th>
            <th className="px-3 py-2">Service</th>
            <th className="px-3 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className="border-b hover:bg-sky-50">
              <td className="px-3 py-2">{b.id}</td>
              <td className="px-3 py-2">{b.name}</td>
              <td className="px-3 py-2">{b.service}</td>
              <td className="px-3 py-2 font-medium text-sky-700">{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingPanel;