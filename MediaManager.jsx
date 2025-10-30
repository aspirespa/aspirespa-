// src/pages/sections/MediaManager.jsx

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { PlayIcon, Trash2 } from "lucide-react";

export default function MediaManager() {
  const [videoFile, setVideoFile] = useState(null);
  const [mediaList, setMediaList] = useState([]);

  const handleFileChange = (e) => {
    setVideoFile(e.target.files[0]);
  };

  const fetchMediaList = async () => {
    const { data, error } = await supabase.storage
      .from("videos")
      .list("", { limit: 100 });

    if (!error) setMediaList(data);
  };

  const handleUpload = async () => {
    if (!videoFile) return;

    const { data, error } = await supabase.storage
      .from("videos")
      .upload(`media-${Date.now()}`, videoFile);

    if (error) console.error(error);
    else {
      setVideoFile(null);
      fetchMediaList();
    }
  };

  const handlePlay = (filename) => {
    console.log("Send to TV:", filename);
    // sendTVCommand('play', filename); ← You can hook this later
  };

  const handleDelete = async (filename) => {
    const { error } = await supabase.storage
      .from("videos")
      .remove([filename]);

    if (!error) fetchMediaList();
  };

  useEffect(() => {
    fetchMediaList();
  }, []);

  return (
    <div className="p-6">
      <div className="bg-white rounded shadow p-4 mb-4 flex items-center justify-between">
        <input type="file" onChange={handleFileChange} />
        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-4 py-2 rounded ml-4"
        >
          Upload
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mediaList.map((file) => (
          <div
            key={file.name}
            className="bg-gray-100 p-4 rounded shadow flex flex-col items-center"
          >
            <video
              src={`https://YOUR_PROJECT.supabase.co/storage/v1/object/public/videos/${file.name}`}
              controls
              className="w-full h-40 mb-2"
            ></video>
            <div className="flex justify-between w-full">
              <button
                onClick={() => handlePlay(file.name)}
                className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded"
              >
                <PlayIcon size={16} /> Play
              </button>
              <button
                onClick={() => handleDelete(file.name)}
                className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
