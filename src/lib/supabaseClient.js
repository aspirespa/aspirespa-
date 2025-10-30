// src/lib/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://assjlfmejpuihlusrkxh.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzc2psZm1lanB1aWhsdXNya3hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4MTUwNjksImV4cCI6MjA3NzM5MTA2OX0.Ki1yH5MN_JdsFmC2jW8Bii_fqCW6-S59H6xGBjiP-VY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);