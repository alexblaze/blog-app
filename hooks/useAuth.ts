"use client"

import { useAuthStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export const useAuth = () => {
  const { user, token, isAuthenticated, login, register, logout } = useAuthStore()

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
  }
}

export const useRequireAuth = () => {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  return isAuthenticated
}
