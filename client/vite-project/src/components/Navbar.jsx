import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-blue-500 text-white p-4 flex justify-between items-center px-8 shadow-md">

      <h1 
        className="font-bold text-xl cursor-pointer"
        
      >
        Portfolio App
      </h1>

      <div className="flex gap-6 items-center">

        {/* ----------- User Logged In ----------- */}
        {token ? (
          <>
            <button 
              onClick={() => navigate("/dashboard")}
              className="hover:underline"
            >
              View Portfolio
            </button>

            <button 
              onClick={() => navigate("/updatePortfolio")}
              className="hover:underline"
            >
              Update Portfolio
            </button>

            <button 
              onClick={handleLogout} 
              className="bg-red-600 px-3 py-1 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* ----------- Logged Out ----------- */}
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
