// src/utils/tvCommands.js
import { supabase } from "../lib/supabaseClient"; // ✅ fixed import path

export async function sendTVCommand({ screen = "both", type, value = "", mode = "" }) {
  // 1. Send main TV command
  const { data, error } = await supabase
    .from("tv_commands")
    .insert([{ screen, type, value, mode }]);

  if (error) {
    console.error("❌ Error sending TV command:", error);
    alert("❌ Failed to send command to TV");
    return false;
  }

  // 2. Trigger refresh for the screen(s)
  const targets = screen === "both" ? ["inside", "outside"] : [screen];
  for (const scr of targets) {
    const { error: refreshError } = await supabase
      .from("refresh_trigger")
      .update({ last_updated: new Date().toISOString() })
      .eq("screen", scr);

    if (refreshError) {
      console.error(`❌ Error triggering refresh for ${scr}:`, refreshError);
    } else {
      console.log(`🔄 Refresh triggered for ${scr} screen`);
    }
  }

  console.log("✅ TV command sent:", data);
  return true;
}