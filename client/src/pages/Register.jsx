import { useState } from "react";
import API from "../api/axios";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      await API.post("/auth/register", data);
      alert("✅ Registered successfully");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.msg || "❌ Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
      
      {/* Card */}
      <div className="bg-white w-[360px] p-8 rounded-2xl shadow-2xl">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-700 mb-6">
          Create Account
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />
        </div>

        {/* Button */}
        <button
          onClick={submit}
          disabled={loading}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg transition duration-300"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span
            onClick={() => (window.location.href = "/login")}
            className="text-purple-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}