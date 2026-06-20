import React, { useEffect, useState } from "react";
import { Music, Search, Headphones } from "lucide-react";
import axios from "axios";

const MusicDashboard = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // here are be the create State for the album :
  const [albums , setAlbums] = useState([]);
  // const [loading , setLoading] = useState(true);
  // const [error , serError] = useState(null);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        // If your API requires login token
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3000/api/music",
          {
            withCredentials: true,
            headers: {
              Authorization: token ? `Bearer ${token}` : undefined,
            },
          }
        );

        console.log("API Response:", response.data);

        // Adjust this based on your backend response
        setSongs(response.data.music || response.data || []);
      } catch (error) {
        console.error(
          "Error fetching songs:",
          error.response?.data || error.message
        );
        setError(error.response?.data?.message || error.message || "Failed to fetch songs.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

   // here are be the connect the api for show all data album : 
  useEffect(() =>{
     const fetchAlbums = async() =>{
       try{
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:3000/api/music/albums",
          {
            withCredentials : true ,
            headers : {
              Authorization : token ? `Bearer ${token}` : undefined,
            }
          }
        );

        console.log("API response : " , response.data);
        setAlbums(response.data.albums || response.data || []);
       }catch (error){
        console.log("Error fatching albums:" , error.response?.data || error.message);
       }finally{
           setLoading(false);
       }

     }
     fetchAlbums();
  }, []);


  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <Music className="text-green-500" size={32} />
          <h1 className="text-2xl font-bold">MusicHub</h1>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-zinc-400"
          />
          <input
            type="text"
            placeholder="Search music..."
            className="bg-zinc-900 pl-10 pr-4 py-2 rounded-lg outline-none border border-zinc-700 focus:border-green-500"
          />
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 py-10">
        <h1 className="text-5xl font-bold mb-3">
          Music Dashboard 🎵
        </h1>

        <p className="text-zinc-400 text-lg">
          Manage and explore your music collection.
        </p>
      </section>

      {/* Stats */}
      <section className="grid md:grid-cols-3 gap-6 px-8">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <Music className="text-green-500 mb-3" size={30} />
          <h2 className="text-3xl font-bold">{songs.length}</h2>
          <p className="text-zinc-400">Total Songs</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <Headphones className="text-blue-500 mb-3" size={30} />
          <h2 className="text-3xl font-bold">--</h2>
          <p className="text-zinc-400">Artists</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <Music className="text-purple-500 mb-3" size={30} />
          <h2 className="text-3xl font-bold">{albums.length}</h2>
          <p className="text-zinc-400">Albums</p>
        </div>
      </section>

      {/* Music List */}
      <section className="px-8 py-10">
        <h2 className="text-3xl font-bold mb-6">
          All Music
        </h2>

        {loading ? (
          <div className="text-center py-10">
            <p className="text-zinc-400 text-lg">
              Loading songs...
            </p>
          </div>
        ) : error ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-16 text-center">
            <p className="text-red-500 font-semibold mb-2">{error}</p>
            <p className="text-zinc-400">Please login or refresh the page.</p>
          </div>
        ) : songs.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-16 text-center">
            <Music
              size={80}
              className="mx-auto text-zinc-600 mb-4"
            />

            <h3 className="text-2xl font-semibold mb-2">
              No Music Found
            </h3>

            <p className="text-zinc-400">
              Your uploaded music will appear here.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {songs.map((song) => (
              <div
                key={song._id}
                className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 hover:border-green-500 transition"
              >
                <Music
                  className="text-green-500 mb-3"
                  size={40}
                />

                <h3 className="font-bold text-lg truncate">
                  {song.title}
                </h3>

                <p className="text-zinc-400 text-sm">
                  {song.artist?.username || "Unknown Artist"}
                </p>

                <audio controls className="w-full mt-4">
                  <source
                    src={song.url || song.audio}
                    type="audio/mpeg"
                  />
                  Your browser does not support audio.
                </audio>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Albums List */}
      <section className="px-8 py-10">
        <h2 className="text-3xl font-bold mb-6">
          All Albums
        </h2>

        {albums.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-16 text-center">
            <Music
              size={80}
              className="mx-auto text-zinc-600 mb-4"
            />

            <h3 className="text-2xl font-semibold mb-2">
              No Albums Found
            </h3>

            <p className="text-zinc-400">
              Created albums will appear here.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {albums.map((album) => (
              <div
                key={album._id}
                className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 hover:border-green-500 transition"
              >
                <Music
                  className="text-purple-500 mb-3"
                  size={40}
                />

                <h3 className="font-bold text-lg truncate">
                  {album.title}
                </h3>

                <p className="text-zinc-400 text-sm">
                  {album.artist?.username || "Unknown Artist"}
                </p>

                <p className="text-zinc-500 text-xs mt-2">
                  {album.music?.length || 0} songs
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MusicDashboard;