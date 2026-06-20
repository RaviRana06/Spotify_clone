import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, Music, Disc } from "lucide-react";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3000/api/auth/profile",
          {
            withCredentials: true,
            headers: {
              Authorization: token
                ? `Bearer ${token}`
                : undefined,
            },
          }
        );

        setProfile(response.data.user);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Profile Header */}
      <div className="bg-zinc-900 rounded-2xl p-8 flex items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center">
          <User size={50} />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {profile?.username}
          </h1>

          <p className="text-zinc-400">
            {profile?.email}
          </p>

          <p className="mt-2 text-green-500 font-semibold">
            Role: {profile?.role}
          </p>
        </div>
      </div>

      {/* Artist Profile */}
      {profile?.role === "artist" && (
        <>
          <h2 className="text-2xl font-bold mt-10 mb-4">
            Artist Dashboard
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 p-6 rounded-xl">
              <Music
                className="text-green-500 mb-3"
                size={30}
              />

              <h3 className="text-3xl font-bold">
                {profile?.totalSongs || 0}
              </h3>

              <p className="text-zinc-400">
                Total Songs
              </p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <Disc
                className="text-purple-500 mb-3"
                size={30}
              />

              <h3 className="text-3xl font-bold">
                {profile?.totalAlbums || 0}
              </h3>

              <p className="text-zinc-400">
                Total Albums
              </p>
            </div>
          </div>
        </>
      )}

      {/* User Profile */}
      {profile?.role === "user" && (
        <>
          <h2 className="text-2xl font-bold mt-10 mb-4">
            Music Activity
          </h2>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <Music
              className="text-green-500 mb-3"
              size={30}
            />

            <h3 className="text-3xl font-bold">
              {profile?.likedSongs || 0}
            </h3>

            <p className="text-zinc-400">
              Liked Songs
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;