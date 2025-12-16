"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, MessageCircle, Share2, ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"

interface NewsItem {
  id: string
  title: string
  short_description: string
  content_url?: string
  content_type?: string
  category: string[]
  tags: string[]
  is_featured: boolean
  is_breaking: boolean
  fullscreen?: boolean
  created_at: string
  view_count: string
}

const METRICS = ["views", "likes", "shares"]
const CATEGORIES = ["politics", "sports", "technology", "entertainment", "business", "health"]

export default function Preview({ token }: { token: string }) {
  const [items, setItems] = useState<NewsItem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [metric, setMetric] = useState("views")
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [dummyLikes, setDummyLikes] = useState<Record<string, number>>({})
  const [dummyComments, setDummyComments] = useState<Record<string, number>>({})
  const [dummyShares, setDummyShares] = useState<Record<string, number>>({})

  const fetchData = async () => {
    try {
      setLoading(true)
      setError("")

      const newsUrl = new URL("https://api.clicknbit.in/api/news/top/single-metric")
      newsUrl.searchParams.append("metric", metric)
      if (categories.length) categories.forEach((c) => newsUrl.searchParams.append("category[]", c))

      const newsRes = await fetch(newsUrl.toString(), {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!newsRes.ok) throw new Error("Failed to fetch news")
      const newsData = await newsRes.json()

      const news = newsData.data || []
      // normalize category to array
      const normalized = news.map((n: any) => ({
        ...n,
        category: Array.isArray(n.category) ? n.category : n.category ? [n.category] : [],
      }))
      setItems(normalized)
      setCurrentIndex(0)

      const likes: Record<string, number> = {}
      const comments: Record<string, number> = {}
      const shares: Record<string, number> = {}

      news.forEach((item: NewsItem) => {
        const id = item.id
        likes[id] = Math.floor(Math.random() * 5000) + 100
        comments[id] = Math.floor(Math.random() * 500) + 10
        shares[id] = Math.floor(Math.random() * 1000) + 50
      })

      setDummyLikes(likes)
      setDummyComments(comments)
      setDummyShares(shares)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load content")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [metric, categories, token])

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const currentItem = items[currentIndex]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading content...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Card className="p-8 max-w-md">
          <p className="text-red-500 mb-4">{error}</p>
          <Button onClick={fetchData}>Retry</Button>
        </Card>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Card className="p-8 max-w-md text-center">
          <p className="text-muted-foreground mb-4">No content available</p>
          <Button onClick={fetchData}>Refresh</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="bg-card border-b p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center">
          <div className="flex gap-2">
            <label className="text-sm font-medium text-muted-foreground">Metric:</label>
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              className="px-3 py-1 rounded border bg-background text-foreground text-sm"
            >
              {METRICS.map((m) => (
                <option key={m} value={m}>
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <label className="text-sm font-medium text-muted-foreground">Categories:</label>
            <select
              multiple
              value={categories}
              onChange={(e) =>
                setCategories(Array.from(e.target.selectedOptions).map((o) => o.value))
              }
              className="px-3 py-1 rounded border bg-background text-foreground text-sm"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="ml-auto text-sm text-muted-foreground">
            {currentIndex + 1} / {items.length}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {currentItem && (
            <Card className="overflow-hidden bg-card">
              <NewsReel
                item={currentItem}
                likes={dummyLikes[currentItem.id] || 0}
                comments={dummyComments[currentItem.id] || 0}
                shares={dummyShares[currentItem.id] || 0}
              />
            </Card>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-4 p-4 bg-card border-t">
        <Button
          variant="outline"
          size="lg"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="gap-2 bg-transparent"
        >
          <ChevronUp className="w-4 h-4" />
          Previous
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={handleNext}
          disabled={currentIndex === items.length - 1}
          className="gap-2 bg-transparent"
        >
          Next
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

function NewsReel({
  item,
  likes,
  comments,
  shares,
}: {
  item: NewsItem
  likes: number
  comments: number
  shares: number
}) {
  const isVideo = item.content_type === "video" || item.content_url?.match(/\.(mp4|webm|ogg|mov)$/i)
  const isImage =
    item.content_type === "image" ||
    (item.content_url && !isVideo && item.content_url.match(/\.(jpg|jpeg|png|gif|webp)$/i))
  const isText = item.content_type === "text" || (!item.content_url && !item.content_type)

  return (
    <div className="flex flex-col h-[600px] bg-gradient-to-b from-black/50 to-black/80">
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {isImage && item.content_url && (
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={item.content_url || "/placeholder.svg"}
              alt={item.title}
              fill
              className="object-cover"
              unoptimized
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        )}

        {isVideo && item.content_url && (
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            <video
              src={item.content_url}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {isText && (
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-white leading-tight">{item.title}</h2>
            <p className="text-lg text-gray-200">{item.short_description}</p>
          </div>
        )}

        <div className="absolute top-4 left-4 flex gap-2">
          {item.is_breaking && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">BREAKING</span>
          )}
          {item.is_featured && (
            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">FEATURED</span>
          )}
          {item.fullscreen && (
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">FULLSCREEN</span>
          )}
        </div>

        <div className="absolute top-4 right-4">
          <span className="bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
            {Array.isArray(item.category) ? item.category.join(", ") : item.category}
          </span>
        </div>
      </div>

      <div className="p-6 bg-black/90 space-y-4 border-t border-white/10">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-sm text-gray-300 line-clamp-2">{item.short_description}</p>
        </div>

        <div className="flex gap-4 justify-between">
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-red-500">
            <Heart className="w-5 h-5" />
            <span className="text-xs">{(likes / 1000).toFixed(1)}K</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-blue-500">
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs">{(comments / 100).toFixed(0)}K</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-green-500">
            <Share2 className="w-5 h-5" />
            <span className="text-xs">{(shares / 100).toFixed(0)}K</span>
          </Button>
          <Button size="sm" className="ml-auto">
            Read More
          </Button>
        </div>
      </div>
    </div>
  )
}
