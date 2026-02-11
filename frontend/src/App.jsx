import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import DeepfakeChatUI from "./DeepfakeChatUI";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import RefreshHandler from "./Components/RefreshHandler.jsx";
import NeuralBackground from "./Components/NeuralBackground"; // 👈 ADD THIS

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />;
  };

  return (
    <>
      {/* 🧠 Neural Network Animated Background */}
      <NeuralBackground />

      {/* Auth refresh */}
      <RefreshHandler setIsAuthenticated={setIsAuthenticated} />

      {/* App Routes */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/home"
          element={<PrivateRoute element={<DeepfakeChatUI />} />}
        />
      </Routes>
    </>
  );
}

export default App;
