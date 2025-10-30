import { useState } from "react";

function VideoOutputPanel() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const newVideo = { name: file.name, url };
    setVideos((prev) => [...prev, newVideo]);
  };

  const handleStart = () => {
    if (!selectedVideo) return;
    localStorage.setItem("tvMode", "video");
    localStorage.setItem("videoSrc", selectedVideo.url);
    setIsPlaying(true);
  };

  const handleStop = () => {
    localStorage.removeItem("tvMode");
    localStorage.removeItem("videoSrc");
    setIsPlaying(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">🎥 Video Output Control</h2>

      <input
        type="file"
        accept="video/mp4"
        onChange={handleUpload}
        className="mb-4"
      />

      {videos.length > 0 && (
        <div className="space-y-2">
          {videos.map((video, idx) => (
            <label
              key={idx}
              className={`block p-2 rounded cursor-pointer ${
                selectedVideo?.url === video.url
                  ? "bg-sky-200"
                  : "hover:bg-gray-100"
              }`}
            >
              <input
                type="radio"
                name="video"
                value={video.url}
                className="mr-2"
                onChange={() => setSelectedVideo(video)}
              />
              {video.name}
            </label>
          ))}

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleStart}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              disabled={!selectedVideo}
            >
              Start Loop
            </button>
            <button
              onClick={handleStop}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              disabled={!isPlaying}
            >
              Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoOutputPanel;
