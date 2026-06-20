import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleCreateMusic = () => {
    navigate("/create-music");
  };

  const handleClick = () => {
    navigate("/musicDashboard");
  };

  // here are be the connect the create album page : 
  const handleCreateAlbum = () =>{
    navigate("/createAlbum")
  }

  const songs = [
    {
      id: 1,
      title: "Shape of You",
      artist: "Ed Sheeran",
      image: "https://picsum.photos/300?random=1",
    },
    {
      id: 2,
      title: "Blinding Lights",
      artist: "The Weeknd",
      image: "https://picsum.photos/300?random=2",
    },
    {
      id: 3,
      title: "Perfect",
      artist: "Ed Sheeran",
      image: "https://picsum.photos/300?random=3",
    },
    {
      id: 4,
      title: "Starboy",
      artist: "The Weeknd",
      image: "https://picsum.photos/300?random=4",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-green-700 to-black py-20 px-10">
        <h1 className="text-5xl font-bold mb-4">Welcome to Spotify</h1>
        <p className="text-gray-300 text-lg">
          Listen to millions of songs and podcasts for free.
        </p>

        <button
          className="mt-6 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold mx-2"
          onClick={handleClick}
        >
          Start Listening
        </button>
        <button
          className="mt-6 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold mx-2"
          onClick={handleCreateMusic}
        >
          Create Music
        </button>
        <button className="mt-6 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold mx-2"
         onClick={handleCreateAlbum}
        >
          Create Album
        </button>
      </section>

      {/* Trending Songs */}
      <section className="px-10 py-10">
        <h2 className="text-3xl font-bold mb-6">Trending Songs</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {songs.map((song) => (
            <div
              key={song.id}
              className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition cursor-pointer"
            >
              <img
                src={song.image}
                alt={song.title}
                className="w-full rounded-md"
              />

              <h3 className="mt-4 text-lg font-semibold">{song.title}</h3>

              <p className="text-gray-400">{song.artist}</p>

              <button
                className="mt-4 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-full"
                onClick={handleClick}
              >
                Play
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
