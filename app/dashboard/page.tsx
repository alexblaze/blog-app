"use client"

import ProtectedRoute from "@/components/ProtectedRoute"
import Navbar from "@/components/Navbar"
import { usePosts } from "@/hooks/usePosts"
import { useAuth } from "@/hooks/useAuth"
import { useState } from "react"
import Link from "next/link"
import { Edit, Trash2, Plus, Search, Calendar, Tag, TrendingUp, BookOpen, Sparkles, Heart } from "lucide-react"

export default function Dashboard() {
  const { posts, loading, error, deletePost, searchPosts } = usePosts()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const userPosts = posts.filter((post) => post.userId === user?.id)
  const filteredPosts = searchQuery
    ? searchPosts(searchQuery).filter((post) => post.userId === user?.id)
    : selectedCategory
      ? userPosts.filter((post) => post.category === selectedCategory)
      : userPosts

  const categories = [...new Set(userPosts.map((post) => post.category).filter(Boolean))]

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await deletePost(id)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-animated">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Header */}
          <div className="flex justify-between items-center mb-12 slide-up">
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, {user?.name}! ✨</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">Ready to create something amazing today?</p>
            </div>
            <Link
              href="/create"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 button-bounce flex items-center space-x-2 shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">New Post</span>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass-effect rounded-2xl p-6 shadow-lg card-hover slide-up">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Posts</h3>
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {userPosts.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div
              className="glass-effect rounded-2xl p-6 shadow-lg card-hover slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Categories</h3>
                  <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {categories.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <Tag className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div
              className="glass-effect rounded-2xl p-6 shadow-lg card-hover slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Recent Posts</h3>
                  <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {
                      userPosts.filter((post) => {
                        const postDate = new Date(post.createdAt || "")
                        const weekAgo = new Date()
                        weekAgo.setDate(weekAgo.getDate() - 7)
                        return postDate > weekAgo
                      }).length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="glass-effect rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search your amazing posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-white transition-all duration-200"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-white transition-all duration-200"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="relative">
                <div className="animate-spin rounded-full h-32 w-32 border-4 border-purple-200 dark:border-purple-800"></div>
                <div className="animate-spin rounded-full h-32 w-32 border-4 border-purple-600 border-t-transparent absolute top-0 left-0"></div>
                <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-purple-600" />
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 dark:text-red-400 text-lg">{error}</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-16 slide-up">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6 floating-animation">
                {userPosts.length === 0 ? (
                  <Heart className="h-12 w-12 text-white" />
                ) : (
                  <Search className="h-12 w-12 text-white" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {userPosts.length === 0 ? "Your creative journey starts here!" : "No posts match your search"}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8">
                {userPosts.length === 0
                  ? "Ready to share your first amazing story with the world?"
                  : "Try a different search term or explore all your posts!"}
              </p>
              {userPosts.length === 0 && (
                <Link
                  href="/create"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 button-bounce font-medium"
                >
                  <Sparkles className="h-5 w-5" />
                  <span>Create Your First Post</span>
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id}
                  className="glass-effect rounded-2xl shadow-lg card-hover p-6 slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Recently"}</span>
                    </div>
                    {post.category && (
                      <div className="flex items-center space-x-1 text-sm bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 px-3 py-1 rounded-full">
                        <Tag className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                        <span className="text-blue-700 dark:text-blue-300 font-medium">{post.category}</span>
                      </div>
                    )}
                  </div>

                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed">{post.body}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3">
                      <Link
                        href={`/edit/${post.id}`}
                        className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-lg transition-all duration-200 button-bounce text-sm font-medium"
                      >
                        <Edit className="h-3 w-3" />
                        <span>Edit</span>
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="flex items-center space-x-1 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-lg transition-all duration-200 button-bounce text-sm font-medium"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                    <Link
                      href={`/post/${post.id}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors"
                    >
                      View →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
