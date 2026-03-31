import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();           // ✅ clear token & user
    navigate("/login"); // ✅ redirect
  };

  return (
    <div className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md">

      {/* Left */}
      <div className="flex gap-6 items-center">
        <Link to="/" className="font-semibold hover:text-blue-400">
          💬 Chat
        </Link>

        <Link to="/payments" className="hover:text-blue-400">
          💰 Payments
        </Link>
            {/* 🔥 NEW LINK */}
        <Link to="/payments-save" className="hover:text-blue-400">
          💾 Save Payment
        </Link>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-300">
          {user?.name || "User"}
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-lg text-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
}