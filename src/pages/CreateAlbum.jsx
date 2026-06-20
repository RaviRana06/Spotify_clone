import React, { useState } from "react";
import { Disc, Music2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateAlbum = () => {
  const [title, setTitle] = useState("");
  const [album, setAlbum] = useState("");

  const navigate = useNavigate();

  const handleClickAlbum = async (e) => {
    e.preventDefault();

    if (!title || !album) {
      alert("Please enter title and album");
      return;
    }

    const musicIds = album
      .split("\n")
      .map((id) => id.trim())
      .filter(Boolean);

    // here are be the connect the api for fetching the data form backend ;
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:3000/api/music/album",
        { title, musicIds },
        {
          withCredentials: true,
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        },
      );
      alert(response.data.message);

      setTitle("");
      setAlbum("");
      navigate("/musicDashboard");
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "somethings went to wrong while uploading album",
      );
    }
  };

  // here are be the connect the backend api for the  using api
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-green-950 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-green-500/20 p-4 rounded-2xl">
            <Disc size={32} className="text-green-500" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white">Create Album</h1>
            <p className="text-zinc-400 text-sm">
              Organize your songs into an album
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleClickAlbum}>
          {/* Album Title */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Album Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter album title..."
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white outline-none"
            />
          </div>

          {/* Music IDs */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Music IDs
            </label>

            <textarea
              rows="6"
              value={album || ""}
              onChange={(e) => setAlbum(e.target.value)}
              placeholder="Enter Music IDs..."
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />
          </div>

          {/* Info Box */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 flex gap-3">
            <Music2 className="text-green-500 mt-1" size={20} />

            <div>
              <p className="text-white text-sm font-medium">Music Selection</p>

              <p className="text-zinc-400 text-sm">
                Enter one Music ID per line. These songs will be included in the
                album.
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-300 hover:scale-[1.02]"
          >
            Create Album
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAlbum;
