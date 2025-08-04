import { create } from "zustand"
import { persist } from "zustand/middleware"

interface User {
  id: number
  name: string
  email: string
  username: string
}

interface Post {
  id: number
  title: string
  body: string
  userId: number
  author?: string
  createdAt?: string
  category?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, "id"> & { password: string }) => Promise<boolean>
  logout: () => void
}

interface PostsState {
  posts: Post[]
  loading: boolean
  error: string | null
  fetchPosts: () => Promise<void>
  createPost: (post: Omit<Post, "id" | "userId">) => Promise<void>
  updatePost: (id: number, post: Partial<Post>) => Promise<void>
  deletePost: (id: number) => Promise<void>
  searchPosts: (query: string) => Post[]
}

interface ThemeState {
  isDark: boolean
  toggleTheme: () => void
}

// Mock API functions
const mockLogin = async (email: string, password: string): Promise<{ user: User; token: string } | null> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (email === "admin@example.com" && password === "password") {
    return {
      user: { id: 1, name: "John Doe", email, username: "johndoe" },
      token: "mock-jwt-token-" + Date.now(),
    }
  }
  return null
}

const mockRegister = async (userData: any): Promise<{ user: User; token: string }> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return {
    user: { id: Date.now(), ...userData },
    token: "mock-jwt-token-" + Date.now(),
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        try {
          const result = await mockLogin(email, password)
          if (result) {
            set({
              user: result.user,
              token: result.token,
              isAuthenticated: true,
            })
            return true
          }
          return false
        } catch (error) {
          return false
        }
      },
      register: async (userData) => {
        try {
          const result = await mockRegister(userData)
          set({
            user: result.user,
            token: result.token,
            isAuthenticated: true,
          })
          return true
        } catch (error) {
          return false
        }
      },
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },
    }),
    {
      name: "auth-storage",
    },
  ),
)

export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  loading: false,
  error: null,
  fetchPosts: async () => {
    set({ loading: true, error: null })
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const posts = await response.json()
      const postsWithAuthors = posts.slice(0, 20).map((post: any) => ({
        ...post,
        author: `User ${post.userId}`,
        createdAt: new Date().toISOString(),
        category: ["Technology", "Lifestyle", "Business", "Health"][Math.floor(Math.random() * 4)],
      }))
      set({ posts: postsWithAuthors, loading: false })
    } catch (error) {
      set({ error: "Failed to fetch posts", loading: false })
    }
  },
  createPost: async (postData) => {
    set({ loading: true, error: null })
    try {
      const { user } = useAuthStore.getState()
      const newPost: Post = {
        id: Date.now(),
        userId: user?.id || 1,
        author: user?.name || "Anonymous",
        createdAt: new Date().toISOString(),
        category: "General",
        ...postData,
      }
      set((state) => ({
        posts: [newPost, ...state.posts],
        loading: false,
      }))
    } catch (error) {
      set({ error: "Failed to create post", loading: false })
    }
  },
  updatePost: async (id, postData) => {
    set({ loading: true, error: null })
    try {
      set((state) => ({
        posts: state.posts.map((post) => (post.id === id ? { ...post, ...postData } : post)),
        loading: false,
      }))
    } catch (error) {
      set({ error: "Failed to update post", loading: false })
    }
  },
  deletePost: async (id) => {
    set({ loading: true, error: null })
    try {
      set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
        loading: false,
      }))
    } catch (error) {
      set({ error: "Failed to delete post", loading: false })
    }
  },
  searchPosts: (query: string) => {
    const { posts } = get()
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.body.toLowerCase().includes(query.toLowerCase()) ||
        post.category?.toLowerCase().includes(query.toLowerCase()),
    )
  },
}))

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
    }),
    {
      name: "theme-storage",
    },
  ),
)
