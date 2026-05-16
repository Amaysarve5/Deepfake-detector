import React, { useState, useRef } from "react";
import { Upload, Send } from "lucide-react";
import Header from "./Components/Header.jsx";
import NeuralNetworkBG from "./Components/NeuralBackground.jsx";

export default function DeepfakeChatUI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { type: "user", content: input }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/deepfake/detect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input })
      });

      const data = await response.json();

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            type: "result",
            prediction: data.prediction === "FAKE" ? "Deepfake Detected" : "Video is Authentic",
            confidence: data.confidence,
            frames: [],
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            type: "error",
            content: data.message || "Error detecting deepfake",
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          content: "Network error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    setMessages((prev) => [
      ...prev,
      { type: "user", content: `🎥 Uploaded video: ${file.name}` },
    ]);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('video', file);

      const response = await fetch('http://localhost:8080/api/deepfake/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            type: "result",
            prediction: data.prediction === "FAKE" ? "Deepfake Detected" : "Video is Authentic",
            confidence: data.confidence,
            frames: [],
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            type: "error",
            content: data.message || "Error detecting deepfake",
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          content: "Network error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white relative overflow-hidden">
      {/* Neural Network Background */}
      <div className="fixed inset-0 -z-20">
        <NeuralNetworkBG />
      </div>

      {/* Overlay gradient + blur for readability */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 animate-pulse" />
        <div className="absolute inset-0 backdrop-blur-3xl" />
      </div>

      <Header />

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-10">
        {messages.length === 0 && (
          <div className="max-w-3xl mx-auto text-center p-14 rounded-3xl bg-white/10 backdrop-blur-3xl border border-white/20 shadow-[0_0_40px_rgba(99,102,241,0.3)]">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              AI Deepfake Detection
            </h1>
            <p className="text-gray-300 text-lg">
              Upload a video or paste a URL to analyze authenticity using AI
              forensics.
            </p>
          </div>
        )}

        {messages.map((msg, i) => {
          if (msg.type === "user") {
            return (
              <div
                key={i}
                className="max-w-xl mx-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-center shadow-[0_0_20px_rgba(99,102,241,0.6)]"
              >
                {msg.content}
              </div>
            );
          }

          if (msg.type === "result") {
            return (
              <div key={i} className="relative max-w-3xl mx-auto">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 shadow-[0_0_40px_rgba(168,85,247,0.4)]" />

                <div className="relative p-8 rounded-3xl">
                  <div className="flex justify-center items-center gap-3 mb-6">
                    <span className="tracking-widest text-sm text-indigo-300">
                      AI VIDEO FORENSICS
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-center mb-6">
                    🔍 Deepfake Analysis Result
                  </h2>

                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-400">Prediction</p>
                    <p className="text-3xl font-semibold text-red-500">
                      {msg.prediction}
                    </p>
                  </div>

                  {/* Confidence Bar */}
                  <div className="mb-8">
                    <p className="text-sm text-gray-400 text-center mb-2">
                      Confidence Score
                    </p>
                    <div className="w-full h-4 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-[0_0_15px_rgba(168,85,247,0.9)] transition-all duration-700"
                        style={{ width: `${msg.confidence}%` }}
                      />
                    </div>
                    <p className="text-center mt-2 font-medium text-gray-200">
                      {msg.confidence}%
                    </p>
                  </div>

                  {/* Frames */}
                  {msg.frames && msg.frames.length > 0 && (
                    <>
                      <p className="text-sm text-gray-400 text-center mb-4">
                        Manipulated Frames Detected
                      </p>
                      <div className="flex flex-wrap justify-center gap-3">
                        {msg.frames.map((item, idx) => (
                          <div
                            key={idx}
                            className="px-4 py-2 rounded-xl bg-black/40 border border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.4)] text-center"
                          >
                            <p className="text-sm font-semibold">
                              Frame {item.frame}
                            </p>
                            <p className="text-xs text-gray-400">
                              ⏱ {item.time}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          }

          if (msg.type === "error") {
            return (
              <div key={i} className="max-w-xl mx-auto px-6 py-3 rounded-2xl bg-red-600/20 border border-red-500/50 text-center">
                ❌ {msg.content}
              </div>
            );
          }

          return null;
        })}

        {loading && (
          <div className="text-center text-indigo-400 animate-pulse text-lg">
            🤖 AI analyzing video frames...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto relative bg-white/10 backdrop-blur-3xl border border-white/20 rounded-3xl px-6 py-4 shadow-[0_0_60px_rgba(139,92,246,0.35)]">
          <div className="relative flex items-center gap-4">
            <button
              onClick={() => fileInputRef.current.click()}
              className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition shadow"
            >
              <Upload className="text-indigo-400" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={(e) => handleFileUpload(e.target.files[0])}
            />

            <input
              type="text"
              placeholder="Paste video URL or describe the video..."
              className="flex-1 px-4 py-3 rounded-2xl bg-black/40 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-indigo-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />

            <button
              onClick={handleSend}
              className="p-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 hover:scale-105 transition shadow-[0_0_25px_rgba(139,92,246,0.9)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
