"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import MediaUpload from "./media-upload"
import ContentPreviewModal from "./content-preview-modal"

const API_BASE = "https://click-nbit-backend.vercel.app"

interface NewsFormProps {
  token: string
  onSuccess: () => void
  editNews?: {
    news_id: string
    type_id: number
    title: string
    short_description: string
    long_description: string
    content_url: string
    content_type: string
    redirect_url: string
    tags: string[]
    category: string
    latitude: string
    longitude: string
    is_active: boolean
    is_featured: boolean
    is_breaking: boolean
    priority_score: number
  } | null
}

interface NewsType {
  type_id: number
  name: string
  description: string
}

interface Category {
  id: number
  category_name: string
  image: string
}

const countWords = (text: string): number => {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length
}

export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
  const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [isLoadingDraft, setIsLoadingDraft] = useState(true)
  const [draftRestored, setDraftRestored] = useState(false)
  const autosaveTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const [formData, setFormData] = useState({
    type_id: editNews?.type_id.toString() || "",
    title: editNews?.title || "",
    short_description: editNews?.short_description || "",
    long_description: editNews?.long_description || "",
    content_url: editNews?.content_url || "",
    content_type: editNews?.content_type || "text",
    redirect_url: editNews?.redirect_url || "",
    tags: editNews?.tags?.join(", ") || "",
    category: editNews?.category || "",
    latitude: editNews?.latitude || "",
    longitude: editNews?.longitude || "",
    is_active: editNews?.is_active ?? true,
    is_featured: editNews?.is_featured ?? false,
    is_breaking: editNews?.is_breaking ?? false,
    priority_score: editNews?.priority_score || 0,
  })

  useEffect(() => {
    const loadDraft = async () => {
      if (editNews) {
        console.log("[v0] Editing mode - skipping draft load")
        setIsLoadingDraft(false)
        return
      }

      try {
        console.log("[v0] Loading draft from API...")
        const response = await fetch(`${API_BASE}/api/autosave/news`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        console.log("[v0] Draft load response status:", response.status)

        if (response.ok) {
          const data = await response.json()
          console.log("[v0] Draft data received:", data)

          const draft = data?.data?.[0] || data
          console.log("[v0] Extracted draft:", draft)

          if (draft && draft.title) {
            console.log("[v0] Restoring draft to form")
            setFormData({
              type_id: draft.type_id?.toString() || "",
              title: draft.title || "",
              short_description: draft.short_description || "",
              long_description: draft.long_description || "",
              content_url: draft.content_url || "",
              content_type: draft.content_type || "text",
              redirect_url: draft.redirect_url || "",
              tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
              category: draft.category || "",
              latitude: draft.latitude || "",
              longitude: draft.longitude || "",
              is_active: draft.is_active ?? true,
              is_featured: draft.is_featured ?? false,
              is_breaking: draft.is_breaking ?? false,
              priority_score: draft.priority_score || 0,
            })
            setDraftRestored(true)
            console.log("[v0] Draft restored successfully")
          } else {
            console.log("[v0] No draft to restore (empty or no title)")
          }
        }
      } catch (err) {
        console.error("[v0] Failed to load draft:", err)
      } finally {
        setIsLoadingDraft(false)
      }
    }

    loadDraft()
  }, [token, editNews])

  const autosave = async (data: typeof formData) => {
    if (editNews) {
      console.log("[v0] Editing mode - skipping autosave")
      return
    }

    console.log("[v0] Autosave triggered")
    console.log("[v0] Current form data:", data)

    try {
      let geoPoint = null
      if (data.latitude && data.longitude) {
        const lat = Number.parseFloat(data.latitude)
        const lon = Number.parseFloat(data.longitude)
        if (!isNaN(lat) && !isNaN(lon)) {
          geoPoint = `POINT(${lon} ${lat})`
        }
      }

      const payload = {
        type_id: data.type_id ? Number.parseInt(data.type_id) : null,
        title: data.title,
        short_description: data.short_description,
        long_description: data.long_description,
        content_url: data.content_url,
        content_type: data.content_type,
        redirect_url: data.redirect_url,
        tags: data.tags
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
        category: data.category,
        geo_point: geoPoint,
        is_active: data.is_active,
        is_featured: data.is_featured,
        is_breaking: data.is_breaking,
        priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
      }

      console.log("[v0] Checking if draft exists...")
      const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      console.log("[v0] Check response status:", checkResponse.status)
      const checkData = checkResponse.ok ? await checkResponse.json() : null
      console.log("[v0] Full check data:", checkData)

      const draftRecord = checkData?.data?.[0] || checkData
      const draftExists = draftRecord?.news_id || draftRecord?.admin_id
      console.log(
        "[v0] Draft exists:",
        !!draftExists,
        "- news_id:",
        draftRecord?.news_id,
        "admin_id:",
        draftRecord?.admin_id,
      )

      const method = draftExists ? "PATCH" : "POST"
      console.log("[v0] Using method:", method)
      console.log("[v0] Autosave payload:", payload)

      const response = await fetch(`${API_BASE}/api/autosave/news`, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      console.log("[v0] Autosave response status:", response.status)

      if (response.ok) {
        const result = await response.json()
        console.log("[v0] Autosave successful:", result)
      } else {
        const errorText = await response.text()
        console.error("[v0] Autosave failed:", errorText)
      }
    } catch (err) {
      console.error("[v0] Autosave error:", err)
    }
  }

  useEffect(() => {
    if (isLoadingDraft || editNews) {
      console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
      return
    }

    console.log("[v0] Form data changed, setting up autosave timer")

    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current)
    }

    autosaveTimerRef.current = setTimeout(() => {
      console.log("[v0] Autosave timer fired")
      autosave(formData)
    }, 1000)

    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current)
      }
    }
  }, [formData, isLoadingDraft, editNews])

  useEffect(() => {
    if (editNews) {
      setFormData({
        type_id: editNews.type_id.toString(),
        title: editNews.title,
        short_description: editNews.short_description,
        long_description: editNews.long_description,
        content_url: editNews.content_url,
        content_type: editNews.content_type,
        redirect_url: editNews.redirect_url,
        tags: editNews.tags.join(", "),
        category: editNews.category,
        latitude: editNews.latitude,
        longitude: editNews.longitude,
        is_active: editNews.is_active,
        is_featured: editNews.is_featured,
        is_breaking: editNews.is_breaking,
        priority_score: editNews.priority_score,
      })
    }
  }, [editNews])

  useEffect(() => {
    const fetchNewsTypes = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/news-types`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setNewsTypes(Array.isArray(data) ? data : data.data || [])
      } catch (err) {
        console.error("Failed to fetch news types:", err)
      }
    }

    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/categories`, {})
        const data = await response.json()
        setCategories(Array.isArray(data) ? data : data.data || [])
      } catch (err) {
        console.error("Failed to fetch categories:", err)
      }
    }

    fetchNewsTypes()
    fetchCategories()
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!formData.type_id) {
        throw new Error("Format ID is required")
      }

      if (!formData.title.trim()) {
        throw new Error("Title is required")
      }

      if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
        throw new Error("Media is required")
      }

      let geoPoint = null
      if (formData.latitude && formData.longitude) {
        const lat = Number.parseFloat(formData.latitude)
        const lon = Number.parseFloat(formData.longitude)
        if (!isNaN(lat) && !isNaN(lon)) {
          geoPoint = `POINT(${lon} ${lat})`
        }
      }

      const payload = {
        ...formData,
        type_id: Number.parseInt(formData.type_id),
        tags: formData.tags.split(",").map((t) => t.trim()),
        priority_score: Number.parseFloat(formData.priority_score.toString()),
        geo_point: geoPoint,
      }

      delete (payload as any).latitude
      delete (payload as any).longitude

      const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

      const method = editNews ? "PUT" : "POST"

      console.log("[v0] Submitting news with method:", method)
      console.log("[v0] Submission payload:", payload)

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      console.log("[v0] Submission response status:", response.status)

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
      }

      if (!editNews) {
        console.log("[v0] Deleting autosave draft...")
        try {
          const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          })
          console.log("[v0] Draft delete response status:", deleteResponse.status)
        } catch (err) {
          console.error("[v0] Failed to delete draft:", err)
        }
      }

      console.log("[v0] News submission successful")
      onSuccess()
    } catch (err) {
      console.error("[v0] Submission error:", err)
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const titleWordCount = countWords(formData.title)
  const shortDescWordCount = countWords(formData.short_description)

  if (isLoadingDraft) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-sm text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {draftRestored && !editNews && (
        <Alert>
          <AlertDescription>Draft restored from autosave</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">News Type *</label>
          <select
            value={formData.type_id}
            onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
            className="w-full px-3 py-2 border rounded-md bg-background"
            required
          >
            <option value="">Select a type</option>
            {newsTypes.map((type) => (
              <option key={type.type_id} value={type.type_id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Category *</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-3 py-2 border rounded-md bg-background"
            required
          >
            <option value="">Select a category</option>
            {categories
              .filter((cat) => cat?.category_name)
              .map((cat) => (
                <option key={cat.id} value={cat.category_name}>
                  {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center justify-between">
          <span>Title *</span>
          <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
        </label>
        <Input
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="News headline"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center justify-between">
          <span>Short Description *</span>
          <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
        </label>
        <Textarea
          value={formData.short_description}
          onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
          placeholder="Brief summary"
          rows={2}
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Long Description</label>
        <Textarea
          value={formData.long_description}
          onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
          placeholder="Detailed description (optional)"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Content Type *</label>
        <select
          value={formData.content_type}
          onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
          className="w-full px-3 py-2 border rounded-md bg-background"
          required
        >
          <option value="text">Text Only</option>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
      </div>

      {(formData.content_type === "image" || formData.content_type === "video") && (
        <div className="space-y-2">
          <label className="text-sm font-medium">
            {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
          </label>
          <MediaUpload
            token={token}
            mediaType={formData.content_type as "image" | "video"}
            onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
            currentUrl={formData.content_url}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formData.content_type === "text" && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Content URL</label>
            <Input
              type="url"
              value={formData.content_url}
              onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
              placeholder="https://example.com"
            />
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium">Redirect URL</label>
          <Input
            type="url"
            value={formData.redirect_url}
            onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
            placeholder="https://example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Tags (comma-separated)</label>
        <Input
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="tag1, tag2, tag3"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Latitude</label>
          <Input
            type="number"
            step="any"
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
            placeholder="e.g., 40.7128"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Longitude</label>
          <Input
            type="number"
            step="any"
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
            placeholder="e.g., -74.0060"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
            className="rounded"
          />
          <span className="text-sm">Active</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_featured}
            onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
            className="rounded"
          />
          <span className="text-sm">Featured</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_breaking}
            onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
            className="rounded"
          />
          <span className="text-sm">Breaking</span>
        </label>
        <div className="space-y-2">
          <label className="text-sm font-medium">Priority</label>
          <Input
            type="number"
            min="0"
            max="10"
            step="0.5"
            value={formData.priority_score}
            onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
          />
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
          Preview
        </Button>
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
        </Button>
      </div>

      <ContentPreviewModal
        open={showPreview}
        onClose={() => setShowPreview(false)}
        data={{
          type: "news",
          title: formData.title,
          short_description: formData.short_description,
          content_url: formData.content_url,
          content_type: formData.content_type,
          category: formData.category,
          is_breaking: formData.is_breaking,
          is_featured: formData.is_featured,
        }}
      />
    </form>
  )
}
