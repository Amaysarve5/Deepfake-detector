import React, { useEffect, useState } from "react";
import { Video, LogOut, User, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../../utils";
import { ToastContainer } from "react-toastify";

const Header = () => {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User Logged out");
    setTimeout(() => navigate("/login"), 1000);
  };

  const firstName = loggedInUser?.trim().split(/\s+/)[0];

  return (
    <header className="relative z-50">
      {/* Glass Background */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white/10 backdrop-blur-3xl border-b border-white/20 shadow-[0_0_40px_rgba(99,102,241,0.25)]">

        {/* Left: Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-[0_0_20px_rgba(139,92,246,0.9)]">
            <Video className="w-5 h-5 text-white" />
          </div>

          <div className="hidden sm:block">
            <h1 className="text-lg font-bold tracking-wide bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              Deepfake Detection AI
            </h1>
            <p className="text-xs text-gray-400 tracking-widest">
              REAL-TIME VIDEO FORENSICS
            </p>
          </div>
        </div>

        {/* Right: Desktop User Section */}
        <div className="hidden sm:flex items-center gap-5 relative">
          {loggedInUser && (
            <>
              {/* Profile */}
              <div
                onMouseEnter={() => setShowProfile(true)}
                onMouseLeave={() => setShowProfile(false)}
              >
                <div
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center gap-2 cursor-pointer px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 transition border border-white/20"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-[0_0_15px_rgba(139,92,246,0.8)]">
                    {firstName?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-200">{firstName}</span>
                </div>

                {/* Dropdown */}
                {showProfile && (
                  <div className="absolute right-0 top-14 w-60 bg-black/60 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.5)] p-4">
                    <div className="flex items-center gap-2 mb-3 text-indigo-400">
                      <User className="w-4 h-4" />
                      <span className="text-sm tracking-wide">ACTIVE USER</span>
                    </div>
                    <p className="text-xs text-gray-400">Signed in as</p>
                    <p className="text-sm font-semibold text-white break-all">
                      {loggedInUser}
                    </p>
                  </div>
                )}
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 text-white text-sm shadow-[0_0_20px_rgba(239,68,68,0.8)] hover:scale-105 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden flex items-center">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && loggedInUser && (
        <div className="sm:hidden bg-black/70 backdrop-blur-2xl border-t border-white/20 p-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-[0_0_15px_rgba(139,92,246,0.8)]">
              {firstName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{firstName}</p>
              <p className="text-xs text-gray-400 break-all">{loggedInUser}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 text-white text-sm shadow-[0_0_20px_rgba(239,68,68,0.8)] hover:scale-105 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}

      <ToastContainer />
    </header>
  );
};

export default Header;
