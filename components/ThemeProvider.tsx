"use client"

import type React from "react"

import { useThemeStore } from "@/lib/store"
import { useEffect } from "react"

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { isDark } = useThemeStore()

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return <>{children}</>
}
