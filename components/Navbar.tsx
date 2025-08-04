"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useThemeStore } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Moon,
  Sun,
  User,
  LogOut,
  PenTool,
  Home,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useThemeStore();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="glass-effect border-b border-white/20 dark:border-gray-700/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">
              BlogPlatform
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-200 button-bounce"
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-800/80 px-3 py-2 rounded-xl transition-all duration-200 button-bounce"
                >
                  <Home className="h-4 w-4" />
                  <span className="font-medium">Dashboard</span>
                </Link>
                <Link
                  href="/create"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 button-bounce font-medium flex items-center space-x-2"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Create Post</span>
                </Link>
                <div className="flex items-center space-x-3 bg-white/50 dark:bg-gray-800/50 px-3 py-2 rounded-xl">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 bg-white/50 dark:bg-gray-800/50 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-2 rounded-xl transition-all duration-200 button-bounce"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-800/80 px-4 py-2 rounded-xl transition-all duration-200 button-bounce font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 button-bounce font-medium flex items-center space-x-2"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Join Now</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 dark:text-gray-300 focus:outline-none"
            >
              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-3 mt-4 pb-4 border-t border-white/10 dark:border-gray-800/50">
            <div className="flex items-center justify-between">
              <button
                onClick={toggleTheme}
                className="p-2 ml-1 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-200"
              >
                {isDark ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
              {isAuthenticated && (
                <div className="flex items-center space-x-2 mr-3">
                  <User className="h-4 w-4 text-gray-600 dark:text-white" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {user?.name}
                  </span>
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="nav-mobile-link">
                  <Home className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link href="/create" className="nav-mobile-link">
                  <Sparkles className="h-4 w-4" />
                  Create Post
                </Link>
                <button
                  onClick={handleLogout}
                  className="nav-mobile-link text-red-500"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="nav-mobile-link">
                  Login
                </Link>
                <Link href="/register" className="nav-mobile-link">
                  <Sparkles className="h-4 w-4" />
                  Join Now
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      {/* Tailwind component override for mobile links */}
      <style jsx>{`
        .nav-mobile-link {
          @apply flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200;
        }
      `}</style>
    </nav>
  );
}
