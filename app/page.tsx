"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import LoginForm from "@/components/auth/login-form"
import AdminDashboard from "@/components/admin/dashboard"

export default function Home() {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedToken = localStorage.getItem("adminToken")
    if (savedToken) {
      setToken(savedToken)
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return token ? (
    <AdminDashboard
      token={token}
      onLogout={() => {
        localStorage.removeItem("adminToken")
        setToken(null)
      }}
    />
  ) : (
    <LoginForm
      onLoginSuccess={(newToken) => {
        localStorage.setItem("adminToken", newToken)
        setToken(newToken)
      }}
    />
  )
}
