// src/pages/sections/MediaManager.jsx
import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function MediaManager() {
  const [mediaList, setMediaList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedMedia, setSelectedMedia] = useState([]);
  const [tagInputs, setTagInputs] = useState({});
  const [screenTarget, setScreenTarget] = useState("both");

  const fetchMedia = async () => {
    const { data, error } = await supabase
      .from("media")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setMediaList(data);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileName = `${Date.now()}-${file.name}`;
    setUploading(true);
    setUploadProgress(0);

    const uploadTask = supabase.storage
      .from("tv-media")
      .upload(fileName, file);

    const { error: uploadError } = await uploadTask;
    if (uploadError) return alert("Upload error: " + uploadError.message);

    const { data: publicUrlData } = supabase.storage
      .from("tv-media")
      .getPublicUrl(fileName);

    const { error: dbError } = await supabase.from("media").insert({
      filename: file.name,
      url: publicUrlData.publicUrl,
      tag: "",
      saved: false,
    });

    if (dbError) alert("Database insert failed: " + dbError.message);

    setUploading(false);
    fetchMedia();
  };

  const handleDelete = async (id, url) => {
    const filePath = url.split("/tv-media/")[1];
    await supabase.storage.from("tv-media").remove([filePath]);
    await supabase.from("media").delete().eq("id", id);
    fetchMedia();
  };

  const toggleSave = async (file) => {
    await supabase
      .from("media")
      .update({ saved: !file.saved })
      .eq("id", file.id);
    fetchMedia();
  };

  const updateTag = async (file, newTag) => {
    await supabase
      .from("media")
      .update({ tag: newTag })
      .eq("id", file.id);
    fetchMedia();
  };

  const toggleSelect = (id) => {
    setSelectedMedia((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const sendToTV = async () => {
    const files = mediaList.filter((f) => selectedMedia.includes(f.id));
    if (!files.length) return alert("Please select media to play.");

    for (const file of files) {
      const { error } = await supabase.from("tv_commands").insert({
        type: "media",
        value: file.url,
        screen: screenTarget,
      });
      if (error) console.error("TV Command Error:", error);
    }

    alert(`✅ Sent ${files.length} file(s) to ${screenTarget} screen(s).`);
    setSelectedMedia([]);
  };

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">🎥 Media Manager</h2>

      <div className="mb-6 flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="file"
          onChange={handleUpload}
          disabled={uploading}
          className="file:px-4 file:py-2 file:bg-blue-600 file:text-white file:rounded-lg"
        />
        {uploading && (
          <span className="text-sm text-gray-400">
            Uploading... {uploadProgress}%
          </span>
        )}

        {/* Screen Target Dropdown */}
        <select
          value={screenTarget}
          onChange={(e) => setScreenTarget(e.target.value)}
          className="bg-gray-700 text-white px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
        >
          <option value="both">🖥 Both Screens</option>
          <option value="inside">🏠 Inside Screen</option>
          <option value="outside">🚗 Outside Screen</option>
        </select>

        <button
          onClick={sendToTV}
          className="bg-green-600 text-white text-sm px-4 py-2 rounded"
        >
          ▶️ Display Selected
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaList.map((file) => (
          <div
            key={file.id}
            className={`bg-white border rounded-lg overflow-hidden ${
              selectedMedia.includes(file.id) ? "ring-2 ring-sky-500" : ""
            }`}
          >
            <img
              src={file.url}
              alt={file.filename}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <label className="block mb-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedMedia.includes(file.id)}
                  onChange={() => toggleSelect(file.id)}
                  className="mr-2"
                />
                Select
              </label>
              <p className="font-semibold text-sm truncate">
                {file.filename}
              </p>
              <input
                type="text"
                placeholder="Add tag"
                value={tagInputs[file.id] ?? file.tag ?? ""}
                onChange={(e) =>
                  setTagInputs({ ...tagInputs, [file.id]: e.target.value })
                }
                className="w-full text-sm border rounded px-2 py-1 mt-2"
              />
              <button
                onClick={() => updateTag(file, tagInputs[file.id] || "")}
                className="w-full mt-1 text-xs bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
              >
                Save Tag
              </button>

              <button
                onClick={() => toggleSave(file)}
                className={`mt-2 w-full text-xs px-3 py-1 rounded ${
                  file.saved ? "bg-blue-700 text-white" : "bg-gray-300 text-black"
                }`}
              >
                {file.saved ? "✅ Saved to Playlist" : "💾 Save to Playlist"}
              </button>

              <button
                onClick={() => handleDelete(file.id, file.url)}
                className="mt-2 w-full bg-red-600 text-white text-xs px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}