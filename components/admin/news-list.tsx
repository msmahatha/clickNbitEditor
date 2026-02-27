"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Bell, Loader2, CheckCircle2, XCircle } from "lucide-react"
import NewsDetailModal from "./news-detail-modal"

// const API_BASE = "https://api.clicknbit.in"
const API_BASE = ""

interface News {
  news_id: number
  title: string
  short_description: string
  category: string[]
  is_active: boolean
  is_featured: boolean
  is_breaking: boolean
  is_notified: boolean
  priority_score: number
  created_at: string
  view_count: string
  like_count: string
  comment_count: string
}

interface NewsListProps {
  token: string
  searchQuery: string
  refreshTrigger: number
  onEdit: (newsId: string) => void
}

export default function NewsList({ token, searchQuery, refreshTrigger, onEdit }: NewsListProps) {
  const [news, setNews] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null)

  // --- Notification State ---
  const [isNotifyOpen, setIsNotifyOpen] = useState(false)
  const [sendingNotify, setSendingNotify] = useState(false)
  const [notifyData, setNotifyData] = useState({
    news_id: "",
    title: ""
    // Removed short_description
  })

  const limit = 10

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const query = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
          ...(searchQuery && { search: searchQuery }),
        })

        const response = await fetch(`${API_BASE}/api/news?${query}`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (!response.ok) {
          throw new Error("Failed to fetch news")
        }

        const data = await response.json()

        setNews(Array.isArray(data.data) ? data.data : [])
        // Fallback to data.pagination.total if total_items is missing/zero (due to api counting only page limit)
        // If data.pagination is missing, default to 0
        setTotal(data.pagination?.total_items || data.pagination?.total || 0)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load news")
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [token, page, searchQuery, refreshTrigger])

  const handleNewsClick = (newsId: string) => {
    setSelectedNewsId(newsId)
  }

  // --- Notification Handlers ---
  const handleNotifyClick = (e: React.MouseEvent, item: News) => {
    e.stopPropagation()
    setNotifyData({
      news_id: item.news_id.toString(),
      title: item.title
    })
    setIsNotifyOpen(true)
  }

  const closeNotifyModal = () => {
    setIsNotifyOpen(false)
    setSendingNotify(false)
    setNotifyData({ news_id: "", title: "" })
  }

  const sendNotification = async () => {
    // Validation check removed for description
    if (!notifyData.title) return;

    try {
      setSendingNotify(true)
      const response = await fetch(`${API_BASE}/api/news/send-notification`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(notifyData) // Only sends news_id and title now
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to send notification")
      }

      // Success
      alert("Notification sent successfully!")

      // Update local state to reflect that this item is now notified (showing green tick immediately)
      setNews((prevNews) =>
        prevNews.map((item) =>
          item.news_id.toString() === notifyData.news_id ? { ...item, is_notified: true } : item
        )
      )

      closeNotifyModal()

    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to send notification")
    } finally {
      setSendingNotify(false)
    }
  }

  const handleDelete = () => {
    // Re-fetch logic
    const fetchNews = async () => {
      try {
        setLoading(true)
        const query = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
          ...(searchQuery && { search: searchQuery }),
        })
        const response = await fetch(`${API_BASE}/api/news?${query}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!response.ok) throw new Error("Failed to fetch news")
        const data = await response.json()
        setNews(Array.isArray(data.data) ? data.data : [])
        setTotal(data.pagination?.total_items || data.pagination?.total || 0)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load news")
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading news...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 relative">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>News Articles</CardTitle>
          <CardDescription>Total: {total} articles</CardDescription>
        </CardHeader>
        <CardContent>
          {news.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No news articles found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {news.map((item, index) => (
                <div
                  key={item.news_id || index}
                  className="border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => handleNewsClick((item.news_id || index).toString())}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.short_description}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {Array.isArray(item.category) ? (
                          item.category.map((c) => (
                            <Badge key={c} variant="outline" className="text-xs">
                              {c}
                            </Badge>
                          ))
                        ) : (
                          <Badge variant="outline" className="text-xs">
                            {item.category as unknown as string}
                          </Badge>
                        )}
                        {item.is_featured && <Badge className="text-xs bg-purple-500">Featured</Badge>}
                        {item.is_breaking && <Badge className="text-xs bg-red-500">Breaking</Badge>}
                        {item.is_active && <Badge className="text-xs bg-green-500">Active</Badge>}
                      </div>
                    </div>
                    <div className="text-right space-y-1">

                      {/* --- Notification Section --- */}
                      <div className="flex justify-end items-center gap-2 mb-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-xs gap-1"
                          onClick={(e) => handleNotifyClick(e, item)}
                        >
                          <Bell className="h-3 w-3" /> Notify
                        </Button>

                        {item.is_notified ? (
                          <div title="Notification Sent">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          </div>
                        ) : (
                          <div title="Not Notified">
                            <XCircle className="h-5 w-5 text-red-500 opacity-60" />
                          </div>
                        )}
                      </div>

                      <div className="flex gap-4 justify-end text-xs">
                        <div>
                          <p className="text-muted-foreground">Views</p>
                          <p className="font-semibold">{item.view_count}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Likes</p>
                          <p className="font-semibold">{item.like_count}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Comments</p>
                          <p className="font-semibold">{item.comment_count}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">Priority: {item.priority_score}</p>
                      <p className="text-xs text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Always show pagination if total > limit OR if we have exactly 'limit' items (implies there might be more) OR we are on a page > 1 */}
          {(total > limit || news.length === limit || page > 1) && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                Page {page} {total > limit ? `of ${Math.ceil(total / limit)}` : ""}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={total > limit ? page >= Math.ceil(total / limit) : news.length < limit}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedNewsId && (
        <NewsDetailModal
          newsId={selectedNewsId}
          token={token}
          onClose={() => setSelectedNewsId(null)}
          onEdit={onEdit}
          onDelete={handleDelete}
        />
      )}

      {/* --- Notification Form Modal (Overlay) --- */}
      {isNotifyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
          <Card className="w-full max-w-md bg-background shadow-lg relative">
            <CardHeader>
              <CardTitle>Send Notification</CardTitle>
              <CardDescription>
                Confirm the title for the push notification.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notify-title">Title</Label>
                <Input
                  id="notify-title"
                  value={notifyData.title}
                  onChange={(e) => setNotifyData({ ...notifyData, title: e.target.value })}
                  placeholder="Notification Title"
                />
              </div>

              {/* Short Description Field Removed */}

              <div className="flex justify-end gap-3 mt-4">
                <Button
                  variant="outline"
                  onClick={closeNotifyModal}
                  disabled={sendingNotify}
                >
                  Cancel
                </Button>
                <Button
                  onClick={sendNotification}
                  disabled={sendingNotify || !notifyData.title}
                >
                  {sendingNotify ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Send"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
