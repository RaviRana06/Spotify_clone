import React, { useState } from "react";
import { Music, Upload } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateMusic = () => {
  const [title, setTitle] = useState("");
  const [music, setMusic] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !music) {
      alert("Please enter a title and select a music file.");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("music", music);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:3000/api/music/upload",
        formData,
        {
          withCredentials: true,
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        }
      );

      alert(response.data.message);

      setTitle("");
      setMusic(null);

      navigate("/musicDashboard");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Something went wrong while uploading music."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-green-950 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-8">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-500 p-4 rounded-full mb-4">
            <Music size={35} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Upload New Music
          </h1>

          <p className="text-zinc-400 mt-2 text-center">
            Add your favorite tracks to your music library
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Music Title */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Music Title
            </label>

            <input
              type="text"
              placeholder="Enter song title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-zinc-800/70 border border-zinc-700 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Upload Audio File
            </label>

            <label className="cursor-pointer block">
              <div className="border-2 border-dashed border-zinc-700 hover:border-green-500 transition-all rounded-2xl p-8 flex flex-col items-center justify-center">
                <Upload
                  size={40}
                  className="text-green-500 mb-3"
                />

                <p className="text-white font-medium">
                  Click to Upload
                </p>

                <p className="text-zinc-400 text-sm mt-1">
                  MP3, WAV, AAC files
                </p>

                {music && (
                  <div className="mt-4 bg-green-500/20 text-green-400 px-4 py-2 rounded-lg text-sm">
                    {music.name}
                  </div>
                )}
              </div>

              <input
                type="file"
                accept="audio/*"
                hidden
                onChange={(e) => setMusic(e.target.files[0])}
              />
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 transition-all py-3 rounded-xl text-white font-semibold text-lg shadow-lg"
          >
            Create Music
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateMusic;