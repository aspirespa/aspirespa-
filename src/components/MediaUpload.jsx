// src/components/MediaUpload.jsx
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { sendTVCommand } from "../utils/tvCommands";

export default function MediaUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [mediaList, setMediaList] = useState([]);

  const bucketName = "tv-media";

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const uploadFile = async () => {
    if (!file) return alert("Select a file first.");
    setUploading(true);

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file);

    if (error) {
      console.error("Upload error:", error);
      alert("Failed to upload");
    } else {
      alert("✅ Uploaded");
      setFile(null);
      fetchMedia(); // refresh
    }

    setUploading(false);
  };

  const fetchMedia = async () => {
    const { data, error } = await supabase.storage
      .from(bucketName)
      .list("", { limit: 100 });

    if (error) {
      console.error("Fetch error:", error);
    } else {
      setMediaList(data);
    }
  };

  const sendToTV = async (filename, screen = "both") => {
    const fullUrl = `${supabase.storage.from(bucketName).getPublicUrl(filename).data.publicUrl}`;
    await sendTVCommand({
      screen,
      type: "video",
      value: fullUrl,
      mode: "video"
    });
    alert(`🎬 Now playing on ${screen.toUpperCase()} TV`);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  return (
    <div className="p-4 bg-white shadow rounded-md mb-6">
      <h2 className="text-lg font-bold mb-2">🎥 Upload & Play Media</h2>

      <div className="flex items-center space-x-4 mb-4">
        <input type="file" onChange={handleFileChange} />
        <button
          onClick={uploadFile}
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {mediaList.map((item) => (
          <div key={item.name} className="bg-gray-100 p-2 rounded shadow">
            <p className="text-sm truncate">{item.name}</p>
            <video
              src={supabase.storage.from(bucketName).getPublicUrl(item.name).data.publicUrl}
              controls
              className="w-full mt-2"
            />
            <div className="flex space-x-2 mt-2">
              <button
                onClick={() => sendToTV(item.name, "inside")}
                className="bg-green-600 text-white px-2 py-1 text-xs rounded"
              >
                Play Inside
              </button>
              <button
                onClick={() => sendToTV(item.name, "outside")}
                className="bg-purple-600 text-white px-2 py-1 text-xs rounded"
              >
                Play Outside
              </button>
              <button
                onClick={() => sendToTV(item.name, "both")}
                className="bg-black text-white px-2 py-1 text-xs rounded"
              >
                Play Both
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}