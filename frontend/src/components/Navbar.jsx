import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bookmark,
  PlusCircle,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/images/CareerCanvas.png";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-16 flex flex-wrap justify-between items-center gap-x-4 gap-y-2 py-2">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-xl font-black text-blue-950 flex items-center gap-2"
            >
              <img
                src={logo}
                alt="CareerCanvas Logo"
                className="h-9 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="order-3 flex w-full items-center gap-5 border-t border-gray-100 pt-2 text-sm font-medium text-gray-600 lg:order-2 lg:w-auto lg:border-0 lg:pt-0">
            <Link to="/" className="hover:text-blue-800 transition">
              Home
            </Link>
            <Link to="/jobs" className="hover:text-blue-800 transition">
              Browse Jobs
            </Link>

            <div className="hidden md:flex items-center gap-5">
              {user?.role === "candidate" && (
                <Link
                  to="/bookmarks"
                  className="hover:text-blue-800 flex items-center gap-1.5 transition"
                >
                  <Bookmark className="w-4 h-4 text-blue-700" />
                  Saved Jobs
                </Link>
              )}

              {user?.role === "employer" && (
                <Link
                  to="/my-jobs"
                  className="hover:text-blue-800 flex items-center gap-1.5 transition"
                >
                  <LayoutDashboard className="w-4 h-4 text-blue-700" />
                  My Posted Jobs
                </Link>
              )}
            </div>
          </div>

          <div className="order-2 flex items-center gap-2 sm:gap-4 lg:order-3">
            {user ? (
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">
                  Hi,{" "}
                  <span className="font-semibold text-blue-950">
                    {user.name}
                  </span>
                  <span className="ml-1.5 text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200 capitalize">
                    {user.role}
                  </span>
                </span>

                {user.role === "employer" && (
                  <Link
                    to="/post-job"
                    className="inline-flex items-center gap-1.5 bg-blue-800 hover:bg-blue-900 text-white px-2.5 sm:px-3.5 py-1.5 rounded-lg text-sm font-medium transition shadow-sm whitespace-nowrap"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">+ Post Job</span>
                    <span className="sm:hidden">Post</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-1 hover:underline transition whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 hover:text-blue-800 px-2 sm:px-3 py-1.5 whitespace-nowrap"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-800 hover:bg-blue-900 text-white px-3 sm:px-4 py-1.5 rounded-lg text-sm font-medium transition whitespace-nowrap"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
