import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

function DisplayScreen({ screen = "inside" }) {
  const [mode, setMode] = useState("none");
  const [videoSrc, setVideoSrc] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [customMsg, setCustomMsg] = useState("");
  const [lastRefresh, setLastRefresh] = useState(null); // ✅ Track refresh updates

  // ✅ Fetch the latest command for this screen
  const fetchCommand = async () => {
    const { data, error } = await supabase
      .from("tv_commands")
      .select("*")
      .in("screen", [screen, "both"])
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("❌ Fetch Error:", error.message);
      return;
    }

    if (data?.length) handleCommand(data[0]);
  };

  useEffect(() => {
    // 🔔 Subscribe to tv_commands table
    const cmdSub = supabase
      .channel(`tv-command-${screen}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "tv_commands" },
        (payload) => {
          const cmd = payload.new;
          if (cmd.screen === screen || cmd.screen === "both") {
            console.log(`🎬 New tv_command for ${screen}:`, cmd);
            handleCommand(cmd);
          }
        }
      )
      .subscribe();

    // 🔄 Subscribe to refresh_trigger table updates
    const refreshSub = supabase
      .channel(`refresh-watch-${screen}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "refresh_trigger",
          filter: `screen=eq.${screen}`,
        },
        (payload) => {
          console.log(`🔁 Refresh trigger updated for ${screen}`, payload);
          const updated = payload.new?.last_updated;
          if (updated && updated !== lastRefresh) {
            setLastRefresh(updated);
            fetchCommand(); // ✅ Smooth React-based refresh
          }
        }
      )
      .subscribe();

    // Initial load
    fetchCommand();

    // Cleanup on unmount
    return () => {
      supabase.removeChannel(cmdSub);
      supabase.removeChannel(refreshSub);
    };
  }, [screen, lastRefresh]);

  // ⚙️ Process the received command
  const handleCommand = (cmd) => {
    if (!cmd) return;
    console.log(`⚙️ Processing Command for ${screen}:`, cmd);

    // Force small reset before changing mode
    setMode("none");

    setTimeout(() => {
      if (["video", "media", "loop"].includes(cmd.type)) {
        setMode("media");
        setVideoSrc(cmd.value);
      } else if (cmd.type === "status") {
        setMode("status");
        setStatusMsg(cmd.value);
      } else if (cmd.type === "booking") {
        setMode("booking");
      } else if (cmd.type === "manual") {
        setMode("manual");
        setCustomMsg(cmd.value);
      } else {
        setMode("none");
      }
    }, 150);
  };

  // 🎥 MEDIA MODE (handles video/image)
  if (mode === "media" && videoSrc) {
    const isVideo = videoSrc.endsWith(".mp4") || videoSrc.endsWith(".webm");
    return isVideo ? (
      <video
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="w-screen h-screen object-cover"
      />
    ) : (
      <img
        src={videoSrc}
        alt="Media Display"
        className="w-screen h-screen object-cover"
      />
    );
  }

  // 📋 BOOKING MODE
  if (mode === "booking") {
    const bookings = [
      { id: 1001, name: "Ali M", service: "Foam Wash", status: "In Progress" },
      { id: 1002, name: "Sara B", service: "Interior Clean", status: "Waiting" },
      { id: 1003, name: "Imran K", service: "Premium Polish", status: "Ready" },
      { id: 1004, name: "Zoya R", service: "Quick Wash", status: "Scheduled" },
      { id: 1005, name: "Ravi S", service: "Full Detail", status: "Completed" },
      { id: 1006, name: "Meena J", service: "Tyre Cleaning", status: "In Progress" },
      { id: 1007, name: "Faizal L", service: "Engine Bay", status: "Waiting" },
      { id: 1008, name: "Ayesha Z", service: "Interior Steam", status: "In Progress" },
      { id: 1009, name: "Omar H", service: "Paint Protection", status: "Completed" },
      { id: 1010, name: "Neha D", service: "Interior Vacuum", status: "Ready" },
    ];

    return (
      <div className="h-screen w-screen bg-gray-900 text-white p-6 overflow-auto">
        <img src="/aspire-logo.png" alt="Logo" className="w-32 mx-auto mb-4" />
        <h2 className="text-center text-3xl font-bold mb-6">📋 Live Bookings</h2>
        <table className="w-full text-sm text-left border border-gray-700">
          <thead className="bg-sky-600 text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-2">Booking ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Service</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr
                key={b.id}
                className={`border-b border-gray-700 ${
                  i % 2 === 0 ? "bg-gray-800" : ""
                }`}
              >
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
    );
  }

  // 🟩 STATUS MODE
  if (mode === "status" && statusMsg) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center text-white">
        <img
          src="/aspire-logo.png"
          alt="Logo"
          className="w-24 mb-6 animate-pulse"
        />
        <h1 className="text-5xl font-bold uppercase tracking-wide text-center">
          {statusMsg}
        </h1>
      </div>
    );
  }

  // 💬 MANUAL MESSAGE MODE
  if (mode === "manual" && customMsg) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center text-white p-8">
        <img src="/aspire-logo.png" alt="Logo" className="w-24 mb-6" />
        <h1 className="text-4xl font-semibold text-center whitespace-pre-wrap">
          {customMsg}
        </h1>
      </div>
    );
  }

  // ⏳ DEFAULT (waiting)
  return (
    <div className="h-screen w-screen bg-black text-white flex items-center justify-center">
      <p className="text-lg text-gray-400 animate-pulse">
        Waiting for admin input for {screen} TV...
      </p>
    </div>
  );
}

export default DisplayScreen;