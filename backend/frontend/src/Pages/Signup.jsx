import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { handleError, handleSuccess } from "../../utils";
import { User, Mail, Lock, Video, Eye, EyeOff } from "lucide-react";

const Signup = () => {
  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false); // <-- new state
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInfo({ ...signupInfo, [name]: value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const { name, email, password } = signupInfo;
    if (!name || !email || !password) {
      return handleError("Name, email and password are required");
    }

    try {
      const url = "http://localhost:8080/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupInfo),
      });

      const result = await response.json();
      const { success, message, error } = result;

      if (success) {
        handleSuccess(message);
        setTimeout(() => navigate("/login"), 1000);
      } else if (error?.details?.length) {
        handleError(error.details[0].message);
      } else {
        handleError(message || "Signup failed");
      }
    } catch (error) {
      handleError(error.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 animate-pulse" />
        <div className="absolute inset-0 backdrop-blur-3xl" />
      </div>

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-white/10 backdrop-blur-3xl border border-white/20 shadow-[0_0_50px_rgba(139,92,246,0.5)]">

        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-[0_0_25px_rgba(139,92,246,0.9)]">
            <Video className="w-7 h-7 text-white" />
          </div>
          <h1 className="mt-4 text-3xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-xs text-gray-400 tracking-widest mt-1">
            AI DETECTION PLATFORM
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">Full Name</label>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus-within:ring-2 focus-within:ring-indigo-500">
              <User className="w-4 h-4 text-indigo-400" />
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="John Doe"
                value={signupInfo.name}
                onChange={handleChange}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">Email Address</label>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus-within:ring-2 focus-within:ring-indigo-500">
              <Mail className="w-4 h-4 text-indigo-400" />
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={signupInfo.email}
                onChange={handleChange}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">Password</label>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus-within:ring-2 focus-within:ring-indigo-500 relative">
              <Lock className="w-4 h-4 text-indigo-400" />
              <input
                type={showPassword ? "text" : "password"} // toggle type
                name="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={signupInfo.password}
                onChange={handleChange}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-indigo-400" />
                ) : (
                  <Eye className="w-5 h-5 text-indigo-400" />
                )}
              </button>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-2xl font-semibold text-white bg-gradient-to-br from-indigo-600 to-purple-600 shadow-[0_0_30px_rgba(139,92,246,0.8)] hover:scale-105 transition"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Login
          </Link>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Signup;
