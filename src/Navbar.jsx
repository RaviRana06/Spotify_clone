import React from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  console.log("setUser :", setUser);

  // here are be the right the function of the handleLogout:
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/auth/logout",
        {},
        {
          withCredentials: true,
        },
      );
      alert("Logout successfull");
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-zinc-900 text-white shadow-lg">
      <div className="flex items-center gap-6">
        <Link
          to="/musicDashboard"
          className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 transition"
        >
          Dashboard
        </Link>
        <Link
          to="/profile"
          className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 transition flex justify-end"
        >
          Profile
        </Link>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
