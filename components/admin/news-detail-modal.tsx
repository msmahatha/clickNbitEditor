"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { X, Edit, Trash2 } from "lucide-react"

const API_BASE = "https://api.clicknbit.in"

interface NewsDetail {
  news_id: string
  title: string
  short_description: string
  long_description: string
  content_url: string
  content_type: string
  redirect_url: string
  category: string[]
  tags: string[]
  is_active: boolean
  is_featured: boolean
  is_breaking: boolean
  fullscreen?: boolean
  priority_score: string
  created_at: string
  author_name: string
  metrics: {
    view_count: string
    like_count: string
    comment_count: string
  }
  comments: Array<{
    id: string
    user_name: string
    text: string
    created_at: string
  }>
}

interface NewsDetailModalProps {
  newsId: string
  token: string
  onClose: () => void
  onEdit: (newsId: string) => void
  onDelete?: () => void
}

export default function NewsDetailModal({ newsId, token, onClose, onEdit, onDelete }: NewsDetailModalProps) {
  const [news, setNews] = useState<NewsDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fetchNewsDetail = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (!response.ok) throw new Error("Failed to fetch news details")

        const data = await response.json()
        const d = data.data || {}
        setNews({
          ...d,
          category: Array.isArray(d.category) ? d.category : d.category ? [d.category] : [],
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load news details")
      } finally {
        setLoading(false)
      }
    }

    fetchNewsDetail()
  }, [newsId, token])

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this news article? This action cannot be undone.")) {
      return
    }

    try {
      setDeleting(true)
      setError("")

      const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to delete news article")
      }

      if (onDelete) {
        onDelete()
      }

      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete news")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div className="flex-1">
            <CardTitle>News Details</CardTitle>
            <CardDescription>Full analytics and information</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleting}>
              <Trash2 className="h-4 w-4 mr-1" />
              {deleting ? "Deleting..." : "Delete"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onEdit(newsId)
                onClose()
              }}
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-muted-foreground">Loading details...</p>
              </div>
            </div>
          ) : news ? (
            <>
              {news.content_type === "image" && news.content_url && (
                <div className="w-full rounded-lg overflow-hidden">
                  <img
                    src={news.content_url || "/placeholder.svg"}
                    alt={news.title}
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/news-image.jpg"
                    }}
                  />
                </div>
              )}

              {news.content_type === "video" && news.content_url && (
                <div className="w-full rounded-lg overflow-hidden bg-black">
                  <video
                    src={news.content_url}
                    controls
                    className="w-full h-64 object-contain"
                    style={{ aspectRatio: "16/9" }}
                  />
                </div>
              )}

              {/* Header Section */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">{news.title}</h2>
                <p className="text-muted-foreground">{news.short_description}</p>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(news.category) ? (
                    news.category.map((c) => (
                      <Badge key={c} variant="outline">{c}</Badge>
                    ))
                  ) : (
                    <Badge variant="outline">{news.category}</Badge>
                  )}
                  {news.content_type && <Badge variant="outline">{news.content_type.toUpperCase()}</Badge>}
                  {news.is_featured && <Badge className="bg-purple-500">Featured</Badge>}
                  {news.is_breaking && <Badge className="bg-red-500">Breaking</Badge>}
                  {news.fullscreen && <Badge className="bg-blue-500">Fullscreen</Badge>}
                  {news.is_active && <Badge className="bg-green-500">Active</Badge>}
                </div>
              </div>

              {/* Metrics Section */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Views</p>
                  <p className="text-2xl font-bold">{news.metrics.view_count}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Likes</p>
                  <p className="text-2xl font-bold">{news.metrics.like_count}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Comments</p>
                  <p className="text-2xl font-bold">{news.metrics.comment_count}</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="space-y-2">
                <h3 className="font-semibold">Full Description</h3>
                <p className="text-sm text-muted-foreground">{news.long_description}</p>
              </div>

              {/* Links Section */}
              <div className="grid grid-cols-2 gap-4">
                {news.content_type === "text" && news.content_url && (
                  <div>
                    <p className="text-sm font-medium mb-1">Content URL</p>
                    <a
                      href={news.content_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-500 hover:underline truncate"
                    >
                      {news.content_url}
                    </a>
                  </div>
                )}
                {news.redirect_url && (
                  <div>
                    <p className="text-sm font-medium mb-1">Redirect URL</p>
                    <a
                      href={news.redirect_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-500 hover:underline truncate"
                    >
                      {news.redirect_url}
                    </a>
                  </div>
                )}
              </div>

              {/* Metadata Section */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Author</p>
                  <p className="font-medium">{news.author_name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Priority Score</p>
                  <p className="font-medium">{news.priority_score}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Created</p>
                  <p className="font-medium">{new Date(news.created_at).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Tags</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {news.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              {news.comments && news.comments.length > 0 && (
                <div className="space-y-3 border-t pt-4">
                  <h3 className="font-semibold">Comments ({news.comments.length})</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {news.comments.map((comment) => (
                      <div key={comment.id} className="p-3 bg-muted rounded-lg text-sm">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-medium">{comment.user_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(comment.created_at).toLocaleString()}
                          </p>
                        </div>
                        <p className="text-muted-foreground">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
