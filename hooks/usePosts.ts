"use client"

import { usePostsStore } from "@/lib/store"
import { useEffect } from "react"

export const usePosts = () => {
  const { posts, loading, error, fetchPosts, createPost, updatePost, deletePost, searchPosts } = usePostsStore()

  useEffect(() => {
    if (posts.length === 0) {
      fetchPosts()
    }
  }, [posts.length, fetchPosts])

  return {
    posts,
    loading,
    error,
    fetchPosts,
    createPost,
    updatePost,
    deletePost,
    searchPosts,
  }
}
