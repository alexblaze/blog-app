"use client"

import Navbar from "@/components/Navbar"
import { usePosts } from "@/hooks/usePosts"
import { useState } from "react"
import { Search, Calendar, User, Tag, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const { posts, loading, searchPosts } = usePosts()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const filteredPosts = searchQuery
    ? searchPosts(searchQuery)
    : selectedCategory
      ? posts.filter((post) => post.category === selectedCategory)
      : posts

  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))]

  return (
    <div className="min-h-screen bg-animated">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <span className="text-purple-700 dark:text-purple-300 font-medium">Welcome to BlogPlatform</span>
          </div>
          <h1 className="text-6xl font-bold gradient-text mb-6 floating-animation">Share Your Story</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Discover amazing stories, insights, and ideas from our vibrant community of writers. Join thousands of
            creators sharing their passion with the world! ✨
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{posts.length}+ Stories</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full">
              <User className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Community</span>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="glass-effect rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search amazing stories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-white placeholder-gray-500 transition-all duration-200"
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
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="glass-effect rounded-2xl shadow-lg card-hover p-6 slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{post.author}</span>
                  </div>
                  {post.category && (
                    <div className="flex items-center space-x-1 text-sm bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 px-3 py-1 rounded-full">
                      <Tag className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                      <span className="text-blue-700 dark:text-blue-300 font-medium">{post.category}</span>
                    </div>
                  )}
                </div>

                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed">{post.body}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Recently"}</span>
                  </div>
                  <Link
                    href={`/post/${post.id}`}
                    className="inline-flex items-center space-x-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 button-bounce text-sm font-medium"
                  >
                    <span>Read more</span>
                    <Sparkles className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredPosts.length === 0 && !loading && (
          <div className="text-center py-16 slide-up">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-12 w-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No stories found</h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-8">
              {searchQuery
                ? "Try a different search term or explore all categories!"
                : "Be the first to share your amazing story!"}
            </p>
            {!searchQuery && (
              <Link
                href="/register"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 button-bounce font-medium"
              >
                <Sparkles className="h-5 w-5" />
                <span>Start Writing</span>
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
