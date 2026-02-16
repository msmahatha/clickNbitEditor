"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

// const API_BASE = "https://api.clicknbit.in"
const API_BASE = ""

interface OverviewStats {
  totalNews: number
  totalAds: number
  activeNews: number
  activeAds: number
  featuredNews: number
}

interface DashboardOverviewProps {
  token: string
}

export default function DashboardOverview({ token }: DashboardOverviewProps) {
  const [stats, setStats] = useState<OverviewStats>({
    totalNews: 0,
    totalAds: 0,
    activeNews: 0,
    activeAds: 0,
    featuredNews: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const [newsRes, adsRes] = await Promise.all([
          fetch(`${API_BASE}/api/news?page=1&limit=1`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/api/advertisements?page=1&limit=1`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])

        const newsData = await newsRes.json()
        const adsData = await adsRes.json()

        setStats({
          totalNews: newsData.total || 0,
          totalAds: adsData.total || 0,
          activeNews: newsData.data?.filter((n: any) => n.is_active).length || 0,
          activeAds: adsData.data?.filter((a: any) => a.is_active).length || 0,
          featuredNews: newsData.data?.filter((n: any) => n.is_featured).length || 0,
        })
      } catch (err) {
        setError("Failed to load statistics")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [token])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading statistics...</p>
        </div>
      </div>
    )
  }

  const statCards = [
    { label: "Total News", value: stats.totalNews, color: "bg-blue-50 dark:bg-blue-950" },
    { label: "Active News", value: stats.activeNews, color: "bg-green-50 dark:bg-green-950" },
    { label: "Featured News", value: stats.featuredNews, color: "bg-purple-50 dark:bg-purple-950" },
    { label: "Total Ads", value: stats.totalAds, color: "bg-orange-50 dark:bg-orange-950" },
    { label: "Active Ads", value: stats.activeAds, color: "bg-red-50 dark:bg-red-950" },
  ]

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className={stat.color}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
          <CardDescription>Overview of your content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm">News Coverage</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${stats.totalNews > 0 ? (stats.activeNews / stats.totalNews) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {stats.activeNews}/{stats.totalNews}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Ads Coverage</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div
                    className="bg-orange-500 h-2 rounded-full"
                    style={{ width: `${stats.totalAds > 0 ? (stats.activeAds / stats.totalAds) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {stats.activeAds}/{stats.totalAds}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
