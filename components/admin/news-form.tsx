// // // // // // // "use client"

// // // // // // // import { useEffect } from "react"

// // // // // // // import { useState } from "react"

// // // // // // // import type React from "react"
// // // // // // // import { Button } from "@/components/ui/button"
// // // // // // // import { Input } from "@/components/ui/input"
// // // // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // // // import MediaUpload from "./media-upload"
// // // // // // // import ContentPreviewModal from "./content-preview-modal"

// // // // // // // const API_BASE = "https://api.clicknbit.in"

// // // // // // // interface NewsFormProps {
// // // // // // //   token: string
// // // // // // //   onSuccess: () => void
// // // // // // //   editNews?: {
// // // // // // //     news_id: string
// // // // // // //     type_id: number
// // // // // // //     title: string
// // // // // // //     short_description: string
// // // // // // //     long_description: string
// // // // // // //     content_url: string
// // // // // // //     content_type: string
// // // // // // //     redirect_url: string
// // // // // // //     tags: string[]
// // // // // // //     category: string
// // // // // // //     latitude: string
// // // // // // //     longitude: string
// // // // // // //     is_active: boolean
// // // // // // //     is_featured: boolean
// // // // // // //     is_breaking: boolean
// // // // // // //     priority_score: number
// // // // // // //   } | null
// // // // // // // }

// // // // // // // interface NewsType {
// // // // // // //   type_id: number
// // // // // // //   name: string
// // // // // // //   description: string
// // // // // // // }

// // // // // // // interface Category {
// // // // // // //   id: number
// // // // // // //   category_name: string
// // // // // // //   image: string
// // // // // // // }

// // // // // // // const countWords = (text: string): number => {
// // // // // // //   return text
// // // // // // //     .trim()
// // // // // // //     .split(/\s+/)
// // // // // // //     .filter((word) => word.length > 0).length
// // // // // // // }

// // // // // // // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// // // // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // // // //   const [loading, setLoading] = useState(false)
// // // // // // //   const [error, setError] = useState("")
// // // // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     type_id: editNews?.type_id.toString() || "",
// // // // // // //     title: editNews?.title || "",
// // // // // // //     short_description: editNews?.short_description || "",
// // // // // // //     long_description: editNews?.long_description || "",
// // // // // // //     content_url: editNews?.content_url || "",
// // // // // // //     content_type: editNews?.content_type || "text",
// // // // // // //     redirect_url: editNews?.redirect_url || "",
// // // // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // // // //     category: editNews?.category || "",
// // // // // // //     latitude: editNews?.latitude || "",
// // // // // // //     longitude: editNews?.longitude || "",
// // // // // // //     is_active: editNews?.is_active ?? true,
// // // // // // //     is_featured: editNews?.is_featured ?? false,
// // // // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // // // //     priority_score: editNews?.priority_score || 0,
// // // // // // //   })
// // // // // // //   const [showPreview, setShowPreview] = useState(false)

// // // // // // //   useEffect(() => {
// // // // // // //     const loadDraft = async () => {
// // // // // // //       if (editNews) {
// // // // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // // // //         setIsLoadingDraft(false)
// // // // // // //         return
// // // // // // //       }

// // // // // // //       try {
// // // // // // //         console.log("[v0] Loading draft from API...")
// // // // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // // //         })

// // // // // // //         console.log("[v0] Draft load response status:", response.status)

// // // // // // //         if (response.ok) {
// // // // // // //           const data = await response.json()
// // // // // // //           console.log("[v0] Draft data received:", data)

// // // // // // //           const draft = data?.data?.[0] || data
// // // // // // //           console.log("[v0] Extracted draft:", draft)

// // // // // // //           if (draft && draft.title) {
// // // // // // //             console.log("[v0] Restoring draft to form")
// // // // // // //             setFormData({
// // // // // // //               type_id: draft.type_id?.toString() || "",
// // // // // // //               title: draft.title || "",
// // // // // // //               short_description: draft.short_description || "",
// // // // // // //               long_description: draft.long_description || "",
// // // // // // //               content_url: draft.content_url || "",
// // // // // // //               content_type: draft.content_type || "text",
// // // // // // //               redirect_url: draft.redirect_url || "",
// // // // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // // // //               category: draft.category || "",
// // // // // // //               latitude: draft.latitude || "",
// // // // // // //               longitude: draft.longitude || "",
// // // // // // //               is_active: draft.is_active ?? true,
// // // // // // //               is_featured: draft.is_featured ?? false,
// // // // // // //               is_breaking: draft.is_breaking ?? false,
// // // // // // //               priority_score: draft.priority_score || 0,
// // // // // // //             })
// // // // // // //             setDraftRestored(true)
// // // // // // //             console.log("[v0] Draft restored successfully")
// // // // // // //           } else {
// // // // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // // // //           }
// // // // // // //         }
// // // // // // //       } catch (err) {
// // // // // // //         console.error("[v0] Failed to load draft:", err)
// // // // // // //       } finally {
// // // // // // //         setIsLoadingDraft(false)
// // // // // // //       }
// // // // // // //     }

// // // // // // //     loadDraft()
// // // // // // //   }, [token, editNews])

// // // // // // //   const autosave = async (data: typeof formData) => {
// // // // // // //     if (editNews) {
// // // // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // // // //       return
// // // // // // //     }

// // // // // // //     console.log("[v0] Autosave triggered")
// // // // // // //     console.log("[v0] Current form data:", data)

// // // // // // //     try {
// // // // // // //       let geoPoint = null
// // // // // // //       if (data.latitude && data.longitude) {
// // // // // // //         const lat = Number.parseFloat(data.latitude)
// // // // // // //         const lon = Number.parseFloat(data.longitude)
// // // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // // //         }
// // // // // // //       }

// // // // // // //       const payload = {
// // // // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // // // //         title: data.title,
// // // // // // //         short_description: data.short_description,
// // // // // // //         long_description: data.long_description,
// // // // // // //         content_url: data.content_url,
// // // // // // //         content_type: data.content_type,
// // // // // // //         redirect_url: data.redirect_url,
// // // // // // //         tags: data.tags
// // // // // // //           .split(",")
// // // // // // //           .map((t) => t.trim())
// // // // // // //           .filter((t) => t),
// // // // // // //         category: data.category,
// // // // // // //         geo_point: geoPoint,
// // // // // // //         is_active: data.is_active,
// // // // // // //         is_featured: data.is_featured,
// // // // // // //         is_breaking: data.is_breaking,
// // // // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // // // //       }

// // // // // // //       console.log("[v0] Checking if draft exists...")
// // // // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // // //       })

// // // // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // // // //       console.log("[v0] Full check data:", checkData)

// // // // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // // // //       console.log(
// // // // // // //         "[v0] Draft exists:",
// // // // // // //         !!draftExists,
// // // // // // //         "- news_id:",
// // // // // // //         draftRecord?.news_id,
// // // // // // //         "admin_id:",
// // // // // // //         draftRecord?.admin_id,
// // // // // // //       )

// // // // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // // // //       console.log("[v0] Using method:", method)
// // // // // // //       console.log("[v0] Autosave payload:", payload)

// // // // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //         method,
// // // // // // //         headers: {
// // // // // // //           "Content-Type": "application/json",
// // // // // // //           Authorization: `Bearer ${token}`,
// // // // // // //         },
// // // // // // //         body: JSON.stringify(payload),
// // // // // // //       })

// // // // // // //       console.log("[v0] Autosave response status:", response.status)

// // // // // // //       if (response.ok) {
// // // // // // //         const result = await response.json()
// // // // // // //         console.log("[v0] Autosave successful:", result)
// // // // // // //       } else {
// // // // // // //         const errorText = await response.text()
// // // // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // // // //       }
// // // // // // //     } catch (err) {
// // // // // // //       console.error("[v0] Autosave error:", err)
// // // // // // //     }
// // // // // // //   }

// // // // // // //   useEffect(() => {
// // // // // // //     if (isLoadingDraft || editNews) {
// // // // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // // // //       return
// // // // // // //     }

// // // // // // //     console.log("[v0] Form data changed, setting up autosave timer")

// // // // // // //     const timer = setTimeout(() => {
// // // // // // //       console.log("[v0] Autosave timer fired")
// // // // // // //       autosave(formData)
// // // // // // //     }, 1000)

// // // // // // //     return () => {
// // // // // // //       clearTimeout(timer)
// // // // // // //     }
// // // // // // //   }, [formData, isLoadingDraft, editNews])

// // // // // // //   useEffect(() => {
// // // // // // //     if (editNews) {
// // // // // // //       setFormData({
// // // // // // //         type_id: editNews.type_id.toString(),
// // // // // // //         title: editNews.title,
// // // // // // //         short_description: editNews.short_description,
// // // // // // //         long_description: editNews.long_description,
// // // // // // //         content_url: editNews.content_url,
// // // // // // //         content_type: editNews.content_type,
// // // // // // //         redirect_url: editNews.redirect_url,
// // // // // // //         tags: editNews.tags.join(", "),
// // // // // // //         category: editNews.category,
// // // // // // //         latitude: editNews.latitude,
// // // // // // //         longitude: editNews.longitude,
// // // // // // //         is_active: editNews.is_active,
// // // // // // //         is_featured: editNews.is_featured,
// // // // // // //         is_breaking: editNews.is_breaking,
// // // // // // //         priority_score: editNews.priority_score,
// // // // // // //       })
// // // // // // //     }
// // // // // // //   }, [editNews])

// // // // // // //   useEffect(() => {
// // // // // // //     const fetchNewsTypes = async () => {
// // // // // // //       try {
// // // // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // // //         })
// // // // // // //         const data = await response.json()
// // // // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // // // //       } catch (err) {
// // // // // // //         console.error("Failed to fetch news types:", err)
// // // // // // //       }
// // // // // // //     }

// // // // // // //     const fetchCategories = async () => {
// // // // // // //       try {
// // // // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // // // //         const data = await response.json()
// // // // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // // // //       } catch (err) {
// // // // // // //         console.error("Failed to fetch categories:", err)
// // // // // // //       }
// // // // // // //     }

// // // // // // //     fetchNewsTypes()
// // // // // // //     fetchCategories()
// // // // // // //   }, [token])

// // // // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // // // //     e.preventDefault()
// // // // // // //     setError("")
// // // // // // //     setLoading(true)

// // // // // // //     try {
// // // // // // //       if (!formData.type_id) {
// // // // // // //         throw new Error("Format ID is required")
// // // // // // //       }

// // // // // // //       if (!formData.title.trim()) {
// // // // // // //         throw new Error("Title is required")
// // // // // // //       }

// // // // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // // // //         throw new Error("Media is required")
// // // // // // //       }

// // // // // // //       let geoPoint = null
// // // // // // //       if (formData.latitude && formData.longitude) {
// // // // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // // //         }
// // // // // // //       }

// // // // // // //       const payload = {
// // // // // // //         ...formData,
// // // // // // //         type_id: Number.parseInt(formData.type_id),
// // // // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // // // //         geo_point: geoPoint,
// // // // // // //       }

// // // // // // //       delete (payload as any).latitude
// // // // // // //       delete (payload as any).longitude

// // // // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// // // // // // //       const method = editNews ? "PUT" : "POST"

// // // // // // //       console.log("[v0] Submitting news with method:", method)
// // // // // // //       console.log("[v0] Submission payload:", payload)

// // // // // // //       const response = await fetch(url, {
// // // // // // //         method,
// // // // // // //         headers: {
// // // // // // //           "Content-Type": "application/json",
// // // // // // //           Authorization: `Bearer ${token}`,
// // // // // // //         },
// // // // // // //         body: JSON.stringify(payload),
// // // // // // //       })

// // // // // // //       console.log("[v0] Submission response status:", response.status)

// // // // // // //       if (!response.ok) {
// // // // // // //         const data = await response.json()
// // // // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // // // //       }

// // // // // // //       if (!editNews) {
// // // // // // //         console.log("[v0] Deleting autosave draft...")
// // // // // // //         try {
// // // // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //             method: "DELETE",
// // // // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // // // //           })
// // // // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // // // //         } catch (err) {
// // // // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // // // //         }
// // // // // // //       }

// // // // // // //       console.log("[v0] News submission successful")
// // // // // // //       onSuccess()
// // // // // // //     } catch (err) {
// // // // // // //       console.error("[v0] Submission error:", err)
// // // // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // // // //     } finally {
// // // // // // //       setLoading(false)
// // // // // // //     }
// // // // // // //   }

// // // // // // //   const titleWordCount = countWords(formData.title)
// // // // // // //   const shortDescWordCount = countWords(formData.short_description)

// // // // // // //   if (isLoadingDraft) {
// // // // // // //     return (
// // // // // // //       <div className="flex items-center justify-center p-8">
// // // // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // // // //       </div>
// // // // // // //     )
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // // // //       {error && (
// // // // // // //         <Alert variant="destructive">
// // // // // // //           <AlertDescription>{error}</AlertDescription>
// // // // // // //         </Alert>
// // // // // // //       )}

// // // // // // //       {draftRestored && !editNews && (
// // // // // // //         <Alert>
// // // // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // // // //         </Alert>
// // // // // // //       )}

// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // // // //           <select
// // // // // // //             value={formData.type_id}
// // // // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //             required
// // // // // // //           >
// // // // // // //             <option value="">Select a type</option>
// // // // // // //             {newsTypes.map((type) => (
// // // // // // //               <option key={type.type_id} value={type.type_id}>
// // // // // // //                 {type.name}
// // // // // // //               </option>
// // // // // // //             ))}
// // // // // // //           </select>
// // // // // // //         </div>

// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Category *</label>
// // // // // // //           <select
// // // // // // //             value={formData.category}
// // // // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //             required
// // // // // // //           >
// // // // // // //             <option value="">Select a category</option>
// // // // // // //             {categories
// // // // // // //               .filter((cat) => cat?.category_name)
// // // // // // //               .map((cat) => (
// // // // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // // // //                 </option>
// // // // // // //               ))}
// // // // // // //           </select>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // // //           <span>Title *</span>
// // // // // // //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// // // // // // //         </label>
// // // // // // //         <Input
// // // // // // //           value={formData.title}
// // // // // // //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // // //           placeholder="News headline"
// // // // // // //           required
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // // //           <span>Short Description *</span>
// // // // // // //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// // // // // // //         </label>
// // // // // // //         <Textarea
// // // // // // //           value={formData.short_description}
// // // // // // //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// // // // // // //           placeholder="Brief summary"
// // // // // // //           rows={2}
// // // // // // //           required
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // // // //         <Textarea
// // // // // // //           value={formData.long_description}
// // // // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // // // //           placeholder="Detailed description (optional)"
// // // // // // //           rows={3}
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // // // //         <select
// // // // // // //           value={formData.content_type}
// // // // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //           required
// // // // // // //         >
// // // // // // //           <option value="text">Text Only</option>
// // // // // // //           <option value="image">Image</option>
// // // // // // //           <option value="video">Video</option>
// // // // // // //         </select>
// // // // // // //       </div>

// // // // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">
// // // // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // // // //           </label>
// // // // // // //           <MediaUpload
// // // // // // //             token={token}
// // // // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // // // //             currentUrl={formData.content_url}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // //         {formData.content_type === "text" && (
// // // // // // //           <div className="space-y-2">
// // // // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // // // //             <Input
// // // // // // //               type="url"
// // // // // // //               value={formData.content_url}
// // // // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // // // //               placeholder="https://example.com"
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         )}

// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // // // //           <Input
// // // // // // //             type="url"
// // // // // // //             value={formData.redirect_url}
// // // // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // // // //             placeholder="https://example.com"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // // // //         <Input
// // // // // // //           value={formData.tags}
// // // // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // // // //           placeholder="tag1, tag2, tag3"
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             step="any"
// // // // // // //             value={formData.latitude}
// // // // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // // // //             placeholder="e.g., 40.7128"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             step="any"
// // // // // // //             value={formData.longitude}
// // // // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // // // //             placeholder="e.g., -74.0060"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_active}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Active</span>
// // // // // // //         </label>
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_featured}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Featured</span>
// // // // // // //         </label>
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_breaking}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Breaking</span>
// // // // // // //         </label>
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Priority</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             min="0"
// // // // // // //             max="10"
// // // // // // //             step="0.5"
// // // // // // //             value={formData.priority_score}
// // // // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="flex gap-2 pt-4">
// // // // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // // // //           Preview
// // // // // // //         </Button>
// // // // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // // // //         </Button>
// // // // // // //       </div>

// // // // // // //       <ContentPreviewModal
// // // // // // //         open={showPreview}
// // // // // // //         onClose={() => setShowPreview(false)}
// // // // // // //         data={{
// // // // // // //           type: "news",
// // // // // // //           title: formData.title,
// // // // // // //           short_description: formData.short_description,
// // // // // // //           content_url: formData.content_url,
// // // // // // //           content_type: formData.content_type,
// // // // // // //           category: formData.category,
// // // // // // //           is_breaking: formData.is_breaking,
// // // // // // //           is_featured: formData.is_featured,
// // // // // // //         }}
// // // // // // //       />
// // // // // // //     </form>
// // // // // // //   )
// // // // // // // }

// // // // // // "use client"

// // // // // // import { useEffect } from "react"
// // // // // // import { useState } from "react"
// // // // // // import type React from "react"
// // // // // // import { Button } from "@/components/ui/button"
// // // // // // import { Input } from "@/components/ui/input"
// // // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // // import MediaUpload from "./media-upload"
// // // // // // import ContentPreviewModal from "./content-preview-modal"

// // // // // // const API_BASE = "https://api.clicknbit.in"

// // // // // // interface NewsFormProps {
// // // // // //   token: string
// // // // // //   onSuccess: () => void
// // // // // //   editNews?: {
// // // // // //     news_id: string
// // // // // //     type_id: number
// // // // // //     title: string
// // // // // //     short_description: string
// // // // // //     long_description: string
// // // // // //     content_url: string
// // // // // //     content_type: string
// // // // // //     redirect_url: string
// // // // // //     tags: string[]
// // // // // //     category: string
// // // // // //     latitude: string
// // // // // //     longitude: string
// // // // // //     is_active: boolean
// // // // // //     is_featured: boolean
// // // // // //     is_breaking: boolean
// // // // // //     priority_score: number
// // // // // //   } | null
// // // // // // }

// // // // // // interface NewsType {
// // // // // //   type_id: number
// // // // // //   name: string
// // // // // //   description: string
// // // // // // }

// // // // // // interface Category {
// // // // // //   id: number
// // // // // //   category_name: string
// // // // // //   image: string
// // // // // // }

// // // // // // const countWords = (text: string): number => {
// // // // // //   return text
// // // // // //     .trim()
// // // // // //     .split(/\s+/)
// // // // // //     .filter((word) => word.length > 0).length
// // // // // // }

// // // // // // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// // // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // // //   const [loading, setLoading] = useState(false)
// // // // // //   const [error, setError] = useState("")
// // // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     type_id: editNews?.type_id.toString() || "",
// // // // // //     title: editNews?.title || "",
// // // // // //     short_description: editNews?.short_description || "",
// // // // // //     long_description: editNews?.long_description || "",
// // // // // //     content_url: editNews?.content_url || "",
// // // // // //     content_type: editNews?.content_type || "text",
// // // // // //     redirect_url: editNews?.redirect_url || "",
// // // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // // //     category: editNews?.category || "",
// // // // // //     latitude: editNews?.latitude || "",
// // // // // //     longitude: editNews?.longitude || "",
// // // // // //     is_active: editNews?.is_active ?? true,
// // // // // //     is_featured: editNews?.is_featured ?? false,
// // // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // // //     priority_score: editNews?.priority_score || 0,
// // // // // //   })
// // // // // //   const [showPreview, setShowPreview] = useState(false)
// // // // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// // // // // //   useEffect(() => {
// // // // // //     const loadDraft = async () => {
// // // // // //       if (editNews) {
// // // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // // //         setIsLoadingDraft(false)
// // // // // //         return
// // // // // //       }

// // // // // //       try {
// // // // // //         console.log("[v0] Loading draft from API...")
// // // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // //         })

// // // // // //         console.log("[v0] Draft load response status:", response.status)

// // // // // //         if (response.ok) {
// // // // // //           const data = await response.json()
// // // // // //           console.log("[v0] Draft data received:", data)

// // // // // //           const draft = data?.data?.[0] || data
// // // // // //           console.log("[v0] Extracted draft:", draft)

// // // // // //           if (draft && draft.title) {
// // // // // //             console.log("[v0] Restoring draft to form")
// // // // // //             setFormData({
// // // // // //               type_id: draft.type_id?.toString() || "",
// // // // // //               title: draft.title || "",
// // // // // //               short_description: draft.short_description || "",
// // // // // //               long_description: draft.long_description || "",
// // // // // //               content_url: draft.content_url || "",
// // // // // //               content_type: draft.content_type || "text",
// // // // // //               redirect_url: draft.redirect_url || "",
// // // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // // //               category: draft.category || "",
// // // // // //               latitude: draft.latitude || "",
// // // // // //               longitude: draft.longitude || "",
// // // // // //               is_active: draft.is_active ?? true,
// // // // // //               is_featured: draft.is_featured ?? false,
// // // // // //               is_breaking: draft.is_breaking ?? false,
// // // // // //               priority_score: draft.priority_score || 0,
// // // // // //             })
// // // // // //             setDraftRestored(true)
// // // // // //             console.log("[v0] Draft restored successfully")
// // // // // //           } else {
// // // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // // //           }
// // // // // //         }
// // // // // //       } catch (err) {
// // // // // //         console.error("[v0] Failed to load draft:", err)
// // // // // //       } finally {
// // // // // //         setIsLoadingDraft(false)
// // // // // //       }
// // // // // //     }

// // // // // //     loadDraft()
// // // // // //   }, [token, editNews])

// // // // // //   // Effect to handle content_type from editNews
// // // // // //   useEffect(() => {
// // // // // //     if (editNews && !initialContentTypeSet) {
// // // // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)

// // // // // //       // Auto-select content_type based on editNews
// // // // // //       if (editNews.content_type) {
// // // // // //         setFormData(prev => ({
// // // // // //           ...prev,
// // // // // //           content_type: editNews.content_type
// // // // // //         }))
// // // // // //         setInitialContentTypeSet(true)
// // // // // //       }
// // // // // //     }
// // // // // //   }, [editNews, initialContentTypeSet])

// // // // // //   const autosave = async (data: typeof formData) => {
// // // // // //     if (editNews) {
// // // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // // //       return
// // // // // //     }

// // // // // //     console.log("[v0] Autosave triggered")
// // // // // //     console.log("[v0] Current form data:", data)

// // // // // //     try {
// // // // // //       let geoPoint = null
// // // // // //       if (data.latitude && data.longitude) {
// // // // // //         const lat = Number.parseFloat(data.latitude)
// // // // // //         const lon = Number.parseFloat(data.longitude)
// // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // //         }
// // // // // //       }

// // // // // //       const payload = {
// // // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // // //         title: data.title,
// // // // // //         short_description: data.short_description,
// // // // // //         long_description: data.long_description,
// // // // // //         content_url: data.content_url,
// // // // // //         content_type: data.content_type,
// // // // // //         redirect_url: data.redirect_url,
// // // // // //         tags: data.tags
// // // // // //           .split(",")
// // // // // //           .map((t) => t.trim())
// // // // // //           .filter((t) => t),
// // // // // //         category: data.category,
// // // // // //         geo_point: geoPoint,
// // // // // //         is_active: data.is_active,
// // // // // //         is_featured: data.is_featured,
// // // // // //         is_breaking: data.is_breaking,
// // // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // // //       }

// // // // // //       console.log("[v0] Checking if draft exists...")
// // // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // //       })

// // // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // // //       console.log("[v0] Full check data:", checkData)

// // // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // // //       console.log(
// // // // // //         "[v0] Draft exists:",
// // // // // //         !!draftExists,
// // // // // //         "- news_id:",
// // // // // //         draftRecord?.news_id,
// // // // // //         "admin_id:",
// // // // // //         draftRecord?.admin_id,
// // // // // //       )

// // // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // // //       console.log("[v0] Using method:", method)
// // // // // //       console.log("[v0] Autosave payload:", payload)

// // // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //         method,
// // // // // //         headers: {
// // // // // //           "Content-Type": "application/json",
// // // // // //           Authorization: `Bearer ${token}`,
// // // // // //         },
// // // // // //         body: JSON.stringify(payload),
// // // // // //       })

// // // // // //       console.log("[v0] Autosave response status:", response.status)

// // // // // //       if (response.ok) {
// // // // // //         const result = await response.json()
// // // // // //         console.log("[v0] Autosave successful:", result)
// // // // // //       } else {
// // // // // //         const errorText = await response.text()
// // // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("[v0] Autosave error:", err)
// // // // // //     }
// // // // // //   }

// // // // // //   useEffect(() => {
// // // // // //     if (isLoadingDraft || editNews) {
// // // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // // //       return
// // // // // //     }

// // // // // //     console.log("[v0] Form data changed, setting up autosave timer")

// // // // // //     const timer = setTimeout(() => {
// // // // // //       console.log("[v0] Autosave timer fired")
// // // // // //       autosave(formData)
// // // // // //     }, 1000)

// // // // // //     return () => {
// // // // // //       clearTimeout(timer)
// // // // // //     }
// // // // // //   }, [formData, isLoadingDraft, editNews])

// // // // // //   useEffect(() => {
// // // // // //     if (editNews) {
// // // // // //       console.log("[v0] Setting editNews data to form")
// // // // // //       setFormData({
// // // // // //         type_id: editNews.type_id.toString(),
// // // // // //         title: editNews.title,
// // // // // //         short_description: editNews.short_description,
// // // // // //         long_description: editNews.long_description,
// // // // // //         content_url: editNews.content_url,
// // // // // //         content_type: editNews.content_type, // This should already be set correctly
// // // // // //         redirect_url: editNews.redirect_url,
// // // // // //         tags: editNews.tags.join(", "),
// // // // // //         category: editNews.category,
// // // // // //         latitude: editNews.latitude,
// // // // // //         longitude: editNews.longitude,
// // // // // //         is_active: editNews.is_active,
// // // // // //         is_featured: editNews.is_featured,
// // // // // //         is_breaking: editNews.is_breaking,
// // // // // //         priority_score: editNews.priority_score,
// // // // // //       })
// // // // // //     }
// // // // // //   }, [editNews])

// // // // // //   useEffect(() => {
// // // // // //     const fetchNewsTypes = async () => {
// // // // // //       try {
// // // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // //         })
// // // // // //         const data = await response.json()
// // // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // // //       } catch (err) {
// // // // // //         console.error("Failed to fetch news types:", err)
// // // // // //       }
// // // // // //     }

// // // // // //     const fetchCategories = async () => {
// // // // // //       try {
// // // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // // //         const data = await response.json()
// // // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // // //       } catch (err) {
// // // // // //         console.error("Failed to fetch categories:", err)
// // // // // //       }
// // // // // //     }

// // // // // //     fetchNewsTypes()
// // // // // //     fetchCategories()
// // // // // //   }, [token])

// // // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault()
// // // // // //     setError("")
// // // // // //     setLoading(true)

// // // // // //     try {
// // // // // //       if (!formData.type_id) {
// // // // // //         throw new Error("Format ID is required")
// // // // // //       }

// // // // // //       if (!formData.title.trim()) {
// // // // // //         throw new Error("Title is required")
// // // // // //       }

// // // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // // //         throw new Error("Media is required")
// // // // // //       }

// // // // // //       let geoPoint = null
// // // // // //       if (formData.latitude && formData.longitude) {
// // // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // //         }
// // // // // //       }

// // // // // //       const payload = {
// // // // // //         ...formData,
// // // // // //         type_id: Number.parseInt(formData.type_id),
// // // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // // //         geo_point: geoPoint,
// // // // // //       }

// // // // // //       delete (payload as any).latitude
// // // // // //       delete (payload as any).longitude

// // // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// // // // // //       const method = editNews ? "PUT" : "POST"

// // // // // //       console.log("[v0] Submitting news with method:", method)
// // // // // //       console.log("[v0] Submission payload:", payload)

// // // // // //       const response = await fetch(url, {
// // // // // //         method,
// // // // // //         headers: {
// // // // // //           "Content-Type": "application/json",
// // // // // //           Authorization: `Bearer ${token}`,
// // // // // //         },
// // // // // //         body: JSON.stringify(payload),
// // // // // //       })

// // // // // //       console.log("[v0] Submission response status:", response.status)

// // // // // //       if (!response.ok) {
// // // // // //         const data = await response.json()
// // // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // // //       }

// // // // // //       if (!editNews) {
// // // // // //         console.log("[v0] Deleting autosave draft...")
// // // // // //         try {
// // // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //             method: "DELETE",
// // // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // // //           })
// // // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // // //         } catch (err) {
// // // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // // //         }
// // // // // //       }

// // // // // //       console.log("[v0] News submission successful")
// // // // // //       onSuccess()
// // // // // //     } catch (err) {
// // // // // //       console.error("[v0] Submission error:", err)
// // // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // // //     } finally {
// // // // // //       setLoading(false)
// // // // // //     }
// // // // // //   }

// // // // // //   const titleWordCount = countWords(formData.title)
// // // // // //   const shortDescWordCount = countWords(formData.short_description)

// // // // // //   if (isLoadingDraft) {
// // // // // //     return (
// // // // // //       <div className="flex items-center justify-center p-8">
// // // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // // //       </div>
// // // // // //     )
// // // // // //   }

// // // // // //   return (
// // // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // // //       {error && (
// // // // // //         <Alert variant="destructive">
// // // // // //           <AlertDescription>{error}</AlertDescription>
// // // // // //         </Alert>
// // // // // //       )}

// // // // // //       {draftRestored && !editNews && (
// // // // // //         <Alert>
// // // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // // //         </Alert>
// // // // // //       )}

// // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // // //           <select
// // // // // //             value={formData.type_id}
// // // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //             required
// // // // // //           >
// // // // // //             <option value="">Select a type</option>
// // // // // //             {newsTypes.map((type) => (
// // // // // //               <option key={type.type_id} value={type.type_id}>
// // // // // //                 {type.name}
// // // // // //               </option>
// // // // // //             ))}
// // // // // //           </select>
// // // // // //         </div>

// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Category *</label>
// // // // // //           <select
// // // // // //             value={formData.category}
// // // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //             required
// // // // // //           >
// // // // // //             <option value="">Select a category</option>
// // // // // //             {categories
// // // // // //               .filter((cat) => cat?.category_name)
// // // // // //               .map((cat) => (
// // // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //           </select>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // //           <span>Title *</span>
// // // // // //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// // // // // //         </label>
// // // // // //         <Input
// // // // // //           value={formData.title}
// // // // // //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // //           placeholder="News headline"
// // // // // //           required
// // // // // //         />
// // // // // //       </div>

// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // //           <span>Short Description *</span>
// // // // // //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// // // // // //         </label>
// // // // // //         <Textarea
// // // // // //           value={formData.short_description}
// // // // // //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// // // // // //           placeholder="Brief summary"
// // // // // //           rows={2}
// // // // // //           required
// // // // // //         />
// // // // // //       </div>

// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // // //         <Textarea
// // // // // //           value={formData.long_description}
// // // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // // //           placeholder="Detailed description (optional)"
// // // // // //           rows={3}
// // // // // //         />
// // // // // //       </div>

// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // // //         <select
// // // // // //           value={formData.content_type}
// // // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //           required
// // // // // //         >
// // // // // //           <option value="text">Text Only</option>
// // // // // //           <option value="image">Image</option>
// // // // // //           <option value="video">Video</option>
// // // // // //         </select>
// // // // // //         {editNews && (
// // // // // //           <p className="text-xs text-muted-foreground mt-1">
// // // // // //             Current type: {formData.content_type}
// // // // // //             {formData.content_type === "image" && " (Image)"}
// // // // // //             {formData.content_type === "video" && " (Video)"}
// // // // // //             {formData.content_type === "text" && " (Text Only)"}
// // // // // //           </p>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">
// // // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // // //           </label>
// // // // // //           <MediaUpload
// // // // // //             token={token}
// // // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // // //             currentUrl={formData.content_url}
// // // // // //           />
// // // // // //         </div>
// // // // // //       )}

// // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // //         {formData.content_type === "text" && (
// // // // // //           <div className="space-y-2">
// // // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // // //             <Input
// // // // // //               type="url"
// // // // // //               value={formData.content_url}
// // // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // // //               placeholder="https://example.com"
// // // // // //             />
// // // // // //           </div>
// // // // // //         )}

// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // // //           <Input
// // // // // //             type="url"
// // // // // //             value={formData.redirect_url}
// // // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // // //             placeholder="https://example.com"
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // // //         <Input
// // // // // //           value={formData.tags}
// // // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // // //           placeholder="tag1, tag2, tag3"
// // // // // //         />
// // // // // //       </div>

// // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             step="any"
// // // // // //             value={formData.latitude}
// // // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // // //             placeholder="e.g., 40.7128"
// // // // // //           />
// // // // // //         </div>
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             step="any"
// // // // // //             value={formData.longitude}
// // // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // // //             placeholder="e.g., -74.0060"
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_active}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Active</span>
// // // // // //         </label>
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_featured}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Featured</span>
// // // // // //         </label>
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_breaking}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Breaking</span>
// // // // // //         </label>
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Priority</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             min="0"
// // // // // //             max="10"
// // // // // //             step="0.5"
// // // // // //             value={formData.priority_score}
// // // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div className="flex gap-2 pt-4">
// // // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // // //           Preview
// // // // // //         </Button>
// // // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // // //         </Button>
// // // // // //       </div>

// // // // // //       <ContentPreviewModal
// // // // // //         open={showPreview}
// // // // // //         onClose={() => setShowPreview(false)}
// // // // // //         data={{
// // // // // //           type: "news",
// // // // // //           title: formData.title,
// // // // // //           short_description: formData.short_description,
// // // // // //           content_url: formData.content_url,
// // // // // //           content_type: formData.content_type,
// // // // // //           category: formData.category,
// // // // // //           is_breaking: formData.is_breaking,
// // // // // //           is_featured: formData.is_featured,
// // // // // //         }}
// // // // // //       />
// // // // // //     </form>
// // // // // //   )
// // // // // // }




// // // // // "use client"

// // // // // import { useEffect } from "react"
// // // // // import { useState } from "react"
// // // // // import type React from "react"
// // // // // import { Button } from "@/components/ui/button"
// // // // // import { Input } from "@/components/ui/input"
// // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // import MediaUpload from "./media-upload"
// // // // // import ContentPreviewModal from "./content-preview-modal"

// // // // // const API_BASE = "https://api.clicknbit.in"

// // // // // interface NewsFormProps {
// // // // //   token: string
// // // // //   onSuccess: () => void
// // // // //   editNews?: {
// // // // //     news_id: string
// // // // //     type_id: number
// // // // //     title: string
// // // // //     short_description: string
// // // // //     long_description: string
// // // // //     content_url: string
// // // // //     content_type: string
// // // // //     redirect_url: string
// // // // //     tags: string[]
// // // // //     category: string
// // // // //     latitude: string
// // // // //     longitude: string
// // // // //     is_active: boolean
// // // // //     is_featured: boolean
// // // // //     is_breaking: boolean
// // // // //     priority_score: number
// // // // //   } | null
// // // // //   titleMaxLength?: number
// // // // //   shortDescriptionMaxLength?: number
// // // // // }

// // // // // interface NewsType {
// // // // //   type_id: number
// // // // //   name: string
// // // // //   description: string
// // // // // }

// // // // // interface Category {
// // // // //   id: number
// // // // //   category_name: string
// // // // //   image: string
// // // // // }

// // // // // const countWords = (text: string): number => {
// // // // //   return text
// // // // //     .trim()
// // // // //     .split(/\s+/)
// // // // //     .filter((word) => word.length > 0).length
// // // // // }

// // // // // export default function NewsForm({ 
// // // // //   token, 
// // // // //   onSuccess, 
// // // // //   editNews = null,
// // // // //   titleMaxLength = 70,
// // // // //   shortDescriptionMaxLength = 123
// // // // // }: NewsFormProps) {
// // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // //   const [loading, setLoading] = useState(false)
// // // // //   const [error, setError] = useState("")
// // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // //   const [formData, setFormData] = useState({
// // // // //     type_id: editNews?.type_id.toString() || "",
// // // // //     title: editNews?.title || "",
// // // // //     short_description: editNews?.short_description || "",
// // // // //     long_description: editNews?.long_description || "",
// // // // //     content_url: editNews?.content_url || "",
// // // // //     content_type: editNews?.content_type || "text",
// // // // //     redirect_url: editNews?.redirect_url || "",
// // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // //     category: editNews?.category || "",
// // // // //     latitude: editNews?.latitude || "",
// // // // //     longitude: editNews?.longitude || "",
// // // // //     is_active: editNews?.is_active ?? true,
// // // // //     is_featured: editNews?.is_featured ?? false,
// // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // //     priority_score: editNews?.priority_score || 0,
// // // // //   })
// // // // //   const [showPreview, setShowPreview] = useState(false)
// // // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// // // // //   useEffect(() => {
// // // // //     const loadDraft = async () => {
// // // // //       if (editNews) {
// // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // //         setIsLoadingDraft(false)
// // // // //         return
// // // // //       }

// // // // //       try {
// // // // //         console.log("[v0] Loading draft from API...")
// // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         })

// // // // //         console.log("[v0] Draft load response status:", response.status)

// // // // //         if (response.ok) {
// // // // //           const data = await response.json()
// // // // //           console.log("[v0] Draft data received:", data)

// // // // //           const draft = data?.data?.[0] || data
// // // // //           console.log("[v0] Extracted draft:", draft)

// // // // //           if (draft && draft.title) {
// // // // //             console.log("[v0] Restoring draft to form")
// // // // //             setFormData({
// // // // //               type_id: draft.type_id?.toString() || "",
// // // // //               title: draft.title || "",
// // // // //               short_description: draft.short_description || "",
// // // // //               long_description: draft.long_description || "",
// // // // //               content_url: draft.content_url || "",
// // // // //               content_type: draft.content_type || "text",
// // // // //               redirect_url: draft.redirect_url || "",
// // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // //               category: draft.category || "",
// // // // //               latitude: draft.latitude || "",
// // // // //               longitude: draft.longitude || "",
// // // // //               is_active: draft.is_active ?? true,
// // // // //               is_featured: draft.is_featured ?? false,
// // // // //               is_breaking: draft.is_breaking ?? false,
// // // // //               priority_score: draft.priority_score || 0,
// // // // //             })
// // // // //             setDraftRestored(true)
// // // // //             console.log("[v0] Draft restored successfully")
// // // // //           } else {
// // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // //           }
// // // // //         }
// // // // //       } catch (err) {
// // // // //         console.error("[v0] Failed to load draft:", err)
// // // // //       } finally {
// // // // //         setIsLoadingDraft(false)
// // // // //       }
// // // // //     }

// // // // //     loadDraft()
// // // // //   }, [token, editNews])

// // // // //   // Effect to handle content_type from editNews
// // // // //   useEffect(() => {
// // // // //     if (editNews && !initialContentTypeSet) {
// // // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)

// // // // //       // Auto-select content_type based on editNews
// // // // //       if (editNews.content_type) {
// // // // //         setFormData(prev => ({
// // // // //           ...prev,
// // // // //           content_type: editNews.content_type
// // // // //         }))
// // // // //         setInitialContentTypeSet(true)
// // // // //       }
// // // // //     }
// // // // //   }, [editNews, initialContentTypeSet])

// // // // //   const autosave = async (data: typeof formData) => {
// // // // //     if (editNews) {
// // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // //       return
// // // // //     }

// // // // //     console.log("[v0] Autosave triggered")
// // // // //     console.log("[v0] Current form data:", data)

// // // // //     try {
// // // // //       let geoPoint = null
// // // // //       if (data.latitude && data.longitude) {
// // // // //         const lat = Number.parseFloat(data.latitude)
// // // // //         const lon = Number.parseFloat(data.longitude)
// // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // //         }
// // // // //       }

// // // // //       const payload = {
// // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // //         title: data.title,
// // // // //         short_description: data.short_description,
// // // // //         long_description: data.long_description,
// // // // //         content_url: data.content_url,
// // // // //         content_type: data.content_type,
// // // // //         redirect_url: data.redirect_url,
// // // // //         tags: data.tags
// // // // //           .split(",")
// // // // //           .map((t) => t.trim())
// // // // //           .filter((t) => t),
// // // // //         category: data.category,
// // // // //         geo_point: geoPoint,
// // // // //         is_active: data.is_active,
// // // // //         is_featured: data.is_featured,
// // // // //         is_breaking: data.is_breaking,
// // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // //       }

// // // // //       console.log("[v0] Checking if draft exists...")
// // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // //       })

// // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // //       console.log("[v0] Full check data:", checkData)

// // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // //       console.log(
// // // // //         "[v0] Draft exists:",
// // // // //         !!draftExists,
// // // // //         "- news_id:",
// // // // //         draftRecord?.news_id,
// // // // //         "admin_id:",
// // // // //         draftRecord?.admin_id,
// // // // //       )

// // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // //       console.log("[v0] Using method:", method)
// // // // //       console.log("[v0] Autosave payload:", payload)

// // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //         method,
// // // // //         headers: {
// // // // //           "Content-Type": "application/json",
// // // // //           Authorization: `Bearer ${token}`,
// // // // //         },
// // // // //         body: JSON.stringify(payload),
// // // // //       })

// // // // //       console.log("[v0] Autosave response status:", response.status)

// // // // //       if (response.ok) {
// // // // //         const result = await response.json()
// // // // //         console.log("[v0] Autosave successful:", result)
// // // // //       } else {
// // // // //         const errorText = await response.text()
// // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.error("[v0] Autosave error:", err)
// // // // //     }
// // // // //   }

// // // // //   useEffect(() => {
// // // // //     if (isLoadingDraft || editNews) {
// // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // //       return
// // // // //     }

// // // // //     console.log("[v0] Form data changed, setting up autosave timer")

// // // // //     const timer = setTimeout(() => {
// // // // //       console.log("[v0] Autosave timer fired")
// // // // //       autosave(formData)
// // // // //     }, 1000)

// // // // //     return () => {
// // // // //       clearTimeout(timer)
// // // // //     }
// // // // //   }, [formData, isLoadingDraft, editNews])

// // // // //   useEffect(() => {
// // // // //     if (editNews) {
// // // // //       console.log("[v0] Setting editNews data to form")
// // // // //       setFormData({
// // // // //         type_id: editNews.type_id.toString(),
// // // // //         title: editNews.title.substring(0, titleMaxLength), // Ensure it doesn't exceed limit
// // // // //         short_description: editNews.short_description.substring(0, shortDescriptionMaxLength), // Ensure it doesn't exceed limit
// // // // //         long_description: editNews.long_description,
// // // // //         content_url: editNews.content_url,
// // // // //         content_type: editNews.content_type, // This should already be set correctly
// // // // //         redirect_url: editNews.redirect_url,
// // // // //         tags: editNews.tags.join(", "),
// // // // //         category: editNews.category,
// // // // //         latitude: editNews.latitude,
// // // // //         longitude: editNews.longitude,
// // // // //         is_active: editNews.is_active,
// // // // //         is_featured: editNews.is_featured,
// // // // //         is_breaking: editNews.is_breaking,
// // // // //         priority_score: editNews.priority_score,
// // // // //       })
// // // // //     }
// // // // //   }, [editNews, titleMaxLength, shortDescriptionMaxLength])

// // // // //   useEffect(() => {
// // // // //     const fetchNewsTypes = async () => {
// // // // //       try {
// // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         })
// // // // //         const data = await response.json()
// // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // //       } catch (err) {
// // // // //         console.error("Failed to fetch news types:", err)
// // // // //       }
// // // // //     }

// // // // //     const fetchCategories = async () => {
// // // // //       try {
// // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // //         const data = await response.json()
// // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // //       } catch (err) {
// // // // //         console.error("Failed to fetch categories:", err)
// // // // //       }
// // // // //     }

// // // // //     fetchNewsTypes()
// // // // //     fetchCategories()
// // // // //   }, [token])

// // // // //   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // //     const value = e.target.value
// // // // //     if (value.length <= titleMaxLength) {
// // // // //       setFormData({ ...formData, title: value })
// // // // //     }
// // // // //   }

// // // // //   const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
// // // // //     const value = e.target.value
// // // // //     if (value.length <= shortDescriptionMaxLength) {
// // // // //       setFormData({ ...formData, short_description: value })
// // // // //     }
// // // // //   }

// // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault()
// // // // //     setError("")
// // // // //     setLoading(true)

// // // // //     try {
// // // // //       if (!formData.type_id) {
// // // // //         throw new Error("Format ID is required")
// // // // //       }

// // // // //       if (!formData.title.trim()) {
// // // // //         throw new Error("Title is required")
// // // // //       }

// // // // //       // Validate title length
// // // // //       if (formData.title.length > titleMaxLength) {
// // // // //         throw new Error(`Title must be ${titleMaxLength} characters or less`)
// // // // //       }

// // // // //       // Validate short description length
// // // // //       if (formData.short_description.length > shortDescriptionMaxLength) {
// // // // //         throw new Error(`Short description must be ${shortDescriptionMaxLength} characters or less`)
// // // // //       }

// // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // //         throw new Error("Media is required")
// // // // //       }

// // // // //       let geoPoint = null
// // // // //       if (formData.latitude && formData.longitude) {
// // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // //         }
// // // // //       }

// // // // //       const payload = {
// // // // //         ...formData,
// // // // //         type_id: Number.parseInt(formData.type_id),
// // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // //         geo_point: geoPoint,
// // // // //       }

// // // // //       delete (payload as any).latitude
// // // // //       delete (payload as any).longitude

// // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// // // // //       const method = editNews ? "PUT" : "POST"

// // // // //       console.log("[v0] Submitting news with method:", method)
// // // // //       console.log("[v0] Submission payload:", payload)

// // // // //       const response = await fetch(url, {
// // // // //         method,
// // // // //         headers: {
// // // // //           "Content-Type": "application/json",
// // // // //           Authorization: `Bearer ${token}`,
// // // // //         },
// // // // //         body: JSON.stringify(payload),
// // // // //       })

// // // // //       console.log("[v0] Submission response status:", response.status)

// // // // //       if (!response.ok) {
// // // // //         const data = await response.json()
// // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // //       }

// // // // //       if (!editNews) {
// // // // //         console.log("[v0] Deleting autosave draft...")
// // // // //         try {
// // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //             method: "DELETE",
// // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // //           })
// // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // //         } catch (err) {
// // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // //         }
// // // // //       }

// // // // //       console.log("[v0] News submission successful")
// // // // //       onSuccess()
// // // // //     } catch (err) {
// // // // //       console.error("[v0] Submission error:", err)
// // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // //     } finally {
// // // // //       setLoading(false)
// // // // //     }
// // // // //   }

// // // // //   const titleWordCount = countWords(formData.title)
// // // // //   const shortDescWordCount = countWords(formData.short_description)
// // // // //   const titleCharCount = formData.title.length
// // // // //   const shortDescCharCount = formData.short_description.length

// // // // //   if (isLoadingDraft) {
// // // // //     return (
// // // // //       <div className="flex items-center justify-center p-8">
// // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // //       </div>
// // // // //     )
// // // // //   }

// // // // //   return (
// // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // //       {error && (
// // // // //         <Alert variant="destructive">
// // // // //           <AlertDescription>{error}</AlertDescription>
// // // // //         </Alert>
// // // // //       )}

// // // // //       {draftRestored && !editNews && (
// // // // //         <Alert>
// // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // //         </Alert>
// // // // //       )}

// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // //           <select
// // // // //             value={formData.type_id}
// // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //             required
// // // // //           >
// // // // //             <option value="">Select a type</option>
// // // // //             {newsTypes.map((type) => (
// // // // //               <option key={type.type_id} value={type.type_id}>
// // // // //                 {type.name}
// // // // //               </option>
// // // // //             ))}
// // // // //           </select>
// // // // //         </div>

// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Category *</label>
// // // // //           <select
// // // // //             value={formData.category}
// // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //             required
// // // // //           >
// // // // //             <option value="">Select a category</option>
// // // // //             {categories
// // // // //               .filter((cat) => cat?.category_name)
// // // // //               .map((cat) => (
// // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // //                 </option>
// // // // //               ))}
// // // // //           </select>
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // //           <span>Title *</span>
// // // // //           <span className={`text-xs ${titleCharCount >= titleMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // // //             {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
// // // // //           </span>
// // // // //         </label>
// // // // //         <div className="relative">
// // // // //           <Input
// // // // //             value={formData.title}
// // // // //             onChange={handleTitleChange}
// // // // //             placeholder="News headline"
// // // // //             required
// // // // //             maxLength={titleMaxLength}
// // // // //             className="pr-20"
// // // // //           />
// // // // //           {titleCharCount >= titleMaxLength && (
// // // // //             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // //               <span className="text-xs text-red-500 font-semibold">Max reached</span>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // //           <span>Short Description *</span>
// // // // //           <span className={`text-xs ${shortDescCharCount >= shortDescriptionMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // // //             {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
// // // // //           </span>
// // // // //         </label>
// // // // //         <div className="relative">
// // // // //           <Textarea
// // // // //             value={formData.short_description}
// // // // //             onChange={handleShortDescriptionChange}
// // // // //             placeholder="Brief summary"
// // // // //             rows={2}
// // // // //             required
// // // // //             maxLength={shortDescriptionMaxLength}
// // // // //             className="pr-20 min-h-[80px]"
// // // // //           />
// // // // //           {shortDescCharCount >= shortDescriptionMaxLength && (
// // // // //             <div className="absolute right-3 top-3">
// // // // //               <span className="text-xs text-red-500 font-semibold">Max reached</span>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // //         <Textarea
// // // // //           value={formData.long_description}
// // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // //           placeholder="Detailed description (optional)"
// // // // //           rows={3}
// // // // //         />
// // // // //       </div>

// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // //         <select
// // // // //           value={formData.content_type}
// // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //           required
// // // // //         >
// // // // //           <option value="text">Text Only</option>
// // // // //           <option value="image">Image</option>
// // // // //           <option value="video">Video</option>
// // // // //         </select>
// // // // //         {editNews && (
// // // // //           <p className="text-xs text-muted-foreground mt-1">
// // // // //             Current type: {formData.content_type}
// // // // //             {formData.content_type === "image" && " (Image)"}
// // // // //             {formData.content_type === "video" && " (Video)"}
// // // // //             {formData.content_type === "text" && " (Text Only)"}
// // // // //           </p>
// // // // //         )}
// // // // //       </div>

// // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">
// // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // //           </label>
// // // // //           <MediaUpload
// // // // //             token={token}
// // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // //             currentUrl={formData.content_url}
// // // // //           />
// // // // //         </div>
// // // // //       )}

// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // //         {formData.content_type === "text" && (
// // // // //           <div className="space-y-2">
// // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // //             <Input
// // // // //               type="url"
// // // // //               value={formData.content_url}
// // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // //               placeholder="https://example.com"
// // // // //             />
// // // // //           </div>
// // // // //         )}

// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // //           <Input
// // // // //             type="url"
// // // // //             value={formData.redirect_url}
// // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // //             placeholder="https://example.com"
// // // // //           />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // //         <Input
// // // // //           value={formData.tags}
// // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // //           placeholder="tag1, tag2, tag3"
// // // // //         />
// // // // //       </div>

// // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             step="any"
// // // // //             value={formData.latitude}
// // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // //             placeholder="e.g., 40.7128"
// // // // //           />
// // // // //         </div>
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             step="any"
// // // // //             value={formData.longitude}
// // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // //             placeholder="e.g., -74.0060"
// // // // //           />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_active}
// // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Active</span>
// // // // //         </label>
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_featured}
// // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Featured</span>
// // // // //         </label>
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_breaking}
// // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Breaking</span>
// // // // //         </label>
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Priority</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             min="0"
// // // // //             max="10"
// // // // //             step="0.5"
// // // // //             value={formData.priority_score}
// // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // //           />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="flex gap-2 pt-4">
// // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // //           Preview
// // // // //         </Button>
// // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // //         </Button>
// // // // //       </div>

// // // // //       <ContentPreviewModal
// // // // //         open={showPreview}
// // // // //         onClose={() => setShowPreview(false)}
// // // // //         data={{
// // // // //           type: "news",
// // // // //           title: formData.title,
// // // // //           short_description: formData.short_description,
// // // // //           content_url: formData.content_url,
// // // // //           content_type: formData.content_type,
// // // // //           category: formData.category,
// // // // //           is_breaking: formData.is_breaking,
// // // // //           is_featured: formData.is_featured,
// // // // //         }}
// // // // //       />
// // // // //     </form>
// // // // //   )
// // // // // }







// // // // "use client"

// // // // import { useEffect } from "react"
// // // // import { useState } from "react"
// // // // import type React from "react"
// // // // import { Button } from "@/components/ui/button"
// // // // import { Input } from "@/components/ui/input"
// // // // import { Textarea } from "@/components/ui/textarea"
// // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // import MediaUpload from "./media-upload"
// // // // import ContentPreviewModal from "./content-preview-modal"

// // // // const API_BASE = "https://api.clicknbit.in"

// // // // interface NewsFormProps {
// // // //   token: string
// // // //   onSuccess: () => void
// // // //   editNews?: {
// // // //     news_id: string
// // // //     type_id: number
// // // //     title: string
// // // //     short_description: string
// // // //     long_description: string
// // // //     content_url: string
// // // //     content_type: string
// // // //     redirect_url: string
// // // //     tags: string[]
// // // //     category: string
// // // //     latitude: string
// // // //     longitude: string
// // // //     is_active: boolean
// // // //     is_featured: boolean
// // // //     is_breaking: boolean
// // // //     priority_score: number
// // // //     fullscreen?: boolean
// // // //   } | null
// // // //   titleMaxLength?: number
// // // //   shortDescriptionMaxLength?: number
// // // // }

// // // // interface NewsType {
// // // //   type_id: number
// // // //   name: string
// // // //   description: string
// // // // }

// // // // interface Category {
// // // //   id: number
// // // //   category_name: string
// // // //   image: string
// // // // }

// // // // const countWords = (text: string): number => {
// // // //   return text
// // // //     .trim()
// // // //     .split(/\s+/)
// // // //     .filter((word) => word.length > 0).length
// // // // }

// // // // export default function NewsForm({ 
// // // //   token, 
// // // //   onSuccess, 
// // // //   editNews = null,
// // // //   titleMaxLength = 70,
// // // //   shortDescriptionMaxLength = 123
// // // // }: NewsFormProps) {
// // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // //   const [categories, setCategories] = useState<Category[]>([])
// // // //   const [loading, setLoading] = useState(false)
// // // //   const [error, setError] = useState("")
// // // //   const [warning, setWarning] = useState("")
// // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // //   const [formData, setFormData] = useState({
// // // //     type_id: editNews?.type_id.toString() || "",
// // // //     title: editNews?.title || "",
// // // //     short_description: editNews?.short_description || "",
// // // //     long_description: editNews?.long_description || "",
// // // //     content_url: editNews?.content_url || "",
// // // //     content_type: editNews?.content_type || "text",
// // // //     redirect_url: editNews?.redirect_url || "",
// // // //     tags: editNews?.tags?.join(", ") || "",
// // // //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// // // //     latitude: editNews?.latitude || "",
// // // //     longitude: editNews?.longitude || "",
// // // //     is_active: editNews?.is_active ?? true,
// // // //     is_featured: editNews?.is_featured ?? false,
// // // //     is_breaking: editNews?.is_breaking ?? false,
// // // //     priority_score: editNews?.priority_score || 0,
// // // //     fullscreen: editNews?.fullscreen ?? false,
// // // //   })
// // // //   const [showPreview, setShowPreview] = useState(false)
// // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// // // //   useEffect(() => {
// // // //     const loadDraft = async () => {
// // // //       if (editNews) {
// // // //         console.log("[v0] Editing mode - skipping draft load")
// // // //         setIsLoadingDraft(false)
// // // //         return
// // // //       }

// // // //       try {
// // // //         console.log("[v0] Loading draft from API...")
// // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         })

// // // //         console.log("[v0] Draft load response status:", response.status)

// // // //         if (response.ok) {
// // // //           const data = await response.json()
// // // //           console.log("[v0] Draft data received:", data)

// // // //           const draft = data?.data?.[0] || data
// // // //           console.log("[v0] Extracted draft:", draft)

// // // //           if (draft && draft.title) {
// // // //             console.log("[v0] Restoring draft to form")
// // // //             setFormData({
// // // //               type_id: draft.type_id?.toString() || "",
// // // //               title: draft.title || "",
// // // //               short_description: draft.short_description || "",
// // // //               long_description: draft.long_description || "",
// // // //               content_url: draft.content_url || "",
// // // //               content_type: draft.content_type || "text",
// // // //               redirect_url: draft.redirect_url || "",
// // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // // //               latitude: draft.latitude || "",
// // // //               longitude: draft.longitude || "",
// // // //               is_active: draft.is_active ?? true,
// // // //               is_featured: draft.is_featured ?? false,
// // // //               is_breaking: draft.is_breaking ?? false,
// // // //               priority_score: draft.priority_score || 0,
// // // //               fullscreen: draft.fullscreen ?? false,
// // // //             })
// // // //             setDraftRestored(true)
// // // //             console.log("[v0] Draft restored successfully")
// // // //           } else {
// // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // //           }
// // // //         }
// // // //       } catch (err) {
// // // //         console.error("[v0] Failed to load draft:", err)
// // // //       } finally {
// // // //         setIsLoadingDraft(false)
// // // //       }
// // // //     }

// // // //     loadDraft()
// // // //   }, [token, editNews])

// // // //   // Effect to handle content_type from editNews
// // // //   useEffect(() => {
// // // //     if (editNews && !initialContentTypeSet) {
// // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)

// // // //       // Auto-select content_type based on editNews
// // // //       if (editNews.content_type) {
// // // //         setFormData(prev => ({
// // // //           ...prev,
// // // //           content_type: editNews.content_type
// // // //         }))
// // // //         setInitialContentTypeSet(true)
// // // //       }
// // // //     }
// // // //   }, [editNews, initialContentTypeSet])

// // // //   // Effect to update warnings when title or description changes
// // // //   useEffect(() => {
// // // //     const warnings = []

// // // //     if (formData.title.length > titleMaxLength) {
// // // //       warnings.push(`Title exceeds ${titleMaxLength} characters by ${formData.title.length - titleMaxLength} characters`)
// // // //     }

// // // //     if (formData.short_description.length > shortDescriptionMaxLength) {
// // // //       warnings.push(`Short description exceeds ${shortDescriptionMaxLength} characters by ${formData.short_description.length - shortDescriptionMaxLength} characters`)
// // // //     }

// // // //     if (warnings.length > 0) {
// // // //       setWarning(warnings.join(". "))
// // // //     } else {
// // // //       setWarning("")
// // // //     }
// // // //   }, [formData.title, formData.short_description, titleMaxLength, shortDescriptionMaxLength])

// // // //   const autosave = async (data: typeof formData) => {
// // // //     if (editNews) {
// // // //       console.log("[v0] Editing mode - skipping autosave")
// // // //       return
// // // //     }

// // // //     console.log("[v0] Autosave triggered")
// // // //     console.log("[v0] Current form data:", data)

// // // //     try {
// // // //       let geoPoint = null
// // // //       if (data.latitude && data.longitude) {
// // // //         const lat = Number.parseFloat(data.latitude)
// // // //         const lon = Number.parseFloat(data.longitude)
// // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // //           geoPoint = `POINT(${lon} ${lat})`
// // // //         }
// // // //       }

// // // //       const payload = {
// // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // //         title: data.title,
// // // //         short_description: data.short_description,
// // // //         long_description: data.long_description,
// // // //         content_url: data.content_url,
// // // //         content_type: data.content_type,
// // // //         redirect_url: data.redirect_url,
// // // //         tags: data.tags
// // // //           .split(",")
// // // //           .map((t) => t.trim())
// // // //           .filter((t) => t),
// // // //         category: Array.isArray(data.category) ? data.category : data.category ? [data.category] : [],
// // // //         geo_point: geoPoint,
// // // //         is_active: data.is_active,
// // // //         is_featured: data.is_featured,
// // // //         is_breaking: data.is_breaking,
// // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // //         fullscreen: data.fullscreen,
// // // //       }

// // // //       console.log("[v0] Checking if draft exists...")
// // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //         headers: { Authorization: `Bearer ${token}` },
// // // //       })

// // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // //       console.log("[v0] Full check data:", checkData)

// // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // //       console.log(
// // // //         "[v0] Draft exists:",
// // // //         !!draftExists,
// // // //         "- news_id:",
// // // //         draftRecord?.news_id,
// // // //         "admin_id:",
// // // //         draftRecord?.admin_id,
// // // //       )

// // // //       const method = draftExists ? "PATCH" : "POST"
// // // //       console.log("[v0] Using method:", method)

// // // //       // Helper: decide whether a payload value is meaningful and should override the draft
// // // //       const isMeaningful = (v: any) => {
// // // //         if (v === null || v === undefined) return false
// // // //         if (typeof v === "string") return v.trim() !== ""
// // // //         if (Array.isArray(v)) return v.length > 0
// // // //         // numbers (including 0) and booleans (including false) are meaningful
// // // //         return true
// // // //       }

// // // //       // Build the final payload. For PATCH we merge draft with only the meaningful
// // // //       // values from the current payload to avoid clearing existing draft fields.
// // // //       let finalPayload: any = payload
// // // //       if (method === "PATCH" && draftRecord) {
// // // //         const payloadFiltered: any = {}
// // // //         for (const k of Object.keys(payload)) {
// // // //           if (isMeaningful((payload as any)[k])) {
// // // //             payloadFiltered[k] = (payload as any)[k]
// // // //           }
// // // //         }

// // // //         const merged = { ...draftRecord, ...payloadFiltered }
// // // //         // strip metadata fields that the autosave endpoint doesn't need/won't accept
// // // //         const { news_id, admin_id, created_at, updated_at, expires_at, relevance_expires_at, ...cleaned } = merged
// // // //         finalPayload = cleaned

// // // //         // Also check if the merged payload actually changes anything compared to draft
// // // //         const draftClean: any = {}
// // // //         for (const k of Object.keys(cleaned)) {
// // // //           draftClean[k] = (draftRecord as any)[k]
// // // //         }

// // // //         if (JSON.stringify(draftClean) === JSON.stringify(cleaned)) {
// // // //           console.log('[v0] No meaningful changes detected vs draft — skipping autosave PATCH')
// // // //           return
// // // //         }
// // // //       }

// // // //       console.log("[v0] Autosave payload:", finalPayload)

// // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //         method,
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           Authorization: `Bearer ${token}`,
// // // //         },
// // // //         body: JSON.stringify(finalPayload),
// // // //       })

// // // //       console.log("[v0] Autosave response status:", response.status)

// // // //       if (response.ok) {
// // // //         const result = await response.json()
// // // //         console.log("[v0] Autosave successful:", result)
// // // //       } else {
// // // //         const errorText = await response.text()
// // // //         console.error("[v0] Autosave failed:", errorText)
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("[v0] Autosave error:", err)
// // // //     }
// // // //   }

// // // //   useEffect(() => {
// // // //     if (isLoadingDraft || editNews) {
// // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // //       return
// // // //     }

// // // //     console.log("[v0] Form data changed, setting up autosave timer")

// // // //     const timer = setTimeout(() => {
// // // //       console.log("[v0] Autosave timer fired")
// // // //       autosave(formData)
// // // //     }, 1000)

// // // //     return () => {
// // // //       clearTimeout(timer)
// // // //     }
// // // //   }, [formData, isLoadingDraft, editNews])

// // // //   useEffect(() => {
// // // //     if (editNews) {
// // // //       console.log("[v0] Setting editNews data to form")
// // // //         setFormData({
// // // //         type_id: editNews.type_id.toString(),
// // // //         title: editNews.title,
// // // //         short_description: editNews.short_description,
// // // //         long_description: editNews.long_description,
// // // //         content_url: editNews.content_url,
// // // //         content_type: editNews.content_type,
// // // //         redirect_url: editNews.redirect_url,
// // // //         tags: editNews.tags.join(", "),
// // // //         category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// // // //         latitude: editNews.latitude,
// // // //         longitude: editNews.longitude,
// // // //         is_active: editNews.is_active,
// // // //         is_featured: editNews.is_featured,
// // // //         is_breaking: editNews.is_breaking,
// // // //         priority_score: editNews.priority_score,
// // // //         fullscreen: editNews.fullscreen ?? false,
// // // //       })
// // // //     }
// // // //   }, [editNews])

// // // //   useEffect(() => {
// // // //     const fetchNewsTypes = async () => {
// // // //       try {
// // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         })
// // // //         const data = await response.json()
// // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // //       } catch (err) {
// // // //         console.error("Failed to fetch news types:", err)
// // // //       }
// // // //     }

// // // //     const fetchCategories = async () => {
// // // //       try {
// // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // //         const data = await response.json()
// // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // //       } catch (err) {
// // // //         console.error("Failed to fetch categories:", err)
// // // //       }
// // // //     }

// // // //     fetchNewsTypes()
// // // //     fetchCategories()
// // // //   }, [token])

// // // //   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // //     setFormData({ ...formData, title: e.target.value })
// // // //   }

// // // //   const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
// // // //     setFormData({ ...formData, short_description: e.target.value })
// // // //   }

// // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // //     e.preventDefault()
// // // //     setError("")
// // // //     setLoading(true)

// // // //     try {
// // // //       if (!formData.type_id) {
// // // //         throw new Error("Format ID is required")
// // // //       }

// // // //       if (!formData.title.trim()) {
// // // //         throw new Error("Title is required")
// // // //       }

// // // //       // Don't block submission for length warnings, just show them
// // // //       if (formData.title.length > titleMaxLength) {
// // // //         console.warn(`Title exceeds ${titleMaxLength} characters: ${formData.title.length}`)
// // // //       }

// // // //       if (formData.short_description.length > shortDescriptionMaxLength) {
// // // //         console.warn(`Short description exceeds ${shortDescriptionMaxLength} characters: ${formData.short_description.length}`)
// // // //       }

// // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // //         throw new Error("Media is required")
// // // //       }

// // // //       let geoPoint = null
// // // //       if (formData.latitude && formData.longitude) {
// // // //         const lat = Number.parseFloat(formData.latitude)
// // // //         const lon = Number.parseFloat(formData.longitude)
// // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // //           geoPoint = `POINT(${lon} ${lat})`
// // // //         }
// // // //       }

// // // //       const payload = {
// // // //         ...formData,
// // // //         type_id: Number.parseInt(formData.type_id),
// // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // //         geo_point: geoPoint,
// // // //       }

// // // //       delete (payload as any).latitude
// // // //       delete (payload as any).longitude

// // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// // // //       const method = editNews ? "PUT" : "POST"

// // // //       console.log("[v0] Submitting news with method:", method)
// // // //       console.log("[v0] Submission payload:", payload)

// // // //       const response = await fetch(url, {
// // // //         method,
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           Authorization: `Bearer ${token}`,
// // // //         },
// // // //         body: JSON.stringify(payload),
// // // //       })

// // // //       console.log("[v0] Submission response status:", response.status)

// // // //       if (!response.ok) {
// // // //         const data = await response.json()
// // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // //       }

// // // //       if (!editNews) {
// // // //         console.log("[v0] Deleting autosave draft...")
// // // //         try {
// // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //             method: "DELETE",
// // // //             headers: { Authorization: `Bearer ${token}` },
// // // //           })
// // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // //         } catch (err) {
// // // //           console.error("[v0] Failed to delete draft:", err)
// // // //         }
// // // //       }

// // // //       console.log("[v0] News submission successful")
// // // //       onSuccess()
// // // //     } catch (err) {
// // // //       console.error("[v0] Submission error:", err)
// // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const titleWordCount = countWords(formData.title)
// // // //   const shortDescWordCount = countWords(formData.short_description)
// // // //   const titleCharCount = formData.title.length
// // // //   const shortDescCharCount = formData.short_description.length

// // // //   // if (isLoadingDraft) {
// // // //   //   return (
// // // //   //     <div className="flex items-center justify-center p-8">
// // // //   //       <div className="text-sm text-muted-foreground">Loading...</div>
// // // //   //     </div>
// // // //   //   )
// // // //   // }
// // // //   if (isLoadingDraft) {
// // // //     return (
// // // //       <div className="flex items-center justify-center min-h-screen bg-background">
// // // //         <div className="text-center">
// // // //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// // // //           <p className="text-muted-foreground">Loading...</p>
// // // //         </div>
// // // //       </div>
// // // //     )
// // // //   }

// // // //   return (
// // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // //       {error && (
// // // //         <Alert variant="destructive">
// // // //           <AlertDescription>{error}</AlertDescription>
// // // //         </Alert>
// // // //       )}

// // // //       {/* {warning && (
// // // //         <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
// // // //           <AlertDescription className="text-yellow-800">
// // // //             {warning}
// // // //           </AlertDescription>
// // // //         </Alert>
// // // //       )} */}

// // // //       {draftRestored && !editNews && (
// // // //         <Alert>
// // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // //         </Alert>
// // // //       )}

// // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">News Type *</label>
// // // //           <select
// // // //             value={formData.type_id}
// // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // //             required
// // // //           >
// // // //             <option value="">Select a type</option>
// // // //             {newsTypes.map((type) => (
// // // //               <option key={type.type_id} value={type.type_id}>
// // // //                 {type.name}
// // // //               </option>
// // // //             ))}
// // // //           </select>
// // // //         </div>

// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Category *</label>
// // // //           <select
// // // //             multiple
// // // //             value={formData.category}
// // // //             onChange={(e) => {
// // // //               const vals = Array.from(e.target.selectedOptions).map((o) => o.value).filter((v) => v !== "")
// // // //               setFormData({ ...formData, category: vals })
// // // //             }}
// // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // //             required
// // // //           >
// // // //             {categories
// // // //               .filter((cat) => cat?.category_name)
// // // //               .map((cat) => (
// // // //                 <option key={cat.id} value={cat.category_name}>
// // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // //                 </option>
// // // //               ))}
// // // //           </select>
// // // //         </div>
// // // //       </div>

// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // //           <span>Title *</span>
// // // //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // //             {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
// // // //             {titleCharCount > titleMaxLength && ' (Exceeded)'}
// // // //           </span>
// // // //         </label>
// // // //         <div className="relative">
// // // //           <Input
// // // //             value={formData.title}
// // // //             onChange={handleTitleChange}
// // // //             placeholder="News headline"
// // // //             required
// // // //             className={`pr-20 ${titleCharCount > titleMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
// // // //           />
// // // //           {titleCharCount > titleMaxLength && (
// // // //             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // //               <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // //           <span>Short Description *</span>
// // // //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // //             {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
// // // //             {shortDescCharCount > shortDescriptionMaxLength && ' (Exceeded)'}
// // // //           </span>
// // // //         </label>
// // // //         <div className="relative">
// // // //           <Textarea
// // // //             value={formData.short_description}
// // // //             onChange={handleShortDescriptionChange}
// // // //             placeholder="Brief summary"
// // // //             rows={2}
// // // //             required
// // // //             className={`pr-20 min-h-[80px] ${shortDescCharCount > shortDescriptionMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
// // // //           />
// // // //           {shortDescCharCount > shortDescriptionMaxLength && (
// // // //             <div className="absolute right-3 top-3">
// // // //               <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Long Description</label>
// // // //         <Textarea
// // // //           value={formData.long_description}
// // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // //           placeholder="Detailed description (optional)"
// // // //           rows={3}
// // // //         />
// // // //       </div>

// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Content Type *</label>
// // // //         <select
// // // //           value={formData.content_type}
// // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // //           required
// // // //         >
// // // //           <option value="text">Text Only</option>
// // // //           <option value="image">Image</option>
// // // //           <option value="video">Video</option>
// // // //         </select>
// // // //         {editNews && (
// // // //           <p className="text-xs text-muted-foreground mt-1">
// // // //             Current type: {formData.content_type}
// // // //             {formData.content_type === "image" && " (Image)"}
// // // //             {formData.content_type === "video" && " (Video)"}
// // // //             {formData.content_type === "text" && " (Text Only)"}
// // // //           </p>
// // // //         )}
// // // //       </div>

// // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">
// // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // //           </label>
// // // //           <MediaUpload
// // // //             token={token}
// // // //             mediaType={formData.content_type as "image" | "video"}
// // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // //             currentUrl={formData.content_url}
// // // //           />
// // // //         </div>
// // // //       )}

// // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //         {formData.content_type === "text" && (
// // // //           <div className="space-y-2">
// // // //             <label className="text-sm font-medium">Content URL</label>
// // // //             <Input
// // // //               type="url"
// // // //               value={formData.content_url}
// // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // //               placeholder="https://example.com"
// // // //             />
// // // //           </div>
// // // //         )}

// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // //           <Input
// // // //             type="url"
// // // //             value={formData.redirect_url}
// // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // //             placeholder="https://example.com"
// // // //           />
// // // //         </div>
// // // //       </div>

// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // //         <Input
// // // //           value={formData.tags}
// // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // //           placeholder="tag1, tag2, tag3"
// // // //         />
// // // //       </div>

// // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Latitude</label>
// // // //           <Input
// // // //             type="number"
// // // //             step="any"
// // // //             value={formData.latitude}
// // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // //             placeholder="e.g., 40.7128"
// // // //           />
// // // //         </div>
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Longitude</label>
// // // //           <Input
// // // //             type="number"
// // // //             step="any"
// // // //             value={formData.longitude}
// // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // //             placeholder="e.g., -74.0060"
// // // //           />
// // // //         </div>
// // // //       </div>

// // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_active}
// // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Active</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_featured}
// // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Featured</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_breaking}
// // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Breaking</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.fullscreen}
// // // //             onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Fullscreen</span>
// // // //         </label>
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Priority</label>
// // // //           <Input
// // // //             type="number"
// // // //             min="0"
// // // //             max="10"
// // // //             step="0.5"
// // // //             value={formData.priority_score}
// // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // //           />
// // // //         </div>
// // // //       </div>

// // // //       <div className="flex gap-2 pt-4">
// // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // //           Preview
// // // //         </Button>
// // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // //         </Button>
// // // //       </div>

// // // //       <ContentPreviewModal
// // // //         open={showPreview}
// // // //         onClose={() => setShowPreview(false)}
// // // //         data={{
// // // //           type: "news",
// // // //           title: formData.title,
// // // //           short_description: formData.short_description,
// // // //           content_url: formData.content_url,
// // // //           content_type: formData.content_type,
// // // //           category: formData.category,
// // // //           is_breaking: formData.is_breaking,
// // // //           is_featured: formData.is_featured,
// // // //         }}
// // // //       />
// // // //     </form>
// // // //   )
// // // // }





// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import type React from "react"
// // // import { Button } from "@/components/ui/button"
// // // import { Input } from "@/components/ui/input"
// // // import { Textarea } from "@/components/ui/textarea"
// // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // import MediaUpload from "./media-upload"
// // // import ContentPreviewModal from "./content-preview-modal"
// // // // Import the new components
// // // import DualCropper from "./DualCropper"
// // // import VideoThumbnailPicker from "./VideoThumbnailPicker"
// // // import { getCroppedImage } from "./cropUtils"
// // // const API_BASE = "https://api.clicknbit.in"

// // // // interface NewsFormProps {
// // // //   token: string
// // // //   onSuccess: () => void
// // // //   editNews?: {
// // // //     news_id: string
// // // //     type_id: number
// // // //     title: string
// // // //     short_description: string
// // // //     long_description: string
// // // //     content_url: string
// // // //     content_type: string
// // // //     redirect_url: string
// // // //     tags: string[]
// // // //     category: string
// // // //     latitude: string
// // // //     longitude: string
// // // //     is_active: boolean
// // // //     is_featured: boolean
// // // //     is_breaking: boolean
// // // //     priority_score: number
// // // //     fullscreen?: boolean
// // // //   } | null
// // // //   titleMaxLength?: number
// // // //   shortDescriptionMaxLength?: number
// // // // }
// // // interface NewsFormProps {
// // //   token: string
// // //   onSuccess: () => void
// // //   editNews?: {
// // //     news_id: string
// // //     type_id: number
// // //     title: string
// // //     short_description: string
// // //     long_description: string
// // //     content_url: string
// // //     content_type: string
// // //     redirect_url: string
// // //     tags: string[]
// // //     category: string
// // //     latitude: string
// // //     longitude: string
// // //     is_active: boolean
// // //     is_featured: boolean
// // //     is_breaking: boolean
// // //     priority_score: number
// // //     fullscreen?: boolean
// // //     // FIX: Add these mandatory keys
// // //     vertical_content_url?: string
// // //     square_content_url?: string
// // //     compressed_content_url?: string
// // //   } | null
// // //   titleMaxLength?: number
// // //   shortDescriptionMaxLength?: number
// // // }

// // // interface NewsType {
// // //   type_id: number
// // //   name: string
// // //   description: string
// // // }

// // // interface Category {
// // //   id: number
// // //   category_name: string
// // //   image: string
// // // }

// // // const countWords = (text: string): number => {
// // //   return text.trim().split(/\s+/).filter((word) => word.length > 0).length
// // // }

// // // export default function NewsForm({ 
// // //   token, 
// // //   onSuccess, 
// // //   editNews = null,
// // //   titleMaxLength = 70,
// // //   shortDescriptionMaxLength = 123
// // // }: NewsFormProps) {
// // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // //   const [categories, setCategories] = useState<Category[]>([])
// // //   const [loading, setLoading] = useState(false)
// // //   const [error, setError] = useState("")
// // //   const [warning, setWarning] = useState("")
// // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // //   const [draftRestored, setDraftRestored] = useState(false)

// // //   // --- NEW STATES FOR UPDATED DUAL CROPPING (Vertical & Horizontal) ---
// // //   const [showImageCrop, setShowImageCrop] = useState(false)
// // //   const [showVideoPicker, setShowVideoPicker] = useState(false)
// // //   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)

// // //   const [formData, setFormData] = useState({
// // //     type_id: editNews?.type_id.toString() || "",
// // //     title: editNews?.title || "",
// // //     short_description: editNews?.short_description || "",
// // //     long_description: editNews?.long_description || "",
// // //     content_url: editNews?.content_url || "",
// // //     content_type: editNews?.content_type || "text",
// // //     redirect_url: editNews?.redirect_url || "",
// // //     tags: editNews?.tags?.join(", ") || "",
// // //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// // //     latitude: editNews?.latitude || "",
// // //     longitude: editNews?.longitude || "",
// // //     is_active: editNews?.is_active ?? true,
// // //     is_featured: editNews?.is_featured ?? false,
// // //     is_breaking: editNews?.is_breaking ?? false,
// // //     priority_score: editNews?.priority_score || 0,
// // //     fullscreen: editNews?.fullscreen ?? false,
// // //    vertical_content_url: "",   // 9:16 Original
// // //     square_content_url: "",     // 1:1 Square
// // //     compressed_content_url: "", // 10x10 Compressed
// // //   })

// // //   const [showPreview, setShowPreview] = useState(false)
// // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// // //   // useEffect(() => {
// // //   //   const loadDraft = async () => {
// // //   //     if (editNews) {
// // //   //       setIsLoadingDraft(false)
// // //   //       return
// // //   //     }
// // //   //     try {
// // //   //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //   //         headers: { Authorization: `Bearer ${token}` },
// // //   //       })
// // //   //       if (response.ok) {
// // //   //         const data = await response.json()
// // //   //         const draft = data?.data?.[0] || data
// // //   //         if (draft && draft.title) {
// // //   //           setFormData(prev => ({
// // //   //             ...prev,
// // //   //             ...draft,
// // //   //             type_id: draft.type_id?.toString() || "",
// // //   //             tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // //   //             category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // //   //           }))
// // //   //           setDraftRestored(true)
// // //   //         }
// // //   //       }
// // //   //     } catch (err) {
// // //   //       console.error("Failed to load draft:", err)
// // //   //     } finally {
// // //   //       setIsLoadingDraft(false)
// // //   //     }
// // //   //   }
// // //   //   loadDraft()
// // //   // }, [token, editNews])
// // // // Clear thumbnails if user switches back to "text" mode
// // // // Effect to auto-select "image" if type_id is "1"
// // // useEffect(() => {
// // //   if (formData.type_id === "1") {
// // //     setFormData(prev => ({ ...prev, content_type: "image" }));
// // //   }
// // // }, [formData.type_id]);


// // // useEffect(() => {
// // //     const loadData = async () => {
// // //       if (editNews) {
// // //         setFormData((prev) => ({
// // //           ...prev,
// // //           ...editNews,
// // //           type_id: editNews.type_id.toString(),
// // //           tags: editNews.tags?.join(", ") || "",
// // //           category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// // //           vertical_content_url: (editNews as any).vertical_content_url || editNews.content_url || "",
// // //           square_content_url: (editNews as any).square_content_url || "",
// // //           compressed_content_url: (editNews as any).compressed_content_url || "",
// // //           vertical_thumb: (editNews as any).vertical_content_url || editNews.content_url || "",
// // //           horizontal_thumb: (editNews as any).square_content_url || ""
// // //         }));
// // //         setInitialContentTypeSet(true);
// // //         setIsLoadingDraft(false);
// // //         return;
// // //       }
// // //       try {
// // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         });
// // //         if (response.ok) {
// // //           const data = await response.json();
// // //           const draft = data?.data?.[0] || data;
// // //           if (draft && draft.title) {
// // //             setFormData((prev) => ({
// // //               ...prev,
// // //               ...draft,
// // //               type_id: draft.type_id?.toString() || "",
// // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // //             }));
// // //             setDraftRestored(true);
// // //           }
// // //         }
// // //       } catch (err) {
// // //         console.error("Failed to load draft:", err);
// // //       } finally {
// // //         setIsLoadingDraft(false);
// // //       }
// // //     };
// // //     loadData();
// // //   }, [token, editNews]);

// // // useEffect(() => {
// // //     if (formData.content_type === "text") {
// // //       setFormData(prev => ({
// // //         ...prev,
// // //         vertical_thumb: "",
// // //         horizontal_thumb: "",
// // //         content_url: ""
// // //       }))
// // //     }
// // //   }, [formData.content_type])

// // //   useEffect(() => {
// // //     if (editNews && !initialContentTypeSet) {
// // //       if (editNews.content_type) {
// // //         setFormData(prev => ({ ...prev, content_type: editNews.content_type }))
// // //         setInitialContentTypeSet(true)
// // //       }
// // //     }
// // //   }, [editNews, initialContentTypeSet])

// // //   useEffect(() => {
// // //     const fetchMetadata = async () => {
// // //       try {
// // //         const [typesRes, catsRes] = await Promise.all([
// // //           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
// // //           fetch(`${API_BASE}/api/categories`)
// // //         ])
// // //         const typesData = await typesRes.json()
// // //         const catsData = await catsRes.json()
// // //         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
// // //         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
// // //       } catch (err) {
// // //         console.error("Metadata fetch error:", err)
// // //       }
// // //     }
// // //     fetchMetadata()
// // //   }, [token])

// // //   // // --- UPDATED DUAL MEDIA HANDLERS ---
// // //   // const handleMediaUpload = (url: string) => {
// // //   //   setTempMediaUrl(url)
// // //   //   if (formData.content_type === "image") {
// // //   //     setShowImageCrop(true)
// // //   //   } else if (formData.content_type === "video") {
// // //   //     setShowVideoPicker(true)
// // //   //   }
// // //   // }

// // //   // const onCropComplete = ({ vertical, horizontal }: any) => {
// // //   //   setFormData(prev => ({
// // //   //     ...prev,
// // //   //     content_url: tempMediaUrl || prev.content_url,
// // //   //     vertical_thumb: vertical.url,   // 9:16 URL
// // //   //     horizontal_thumb: horizontal.url // 16:9 URL
// // //   //   }))
// // //   //   setShowImageCrop(false)
// // //   //   setShowVideoPicker(false)
// // //   // }



// // //   // Inside NewsForm.tsx

// // // // const handleMediaUpload = (url: string) => {
// // // //   // url here is the local blob/preview URL from MediaUpload
// // // //   setTempMediaUrl(url);
// // // //   if (formData.content_type === "image") {
// // // //     setShowImageCrop(true);
// // // //   } else if (formData.content_type === "video") {
// // // //     setShowVideoPicker(true);
// // // //   }
// // // // };
// // // const handleMediaUpload = (url: string) => {
// // //   setTempMediaUrl(url);

// // //   // IMMEDIATELY update formData so the video URL is not lost
// // //   setFormData(prev => ({
// // //     ...prev,
// // //     content_url: url 
// // //   }));

// // //   if (formData.content_type === "image") {
// // //     setShowImageCrop(true);
// // //   } else if (formData.content_type === "video") {
// // //     setShowVideoPicker(true);
// // //   }
// // // };

// // // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // // //   setLoading(true);
// // // //   setError("");

// // // //   try {
// // // //     // Generate the 10x10px, 20% quality compressed version from the vertical crop as requested
// // // //     const compressedResult: any = await getCroppedImage(tempMediaUrl!, vertical.pixelCrop, { 
// // // //       maxWidth: 10, 
// // // //       maxHeight: 10, 
// // // //       quality: 0.2 
// // // //     });

// // // //     // Prepare 3 separate uploads with specific folder fields
// // // //     const vFormData = new FormData();
// // // //     vFormData.append("image", vertical.file);
// // // //     vFormData.append("folder", "images/original"); // For vertical

// // // //     const sFormData = new FormData();
// // // //     sFormData.append("image", horizontal.file);
// // // //     sFormData.append("folder", "images/square"); // For square

// // // //     const cFormData = new FormData();
// // // //     cFormData.append("image", compressedResult.file);
// // // //     cFormData.append("folder", "images/compressed"); // For compressed version

// // // //     // Parallel upload to the upload API
// // // //     const [vRes, sRes, cRes] = await Promise.all([
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // // //     ]);

// // // //     if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Image upload failed");

// // // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

// // // //     // Store the exact keys required for the news create/edit API
// // // //     setFormData(prev => ({
// // // //       ...prev,
// // // //       vertical_content_url: vJson.data?.url || vJson.url,
// // // //       square_content_url: sJson.data?.url || sJson.url,
// // // //       compressed_content_url: cJson.data?.url || cJson.url,
// // // //       // Fallback for UI previews
// // // //       vertical_thumb: vJson.data?.url || vJson.url,
// // // //       horizontal_thumb: sJson.data?.url || sJson.url,
// // // //       content_url: prev.content_type === "image" ? (vJson.data?.url || vJson.url) : prev.content_url
// // // //     }));

// // // //   } catch (err) {
// // // //     setError("Failed to process and upload images.");
// // // //   } finally {
// // // //     setLoading(false);
// // // //     setShowImageCrop(false);
// // // //   }
// // // // };

// // // // const handleSubmit = async (e: React.FormEvent) => {
// // // //   e.preventDefault();
// // // //   setLoading(true);

// // // //   try {
// // // //     const geoPoint = formData.latitude && formData.longitude 
// // // //       ? `POINT(${formData.longitude} ${formData.latitude})` 
// // // //       : null;

// // // //     const payload = {
// // // //       ...formData,
// // // //       type_id: Number.parseInt(formData.type_id),
// // // //       vertical_content_url: formData.vertical_content_url,
// // // //       square_content_url: formData.square_content_url,
// // // //       compressed_content_url: formData.compressed_content_url,
// // // //       geo_point: geoPoint,
// // // //       tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// // // //     };

// // // //     const response = await fetch(`${API_BASE}/api/news`, {
// // // //       method: editNews ? "PUT" : "POST",
// // // //       headers: { 
// // // //         "Content-Type": "application/json", 
// // // //         Authorization: `Bearer ${token}` 
// // // //       },
// // // //       body: JSON.stringify(payload), 
// // // //     });

// // // //     if (!response.ok) throw new Error("Submission failed");
// // // //     onSuccess();
// // // //   } catch (err: any) {
// // // //     setError(err.message);
// // // //   } finally {
// // // //     setLoading(false);
// // // //   }
// // // // };

// // // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // // //   setLoading(true);
// // // //   setError("");

// // // //   try {
// // // //     // 1. Generate the 10x10px 20% quality compressed version from the thumbnail
// // // //     const compressedResult: any = await getCroppedImage(tempMediaUrl!, vertical.pixelCrop, { 
// // // //       maxWidth: 10, 
// // // //       maxHeight: 10, 
// // // //       quality: 0.2 
// // // //     });

// // // //     // 2. Prepare folders: original (vertical), square (square), compressed (tiny)
// // // //     const vFormData = new FormData();
// // // //     vFormData.append("image", vertical.file);
// // // //     vFormData.append("folder", "images/original");

// // // //     const sFormData = new FormData();
// // // //     sFormData.append("image", horizontal.file);
// // // //     sFormData.append("folder", "images/square");

// // // //     const cFormData = new FormData();
// // // //     cFormData.append("image", compressedResult.file);
// // // //     cFormData.append("folder", "images/compressed");

// // // //     // 3. Upload all three
// // // //     const [vRes, sRes, cRes] = await Promise.all([
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // // //     ]);

// // // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

// // // //     setFormData(prev => ({
// // // //       ...prev,
// // // //       vertical_content_url: vJson.data?.url || vJson.url,
// // // //       square_content_url: sJson.data?.url || sJson.url,
// // // //       compressed_content_url: cJson.data?.url || cJson.url,
// // // //       // Ensure content_url is never empty for the "Video" type
// // // //       content_url: prev.content_type === "video" ? prev.content_url : (vJson.data?.url || vJson.url)
// // // //     }));

// // // //   } catch (err) {
// // // //     setError("Failed to process thumbnails.");
// // // //   } finally {
// // // //     setLoading(false);
// // // //     setShowImageCrop(false);
// // // //     setShowVideoPicker(false);
// // // //   }
// // // // };


// // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // //   setLoading(true);
// // //   setError("");

// // //   try {
// // //     // FIX: For videos, tempMediaUrl is a video link. 
// // //     // We must use vertical.url (the captured frame image) to generate the 10x10 version.
// // //     const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;

// // //     if (!sourceForCompression) throw new Error("No source found for thumbnail processing");

// // //     // 1. Generate the mandatory 10x10px 20% quality compressed version
// // //     const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, { 
// // //       maxWidth: 10, 
// // //       maxHeight: 10, 
// // //       quality: 0.2 
// // //     });

// // //     // 2. Prepare 3 separate uploads as per senior developer's folder rules
// // //     const vFormData = new FormData();
// // //     vFormData.append("image", vertical.file);
// // //     vFormData.append("folder", "images/original");

// // //     const sFormData = new FormData();
// // //     sFormData.append("image", horizontal.file);
// // //     sFormData.append("folder", "images/square");

// // //     const cFormData = new FormData();
// // //     cFormData.append("image", compressedResult.file);
// // //     cFormData.append("folder", "images/compressed");

// // //     // 3. Parallel upload to the cloud
// // //     const [vRes, sRes, cRes] = await Promise.all([
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // //     ]);

// // //     if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");

// // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

// // //     const vUrl = vJson.data?.url || vJson.url;
// // //     const sUrl = sJson.data?.url || sJson.url;
// // //     const cUrl = cJson.data?.url || cJson.url;

// // //     // 4. Update state so thumbnails appear in the preview section
// // //     setFormData(prev => ({
// // //       ...prev,
// // //       vertical_content_url: vUrl,
// // //       square_content_url: sUrl,
// // //       compressed_content_url: cUrl,
// // //       // CRITICAL: Preserve video link in content_url; use vertical URL for images.
// // //       content_url: prev.content_type === "video" ? prev.content_url : vUrl
// // //     }));

// // //   } catch (err) {
// // //     console.error(err);
// // //     setError("Failed to process and upload thumbnails. Please try another frame.");
// // //   } finally {
// // //     setLoading(false);
// // //     setShowImageCrop(false);
// // //     setShowVideoPicker(false);
// // //   }
// // // };

// // // const handleSubmit = async (e: React.FormEvent) => {
// // //   e.preventDefault();
// // //   setLoading(true);

// // //   try {
// // //     const geoPoint = formData.latitude && formData.longitude 
// // //       ? `POINT(${formData.longitude} ${formData.latitude})` 
// // //       : null;

// // //     const payload = {
// // //       type_id: Number.parseInt(formData.type_id),
// // //       title: formData.title,
// // //       short_description: formData.short_description,
// // //       long_description: formData.long_description,
// // //       content_type: formData.content_type,
// // //       category: formData.category,
// // //       redirect_url: formData.redirect_url,
// // //       is_active: formData.is_active,
// // //       is_featured: formData.is_featured,
// // //       is_breaking: formData.is_breaking,
// // //       fullscreen: formData.fullscreen,
// // //       priority_score: Number.parseFloat(formData.priority_score.toString()),
// // //       geo_point: geoPoint,
// // //       tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// // //       vertical_content_url: formData.vertical_content_url,
// // //       square_content_url: formData.square_content_url,
// // //       compressed_content_url: formData.compressed_content_url,
// // //       content_url: formData.vertical_content_url || formData.content_url
// // //     };

// // //     const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
// // //       method: editNews ? "PUT" : "POST",
// // //       headers: { 
// // //         "Content-Type": "application/json", 
// // //         Authorization: `Bearer ${token}` 
// // //       },
// // //       body: JSON.stringify(payload), 
// // //     });

// // //     if (!response.ok) {
// // //       const errData = await response.json();
// // //       throw new Error(errData.message || "Submission failed");
// // //     }

// // //     onSuccess();
// // //   } catch (err: any) {
// // //     setError(err.message);
// // //   } finally {
// // //     setLoading(false);
// // //   }
// // // };
// // //   const titleCharCount = formData.title.length
// // //   const shortDescCharCount = formData.short_description.length

// // //   if (isLoadingDraft) {
// // //     return (
// // //       <div className="flex items-center justify-center min-h-screen bg-background">
// // //         <div className="text-center">
// // //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// // //           <p className="text-muted-foreground">Loading...</p>
// // //         </div>
// // //       </div>
// // //     )
// // //   }

// // //   return (
// // //     <form onSubmit={handleSubmit} className="space-y-4">
// // //       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
// // //       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}

// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">News Type *</label>
// // //           <select
// // //             value={formData.type_id}
// // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             <option value="">Select type</option>
// // //             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
// // //           </select>
// // //         </div>

// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Category *</label>
// // //           <select
// // //             multiple
// // //             value={formData.category}
// // //             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
// // //           </select>
// // //         </div>
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Title *</span>
// // //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// // //             {titleCharCount}/{titleMaxLength}
// // //           </span>
// // //         </label>
// // //         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Short Description *</span>
// // //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// // //             {shortDescCharCount}/{shortDescriptionMaxLength}
// // //           </span>
// // //         </label>
// // //         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium">Content Type *</label>
// // //         <select
// // //           value={formData.content_type}
// // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // //           required
// // //         >
// // //           <option value="text">Text Only</option>
// // //           <option value="image">Image</option>
// // //           <option value="video">Video</option>
// // //         </select>
// // //       </div>
// // // {/* 
// // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // //         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// // //           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// // //           <MediaUpload
// // //             token={token}
// // //             mediaType={formData.content_type as "image" | "video"}
// // //             onUploadSuccess={handleMediaUpload}
// // //             currentUrl={formData.content_url}
// // //           />

// // //           {formData.horizontal_thumb && (
// // //             <div className="flex gap-4 mt-4 bg-white p-3 rounded border shadow-sm items-center justify-center">
// // //               <div className="text-center">
// // //                 <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //                 <img src={formData.vertical_thumb} className="h-32 w-auto border rounded shadow-sm" alt="Vertical Crop" />
// // //               </div>
// // //               <div className="text-center">
// // //                 <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">16:9 Horizontal</span>
// // //                 <img src={formData.horizontal_thumb} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Horizontal Crop" />
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       )} */}


// // //       {/* Updated Preview Section to show images in Edit mode */}
// // // {(formData.content_type === "image" || formData.content_type === "video") && (
// // //   <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// // //     <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// // //     <MediaUpload
// // //       token={token}
// // //       mediaType={formData.content_type as "image" | "video"}
// // //       onUploadSuccess={handleMediaUpload}
// // //       currentUrl={formData.vertical_content_url || formData.content_url}
// // //     />

// // //     {/* FIX: Check for the new mandatory keys vertical_content_url and square_content_url */}
// // //     {/* {(formData.vertical_content_url || formData.square_content_url) && (
// // //       <div className="flex gap-4 mt-4 bg-white p-3 rounded border shadow-sm items-center justify-center">
// // //         {formData.vertical_content_url && (
// // //           <div className="text-center">
// // //             <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //             <img 
// // //               src={formData.vertical_content_url} 
// // //               className="h-32 w-auto border rounded shadow-sm" 
// // //               alt="Vertical Crop" 
// // //             />
// // //           </div>
// // //         )}
// // //         {formData.square_content_url && (
// // //           <div className="text-center">
// // //             <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// // //             <img 
// // //               src={formData.square_content_url} 
// // //               className="w-48 h-auto object-cover border rounded shadow-sm" 
// // //               alt="Horizontal Crop" 
// // //             />
// // //           </div>
// // //         )}
// // //       </div>
// // //     )} */}


// // //     {/* Updated Preview Section with Edit Button */}
// // // {(formData.vertical_content_url || formData.square_content_url) && (
// // //   <div className="mt-4 bg-white p-3 rounded border shadow-sm">
// // //     <div className="flex gap-4 items-center justify-center">
// // //       {formData.vertical_content_url && (
// // //         <div className="text-center">
// // //           <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //           <img 
// // //             src={formData.vertical_content_url} 
// // //             className="h-32 w-auto border rounded shadow-sm" 
// // //             alt="Vertical" 
// // //           />
// // //         </div>
// // //       )}
// // //       {formData.square_content_url && (
// // //         <div className="text-center">
// // //           <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// // //           <img 
// // //             src={formData.square_content_url} 
// // //             className="w-48 h-auto object-cover border rounded shadow-sm" 
// // //             alt="Square" 
// // //           />
// // //         </div>
// // //       )}
// // //     </div>

// // //     {/* THIS IS YOUR EDIT BUTTON */}
// // //     <div className="mt-3 flex justify-center">
// // //       <Button 
// // //         type="button" 
// // //         variant="outline" 
// // //         size="sm"
// // //         onClick={() => {
// // //           setTempMediaUrl(formData.vertical_content_url || formData.content_url);
// // //           setShowImageCrop(true);
// // //         }}
// // //       >
// // //         ✎ Edit Crop / Re-crop Images
// // //       </Button>
// // //     </div>
// // //   </div>
// // // )}
// // //   </div>
// // // )}

// // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
// // //             Active
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
// // //             Featured
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
// // //             Breaking
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
// // //             Fullscreen
// // //           </label>
// // //       </div>

// // //       <div className="flex gap-2 pt-6">
// // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
// // //         {/* <Button type="submit" disabled={loading} className="flex-1">
// // //           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// // //         </Button> */}
// // //         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
// // //     {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// // // </Button>
// // //       </div>

// // //       {/* DUAL CROP MODALS */}
// // // <DualCropper 
// // //   open={showImageCrop} 
// // //   image={tempMediaUrl ?? ""} // This ensures if it's null, an empty string is passed
// // //   onClose={() => setShowImageCrop(false)} 
// // //   onDone={onCropComplete} 
// // // />

// // //       <VideoThumbnailPicker 
// // //         open={showVideoPicker} 
// // //         videoUrl={tempMediaUrl} 
// // //         onClose={() => setShowVideoPicker(false)} 
// // //         onDone={onCropComplete} 
// // //       />

// // //       {/* <ContentPreviewModal
// // //         open={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         data={{ ...formData, type: "news" }}
// // //       /> */}
// // //       {/* <ContentPreviewModal
// // //         open={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         data={{ 
// // //           ...formData, 
// // //           type: "news",
// // //           // Force the preview to use the cropped vertical image if it exists
// // //           content_url: formData.vertical_thumb || formData.content_url 
// // //         }}
// // //       /> */}

// // //       <ContentPreviewModal
// // //   open={showPreview}
// // //   onClose={() => setShowPreview(false)}
// // //   data={{ 
// // //     ...formData, 
// // //     type: "news",
// // //     // CHANGE THIS LINE:
// // //     content_url: formData.vertical_content_url || formData.content_url 
// // //   }}
// // // />
// // //     </form>
// // //   )
// // // }





// // "use client"

// // import { useEffect, useState } from "react"
// // import type React from "react"
// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import MediaUpload from "./media-upload"
// // import ContentPreviewModal from "./content-preview-modal"
// // import DualCropper from "./DualCropper"
// // import VideoThumbnailPicker from "./VideoThumbnailPicker"
// // import { getCroppedImage } from "./cropUtils"

// // const API_BASE = "https://api.clicknbit.in"

// // interface NewsFormProps {
// //   token: string
// //   onSuccess: () => void
// //   editNews?: {
// //     news_id: string
// //     type_id: number
// //     title: string
// //     short_description: string
// //     long_description: string
// //     content_url: string
// //     content_type: string
// //     redirect_url: string
// //     tags: string[]
// //     category: string
// //     latitude: string
// //     longitude: string
// //     is_active: boolean
// //     is_featured: boolean
// //     is_breaking: boolean
// //     priority_score: number
// //     fullscreen?: boolean
// //     vertical_content_url?: string
// //     square_content_url?: string
// //     compressed_content_url?: string
// //   } | null
// //   titleMaxLength?: number
// //   shortDescriptionMaxLength?: number
// // }

// // interface NewsType {
// //   type_id: number
// //   name: string
// //   description: string
// // }

// // interface Category {
// //   id: number
// //   category_name: string
// //   image: string
// // }

// // export default function NewsForm({ 
// //   token, 
// //   onSuccess, 
// //   editNews = null,
// //   titleMaxLength = 70,
// //   shortDescriptionMaxLength = 123
// // }: NewsFormProps) {
// //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// //   const [categories, setCategories] = useState<Category[]>([])
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// //   const [draftRestored, setDraftRestored] = useState(false)

// //   const [showImageCrop, setShowImageCrop] = useState(false)
// //   const [showVideoPicker, setShowVideoPicker] = useState(false)
// //   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)

// //   const [formData, setFormData] = useState({
// //     type_id: editNews?.type_id.toString() || "",
// //     title: editNews?.title || "",
// //     short_description: editNews?.short_description || "",
// //     long_description: editNews?.long_description || "",
// //     content_url: editNews?.content_url || "",
// //     content_type: editNews?.content_type || "text",
// //     redirect_url: editNews?.redirect_url || "",
// //     tags: editNews?.tags?.join(", ") || "",
// //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// //     latitude: editNews?.latitude || "",
// //     longitude: editNews?.longitude || "",
// //     is_active: editNews?.is_active ?? true,
// //     is_featured: editNews?.is_featured ?? false,
// //     is_breaking: editNews?.is_breaking ?? false,
// //     priority_score: editNews?.priority_score || 0,
// //     fullscreen: editNews?.fullscreen ?? false,
// //     vertical_content_url: editNews?.vertical_content_url || "",
// //     square_content_url: editNews?.square_content_url || "",
// //     compressed_content_url: editNews?.compressed_content_url || "",
// //   })

// //   const [showPreview, setShowPreview] = useState(false)
// //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// //   // useEffect(() => {
// //   //   if (formData.type_id === "1") {
// //   //     setFormData(prev => ({ ...prev, content_type: "image" }));
// //   //   }
// //   // }, [formData.type_id]);

// //   // Effect to auto-select Content Type based on News Type ID
// // useEffect(() => {
// //   if (formData.type_id === "1") {
// //     setFormData(prev => ({ ...prev, content_type: "image" }));
// //   } else if (formData.type_id === "2") {
// //     setFormData(prev => ({ ...prev, content_type: "video" }));
// //   }
// // }, [formData.type_id]);

// //   useEffect(() => {
// //     const loadData = async () => {
// //       if (editNews) {
// //         setFormData((prev) => ({
// //           ...prev,
// //           ...editNews,
// //           type_id: editNews.type_id.toString(),
// //           tags: editNews.tags?.join(", ") || "",
// //           category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// //           vertical_content_url: editNews.vertical_content_url || editNews.content_url || "",
// //           square_content_url: editNews.square_content_url || "",
// //           compressed_content_url: editNews.compressed_content_url || "",
// //         }));
// //         setInitialContentTypeSet(true);
// //         setIsLoadingDraft(false);
// //         return;
// //       }
// //       try {
// //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         if (response.ok) {
// //           const data = await response.json();
// //           const draft = data?.data?.[0] || data;
// //           if (draft && draft.title) {
// //             setFormData((prev) => ({
// //               ...prev,
// //               ...draft,
// //               type_id: draft.type_id?.toString() || "",
// //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// //             }));
// //             setDraftRestored(true);
// //           }
// //         }
// //       } catch (err) {
// //         console.error("Failed to load draft:", err);
// //       } finally {
// //         setIsLoadingDraft(false);
// //       }
// //     };
// //     loadData();
// //   }, [token, editNews]);

// //   useEffect(() => {
// //     const fetchMetadata = async () => {
// //       try {
// //         const [typesRes, catsRes] = await Promise.all([
// //           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
// //           fetch(`${API_BASE}/api/categories`)
// //         ])
// //         const typesData = await typesRes.json()
// //         const catsData = await catsRes.json()
// //         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
// //         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
// //       } catch (err) {
// //         console.error("Metadata fetch error:", err)
// //       }
// //     }
// //     fetchMetadata()
// //   }, [token])

// //   const handleMediaUpload = (url: string) => {
// //     setTempMediaUrl(url);
// //     // CRITICAL: Preserve the original uploaded URL (especially for videos)
// //     setFormData(prev => ({ ...prev, content_url: url }));

// //     if (formData.content_type === "image") {
// //       setShowImageCrop(true);
// //     } else if (formData.content_type === "video") {
// //       setShowVideoPicker(true);
// //     }
// //   };

// //   const onCropComplete = async ({ vertical, horizontal }: any) => {
// //     setLoading(true);
// //     setError("");

// //     try {
// //       const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
// //       if (!sourceForCompression) throw new Error("No source found for thumbnail processing");

// //       const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, { 
// //         maxWidth: 10, 
// //         maxHeight: 10, 
// //         quality: 0.2 
// //       });

// //       const vFormData = new FormData();
// //       vFormData.append("image", vertical.file);
// //       vFormData.append("folder", "images/original");

// //       const sFormData = new FormData();
// //       sFormData.append("image", horizontal.file);
// //       sFormData.append("folder", "images/square");

// //       const cFormData = new FormData();
// //       cFormData.append("image", compressedResult.file);
// //       cFormData.append("folder", "images/compressed");

// //       const [vRes, sRes, cRes] = await Promise.all([
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// //       ]);

// //       if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");

// //       const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

// //       const vUrl = vJson.data?.url || vJson.url;
// //       const sUrl = sJson.data?.url || sJson.url;
// //       const cUrl = cJson.data?.url || cJson.url;

// //       setFormData(prev => ({
// //         ...prev,
// //         vertical_content_url: vUrl,
// //         square_content_url: sUrl,
// //         compressed_content_url: cUrl,
// //         // FIX: If video, keep the original video URL. If image, use the vertical crop.
// //         content_url: prev.content_type === "video" ? prev.content_url : vUrl
// //       }));

// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to process and upload thumbnails.");
// //     } finally {
// //       setLoading(false);
// //       setShowImageCrop(false);
// //       setShowVideoPicker(false);
// //     }
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     try {
// //       const geoPoint = formData.latitude && formData.longitude 
// //         ? `POINT(${formData.longitude} ${formData.latitude})` 
// //         : null;

// //       const payload = {
// //         type_id: Number.parseInt(formData.type_id),
// //         title: formData.title,
// //         short_description: formData.short_description,
// //         long_description: formData.long_description,
// //         content_type: formData.content_type,
// //         category: formData.category,
// //         redirect_url: formData.redirect_url,
// //         is_active: formData.is_active,
// //         is_featured: formData.is_featured,
// //         is_breaking: formData.is_breaking,
// //         fullscreen: formData.fullscreen,
// //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// //         geo_point: geoPoint,
// //         tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// //         vertical_content_url: formData.vertical_content_url,
// //         square_content_url: formData.square_content_url,
// //         compressed_content_url: formData.compressed_content_url,
// //         // FIX: Use the specific content_url stored in state (original video or cropped image)
// //         content_url: formData.content_url
// //       };

// //       const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
// //         method: editNews ? "PUT" : "POST",
// //         headers: { 
// //           "Content-Type": "application/json", 
// //           Authorization: `Bearer ${token}` 
// //         },
// //         body: JSON.stringify(payload), 
// //       });

// //       if (!response.ok) {
// //         const errData = await response.json();
// //         throw new Error(errData.message || "Submission failed");
// //       }

// //       onSuccess();
// //     } catch (err: any) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const titleCharCount = formData.title.length
// //   const shortDescCharCount = formData.short_description.length

// //   if (isLoadingDraft) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen bg-background">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// //           <p className="text-muted-foreground">Loading...</p>
// //         </div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <form onSubmit={handleSubmit} className="space-y-4">
// //       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
// //       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">News Type *</label>
// //           <select
// //             value={formData.type_id}
// //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             <option value="">Select type</option>
// //             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
// //           </select>
// //         </div>

// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Category *</label>
// //           <select
// //             multiple
// //             value={formData.category}
// //             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
// //           </select>
// //         </div>
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Title *</span>
// //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// //             {titleCharCount}/{titleMaxLength}
// //           </span>
// //         </label>
// //         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Short Description *</span>
// //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// //             {shortDescCharCount}/{shortDescriptionMaxLength}
// //           </span>
// //         </label>
// //         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium">Content Type *</label>
// //         <select
// //           value={formData.content_type}
// //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// //           className="w-full px-3 py-2 border rounded-md bg-background"
// //           required
// //         >
// //           <option value="text">Text Only</option>
// //           <option value="image">Image</option>
// //           <option value="video">Video</option>
// //         </select>
// //       </div>

// //       {(formData.content_type === "image" || formData.content_type === "video") && (
// //         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// //           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// //           <MediaUpload
// //             token={token}
// //             mediaType={formData.content_type as "image" | "video"}
// //             onUploadSuccess={handleMediaUpload}
// //             currentUrl={formData.content_url}
// //           />

// //           {(formData.vertical_content_url || formData.square_content_url) && (
// //             <div className="mt-4 bg-white p-3 rounded border shadow-sm">
// //               <div className="flex gap-4 items-center justify-center">
// //                 {formData.vertical_content_url && (
// //                   <div className="text-center">
// //                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// //                     <img src={formData.vertical_content_url} className="h-32 w-auto border rounded shadow-sm" alt="Vertical" />
// //                   </div>
// //                 )}
// //                 {formData.square_content_url && (
// //                   <div className="text-center">
// //                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// //                     <img src={formData.square_content_url} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Square" />
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="mt-3 flex justify-center">
// //                 <Button 
// //                   type="button" 
// //                   variant="outline" 
// //                   size="sm"
// //                   onClick={() => {
// //                     setTempMediaUrl(formData.vertical_content_url || formData.content_url);
// //                     setShowImageCrop(true);
// //                   }}
// //                 >
// //                   ✎ Edit Crop / Re-crop Images
// //                 </Button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
// //             Active
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
// //             Featured
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
// //             Breaking
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
// //             Fullscreen
// //           </label>
// //       </div>

// //       <div className="flex gap-2 pt-6">
// //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
// //         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
// //           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// //         </Button>
// //       </div>

// //       <DualCropper 
// //         open={showImageCrop} 
// //         image={tempMediaUrl ?? ""} 
// //         onClose={() => setShowImageCrop(false)} 
// //         onDone={onCropComplete} 
// //       />

// //       <VideoThumbnailPicker 
// //         open={showVideoPicker} 
// //         videoUrl={tempMediaUrl} 
// //         onClose={() => setShowVideoPicker(false)} 
// //         onDone={onCropComplete} 
// //       />

// //       <ContentPreviewModal
// //         open={showPreview}
// //         onClose={() => setShowPreview(false)}
// //         data={{ 
// //           ...formData, 
// //           type: "news",
// //           content_url: formData.vertical_content_url || formData.content_url 
// //         }}
// //       />
// //     </form>
// //   )
// // }
































// "use client"

// import { useEffect, useState } from "react"
// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import MediaUpload from "./media-upload"
// import ContentPreviewModal from "./content-preview-modal"
// import DualCropper from "./DualCropper"
// import VideoThumbnailPicker from "./VideoThumbnailPicker"
// import { getCroppedImage } from "./cropUtils"

// const API_BASE = "https://api.clicknbit.in"

// interface NewsFormProps {
//   token: string
//   onSuccess: () => void
//   editNews?: {
//     news_id: string
//     type_id: number
//     title: string
//     short_description: string
//     long_description: string
//     content_url: string
//     content_type: string
//     redirect_url: string
//     tags: string[]
//     category: string
//     latitude: string
//     longitude: string
//     is_active: boolean
//     is_featured: boolean
//     is_breaking: boolean
//     priority_score: number
//     fullscreen?: boolean
//     vertical_content_url?: string
//     square_content_url?: string
//     compressed_content_url?: string
//     // New optional API fields
//     area_names?: string[] | string
//     radius_km?: number
//     is_strict_location?: boolean
//     relevance_expires_at?: string
//     expires_at?: string
//   } | null
//   titleMaxLength?: number
//   shortDescriptionMaxLength?: number
// }

// interface NewsType {
//   type_id: number
//   name: string
//   description: string
// }

// interface Category {
//   id: number
//   category_name: string
//   image: string
// }

// export default function NewsForm({
//   token,
//   onSuccess,
//   editNews = null,
//   titleMaxLength = 70,
//   shortDescriptionMaxLength = 123
// }: NewsFormProps) {
//   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
//   const [categories, setCategories] = useState<Category[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")
//   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
//   const [draftRestored, setDraftRestored] = useState(false)

//   const [showImageCrop, setShowImageCrop] = useState(false)
//   const [showVideoPicker, setShowVideoPicker] = useState(false)
//   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)

//   // Initialize formData based on editNews
//   const initialFormData = {
//     type_id: editNews?.type_id.toString() || "",
//     title: editNews?.title || "",
//     short_description: editNews?.short_description || "",
//     long_description: editNews?.long_description || "",
//     content_url: editNews?.content_url || "",
//     // Auto-select content_type based on type_id
//     content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
//     redirect_url: editNews?.redirect_url || "",
//     tags: editNews?.tags?.join(", ") || "",
//     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
//     latitude: editNews?.latitude || "",
//     longitude: editNews?.longitude || "",
//       // New location / area fields for API
//       area_names: Array.isArray(editNews?.area_names) ? editNews!.area_names.join(", ") : editNews?.area_names || "",
//       radius_km: editNews?.radius_km ?? "",
//       is_strict_location: editNews?.is_strict_location ?? false,
//     is_active: editNews?.is_active ?? true,
//     is_featured: editNews?.is_featured ?? false,
//     is_breaking: editNews?.is_breaking ?? false,
//     priority_score: editNews?.priority_score || 0,
//     fullscreen: editNews?.fullscreen ?? false,
//     vertical_content_url: editNews?.vertical_content_url || "",
//     square_content_url: editNews?.square_content_url || "",
//     compressed_content_url: editNews?.compressed_content_url || "",
//       // Expiration fields
//       relevance_expires_at: editNews?.relevance_expires_at || "",
//       expires_at: editNews?.expires_at || "",
//   }

//   const [formData, setFormData] = useState(initialFormData)

//   const [showPreview, setShowPreview] = useState(false)
//   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

//   // Effect to auto-select Content Type based on News Type ID
//   useEffect(() => {
//     const typeId = parseInt(formData.type_id)
//     let contentType = "text"

//     if (typeId === 1) {
//       contentType = "image"
//     } else if (typeId === 2) {
//       contentType = "video"
//     } else {
//       contentType = "text"
//     }

//     // Only update if content_type would change
//     if (formData.content_type !== contentType) {
//       setFormData(prev => ({
//         ...prev,
//         content_type: contentType,
//         // Reset media URLs if content type changes
//         content_url: contentType !== prev.content_type ? "" : prev.content_url,
//         vertical_content_url: contentType !== prev.content_type ? "" : prev.vertical_content_url,
//         square_content_url: contentType !== prev.content_type ? "" : prev.square_content_url,
//         compressed_content_url: contentType !== prev.content_type ? "" : prev.compressed_content_url
//       }));
//     }
//   }, [formData.type_id]);

//   useEffect(() => {
//     const loadData = async () => {
//       if (editNews) {
//         // For edit news, we already set the proper content_type in initialFormData
//         setInitialContentTypeSet(true);
//         setIsLoadingDraft(false);
//         return;
//       }
//       try {
//         const response = await fetch(`${API_BASE}/api/autosave/news`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (response.ok) {
//           const data = await response.json();
//           const draft = data?.data?.[0] || data;
//           if (draft && draft.title) {
//             // Auto-select content_type for draft based on type_id
//             const typeId = parseInt(draft.type_id?.toString() || "0")
//             let contentType = "text"
//             if (typeId === 1) {
//               contentType = "image"
//             } else if (typeId === 2) {
//               contentType = "video"
//             }

//             setFormData((prev) => ({
//               ...prev,
//               ...draft,
//               type_id: draft.type_id?.toString() || "",
//               content_type: contentType,
//               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
//               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
//               // restore new fields (normalize arrays -> comma string for area_names)
//               area_names: Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names || "",
//               radius_km: draft.radius_km ?? "",
//               is_strict_location: draft.is_strict_location ?? false,
//               relevance_expires_at: draft.relevance_expires_at || "",
//               expires_at: draft.expires_at || "",
//             }));
//             setDraftRestored(true);
//           }
//         }
//       } catch (err) {
//         console.error("Failed to load draft:", err);
//       } finally {
//         setIsLoadingDraft(false);
//       }
//     };
//     loadData();
//   }, [token, editNews]);

//   useEffect(() => {
//     const fetchMetadata = async () => {
//       try {
//         const [typesRes, catsRes] = await Promise.all([
//           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
//           fetch(`${API_BASE}/api/categories`)
//         ])
//         const typesData = await typesRes.json()
//         const catsData = await catsRes.json()
//         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
//         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
//       } catch (err) {
//         console.error("Metadata fetch error:", err)
//       }
//     }
//     fetchMetadata()
//   }, [token])

//   // const handleMediaUpload = (url: string) => {
//   //   console.log("handleMediaUpload", url);
//   //   setTempMediaUrl(url);
//   //   // CRITICAL: Preserve the original uploaded URL (especially for videos)
//   //   setFormData(prev => ({ ...prev, content_url: url }));

//   //   if (formData.content_type === "image") {
//   //     setShowImageCrop(true);
//   //   } else if (formData.content_type === "video") {
//   //     setShowVideoPicker(true);
//   //   }
//   // };
//   // const handleMediaUpload = async (
//   //   url: string,
//   //   blobUrl?: File
//   // ) => {

//   //   console.log("blobUrl", blobUrl);

//   //   // Always store original URL (DB-safe)
//   //   setTempMediaUrl(url);
//   //   setFormData(prev => ({ ...prev, content_url: url }));

//   //   // IMAGE FLOW
//   //   if (formData.content_type === "image") {
//   //     let safeImageUrl = blobUrl;

//   //     // If blob not provided, try to create one
//   //     if (!safeImageUrl) {
//   //       const reader = new FileReader();
//   //       reader.onload = (event) => {
//   //         if (event.target?.result) {
//   //           setTempMediaUrl(event.target.result as string);
//   //           setShowImageCrop(true);
//   //         }
//   //       };
//   //       reader.readAsDataURL(safeImageUrl as unknown as File);
//   //     }

//   //     return;
//   //   }

//   //   // VIDEO FLOW (unchanged)
//   //   if (formData.content_type === "video") {
//   //     setShowVideoPicker(true);
//   //   }
//   // };
//   const handleMediaUpload = async (
//     url: string,
//     blobFile?: File
//   ) => {
//     console.log("blobFile", blobFile);

//     // Always store original URL (DB-safe)
//     setFormData(prev => ({ ...prev, content_url: url }));

//     // IMAGE FLOW
//     if (formData.content_type === "image") {
//       // CASE 1: We received a File (best case)
//       if (blobFile instanceof File) {
//         const reader = new FileReader();
//         reader.onload = (event) => {
//           if (event.target?.result) {
//             setTempMediaUrl(event.target.result as string);
//             setShowImageCrop(true);
//           }
//         };
//         reader.readAsDataURL(blobFile);
//         return;
//       }

//       // CASE 2: No file provided → fetch remote image
//       try {
//         const res = await fetch(url);
//         const blob = await res.blob();
//         const blobUrl = URL.createObjectURL(blob);

//         setTempMediaUrl(blobUrl);
//         setShowImageCrop(true);
//       } catch (err) {
//         console.error("Image blob conversion failed:", err);
//         // Fallback (may fail if CORS)
//         setTempMediaUrl(url);
//         setShowImageCrop(true);
//       }

//       return;
//     }

//     // VIDEO FLOW (unchanged)
//     if (formData.content_type === "video") {
//       setTempMediaUrl(url);
//       setShowVideoPicker(true);
//     }
//   };



//   const onCropComplete = async ({ vertical, horizontal }: any) => {
//     setLoading(true);
//     setError("");

//     try {
//       const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
//       if (!sourceForCompression) throw new Error("No source found for thumbnail processing");

//       const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, {
//         maxWidth: 10,
//         maxHeight: 10,
//         quality: 0.2
//       });

//       const vFormData = new FormData();
//       vFormData.append("image", vertical.file);
//       vFormData.append("folder", "images/original");

//       const sFormData = new FormData();
//       sFormData.append("image", horizontal.file);
//       sFormData.append("folder", "images/square");

//       const cFormData = new FormData();
//       cFormData.append("image", compressedResult.file);
//       cFormData.append("folder", "images/compressed");

//       const [vRes, sRes, cRes] = await Promise.all([
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
//       ]);

//       if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");

//       const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

//       const vUrl = vJson.data?.url || vJson.url;
//       const sUrl = sJson.data?.url || sJson.url;
//       const cUrl = cJson.data?.url || cJson.url;

//       setFormData(prev => ({
//         ...prev,
//         vertical_content_url: vUrl,
//         square_content_url: sUrl,
//         compressed_content_url: cUrl,
//         // FIX: If video, keep the original video URL. If image, use the vertical crop.
//         content_url: prev.content_type === "video" ? prev.content_url : vUrl
//       }));

//     } catch (err) {
//       console.error(err);
//       setError("Failed to process and upload thumbnails.");
//     } finally {
//       setLoading(false);
//       setShowImageCrop(false);
//       setShowVideoPicker(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const geoPoint = formData.latitude && formData.longitude
//         ? `POINT(${formData.longitude} ${formData.latitude})`
//         : null;

//       const payload = {
//         type_id: Number.parseInt(formData.type_id),
//         title: formData.title,
//         short_description: formData.short_description,
//         long_description: formData.long_description,
//         content_type: formData.content_type,
//         category: formData.category,
//         redirect_url: formData.redirect_url,
//         is_active: formData.is_active,
//         is_featured: formData.is_featured,
//         is_breaking: formData.is_breaking,
//         fullscreen: formData.fullscreen,
//         priority_score: Number.parseFloat(formData.priority_score.toString()),
//         geo_point: geoPoint,
//         tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
//         // Location / area fields for API
//         area_names: formData.area_names ? formData.area_names.split(",").map((a: string) => a.trim()).filter((a: string) => a) : [],
//         radius_km: formData.radius_km !== "" && formData.radius_km !== null ? Number.parseFloat(formData.radius_km.toString()) : null,
//         is_strict_location: !!formData.is_strict_location,
//         relevance_expires_at: formData.relevance_expires_at || null,
//         expires_at: formData.expires_at || null,
//         vertical_content_url: formData.vertical_content_url,
//         square_content_url: formData.square_content_url,
//         compressed_content_url: formData.compressed_content_url,
//         // FIX: Use the specific content_url stored in state (original video or cropped image)
//         content_url: formData.content_url
//       };

//       const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
//         method: editNews ? "PUT" : "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(errData.message || "Submission failed");
//       }

//       onSuccess();
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const titleCharCount = formData.title.length
//   const shortDescCharCount = formData.short_description.length

//   if (isLoadingDraft) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-background">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
//           <p className="text-muted-foreground">Loading...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
//       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">News Type *</label>
//           <select
//             value={formData.type_id}
//             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             <option value="">Select type</option>
//             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
//           </select>
//           {/* <p className="text-xs text-muted-foreground">
//             {formData.type_id === "1" ? "Image news type - will auto-select Image content type" : 
//              formData.type_id === "2" ? "Video news type - will auto-select Video content type" : 
//              "Other types - will auto-select Text content type"}
//           </p> */}
//         </div>



//         <div className="space-y-2">
//           <label className="text-sm font-medium">Category *</label>
//           <select
//             multiple
//             value={formData.category}
//             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
//           </select>
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Title *</span>
//           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
//             {titleCharCount}/{titleMaxLength}
//           </span>
//         </label>
//         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Short Description *</span>
//           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
//             {shortDescCharCount}/{shortDescriptionMaxLength}
//           </span>
//         </label>
//         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium">Content Type *</label>
//         <select
//           value={formData.content_type}
//           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
//           className="w-full px-3 py-2 border rounded-md bg-background"
//           required
//         >
//           <option value="text">Text Only</option>
//           <option value="image">Image</option>
//           <option value="video">Video</option>
//         </select>
//         {/* <p className="text-xs text-muted-foreground">
//           {formData.type_id === "1" ? "Auto-selected 'Image' based on News Type" : 
//            formData.type_id === "2" ? "Auto-selected 'Video' based on News Type" : 
//            "Auto-selected 'Text Only' based on News Type"}
//         </p> */}
//       </div>

//       {(formData.content_type === "image" || formData.content_type === "video") && (
//         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
//           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
//           <MediaUpload
//             token={token}
//             mediaType={formData.content_type as "image" | "video"}
//             onUploadSuccess={handleMediaUpload}
//             currentUrl={formData.content_url}
//           />

//           {(formData.vertical_content_url || formData.square_content_url) && (
//             <div className="mt-4 bg-white p-3 rounded border shadow-sm">
//               <div className="flex gap-4 items-center justify-center">
//                 {formData.vertical_content_url && (
//                   <div className="text-center">
//                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
//                     <img src={formData.vertical_content_url} className="h-32 w-auto border rounded shadow-sm" alt="Vertical" />
//                   </div>
//                 )}
//                 {formData.square_content_url && (
//                   <div className="text-center">
//                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
//                     <img src={formData.square_content_url} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Square" />
//                   </div>
//                 )}
//               </div>

//               <div className="mt-3 flex justify-center">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   size="sm"
//                   onClick={() => {
//                     setTempMediaUrl(formData.vertical_content_url || formData.content_url);
//                     setShowImageCrop(true);
//                   }}
//                 >
//                   ✎ Edit Crop / Re-crop Images
//                 </Button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//          {formData.content_type === "text" && (
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Content URL</label>
//             <Input
//               type="url"
//               value={formData.content_url}
//               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
//               placeholder="https://example.com/image.png"
//             />
//           </div>
//         )}

//         <div className="space-y-2">
//           <label className="text-sm font-medium">Redirect URL</label>
//           <Input
//             type="url"
//             value={formData.redirect_url}
//             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
//             placeholder="https://example.com"
//           />
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium">Tags (comma-separated)</label>
//         <Input
//           value={formData.tags}
//           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
//           placeholder="tag1, tag2, tag3"
//         />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Area Names (comma-separated)</label>
//           <Input
//             value={formData.area_names}
//             onChange={(e) => setFormData({ ...formData, area_names: e.target.value })}
//             placeholder="Neighborhood A, Neighborhood B"
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Radius (km)</label>
//           <Input
//             type="number"
//             step="any"
//             value={formData.radius_km}
//             onChange={(e) => setFormData({ ...formData, radius_km: e.target.value })}
//             placeholder="e.g., 5"
//           />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Relevance Expires At</label>
//           <Input
//             type="datetime-local"
//             value={formData.relevance_expires_at}
//             onChange={(e) => setFormData({ ...formData, relevance_expires_at: e.target.value })}
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Expires At</label>
//           <Input
//             type="datetime-local"
//             value={formData.expires_at}
//             onChange={(e) => setFormData({ ...formData, expires_at: e.target.value })}
//           />
//         </div>
//       </div>

//    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//       <div className="space-y-2">
//         <label className="text-sm font-medium">Latitude</label>
//          <Input
//             type="number"
//             step="any"
//             value={formData.latitude}
//             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
//             placeholder="e.g., 40.7128"
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Longitude</label>
//           <Input
//             type="number"
//             step="any"
//             value={formData.longitude}
//             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
//             placeholder="e.g., -74.0060"
//           />
//         </div>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
//           Active
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
//           Featured
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
//           Breaking
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
//           Fullscreen
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_strict_location} onChange={(e) => setFormData({ ...formData, is_strict_location: e.target.checked })} />
//           Strict Location
//         </label>
//         <div className="space-y-2">
// <label className="text-sm font-medium">Priority</label>
//        <Input
//             type="number"
//             min="0"
//             max="1"
//             step="0.1"
//             value={formData.priority_score}
//             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
//           />
//         </div>

//       </div>

//       <div className="flex gap-2 pt-6">
//         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
//         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
//           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
//         </Button>
//       </div>

//       <DualCropper
//         open={showImageCrop}
//         image={tempMediaUrl ?? ""}
//         onClose={() => setShowImageCrop(false)}
//         onDone={onCropComplete}
//       />

//       <VideoThumbnailPicker
//         open={showVideoPicker}
//         videoUrl={tempMediaUrl}
//         onClose={() => setShowVideoPicker(false)}
//         onDone={onCropComplete}
//       />

//       <ContentPreviewModal
//         open={showPreview}
//         onClose={() => setShowPreview(false)}
//         data={{
//           ...formData,
//           type: "news",
//           content_url: formData.vertical_content_url || formData.content_url
//         }}
//       />
//     </form>
//   )
// }



"use client"

import { useEffect, useState } from "react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import MediaUpload from "./media-upload"
import ContentPreviewModal from "./content-preview-modal"
import DualCropper from "./DualCropper"
import VideoThumbnailPicker from "./VideoThumbnailPicker"
import { getCroppedImage } from "./cropUtils"

const WEST_BENGAL_DISTRICTS = [
  { name: "Alipurduar", lat: "26.4919", lng: "89.5271" },
  { name: "Bankura", lat: "23.2324", lng: "87.0633" },
  { name: "Birbhum", lat: "23.9037", lng: "87.5246" },
  { name: "Cooch Behar", lat: "26.3452", lng: "89.4484" },
  { name: "Dakshin Dinajpur", lat: "25.2281", lng: "88.7616" },
  { name: "Darjeeling", lat: "27.0360", lng: "88.2627" },
  { name: "Hooghly", lat: "22.9023", lng: "88.3844" },
  { name: "Howrah", lat: "22.5958", lng: "88.2636" },
  { name: "Jalpaiguri", lat: "26.5404", lng: "88.7193" },
  { name: "Jhargram", lat: "22.4550", lng: "86.9820" },
  { name: "Kalimpong", lat: "27.0594", lng: "88.4689" },
  { name: "Kolkata", lat: "22.5726", lng: "88.3639" },
  { name: "Malda", lat: "25.0108", lng: "88.1411" },
  { name: "Murshidabad", lat: "24.1750", lng: "88.2810" },
  { name: "Nadia", lat: "23.4735", lng: "88.5565" },
  { name: "North 24 Parganas", lat: "22.7209", lng: "88.4873" },
  { name: "Paschim Bardhaman", lat: "23.6889", lng: "86.9661" },
  { name: "Paschim Medinipur", lat: "22.4257", lng: "87.3199" },
  { name: "Purba Bardhaman", lat: "23.2324", lng: "87.8615" },
  { name: "Purba Medinipur", lat: "22.2911", lng: "87.7731" },
  { name: "Purulia", lat: "23.3321", lng: "86.3652" },
  { name: "South 24 Parganas", lat: "22.1352", lng: "88.4016" },
  { name: "Uttar Dinajpur", lat: "26.2974", lng: "88.1691" }
];

const parseHexWKB = (hex: string) => {
  if (!hex || typeof hex !== "string") return null;

  // Clean hex string
  const cleanHex = hex.replace(/^SRID=\d+;/, "").replace(/[^0-9a-fA-F]/g, "");

  // Needs at least 21 bytes (standard WKB) or 25 (EWKB)
  if (cleanHex.length < 42) return null;

  try {
    let offset = 0;

    // Check for Little Endian PostGIS EWKB header explicitly: 0101000020
    if (cleanHex.startsWith("0101000020")) {
      offset = 9;
    }
    // Check Standard WKB Point: 0101000000
    else if (cleanHex.startsWith("0101000000")) {
      offset = 5;
    }
    else {
      // Unknown header
      return null;
    }

    // Extract hex chunks for matches
    const lonHex = cleanHex.slice(offset * 2, offset * 2 + 16);
    const latHex = cleanHex.slice(offset * 2 + 16, offset * 2 + 32);

    if (lonHex.length !== 16 || latHex.length !== 16) return null;

    // Helper to parse double from hex LE
    const hexToFloat64 = (h: string) => {
      const b = new Uint8Array(h.match(/[\da-f]{2}/gi)!.map(s => parseInt(s, 16)));
      return new DataView(b.buffer).getFloat64(0, true);
    };

    const lon = hexToFloat64(lonHex);
    const lat = hexToFloat64(latHex);

    // Sanity check coordinates
    if (isNaN(lon) || isNaN(lat) || Math.abs(lon) > 180 || Math.abs(lat) > 90) {
      return null;
    }

    return { lat: lat.toString(), lng: lon.toString() };
  } catch (e) {
    return null;
  }
};

const getDistrictFromCoords = (lat: any, lng: any, geoPoint?: string) => {
  let fLat = parseFloat(lat);
  let fLng = parseFloat(lng);

  if (isNaN(fLat) || isNaN(fLng)) {
    const parsed = parseHexWKB(geoPoint || "");
    if (parsed) {
      fLat = parseFloat(parsed.lat);
      fLng = parseFloat(parsed.lng);
    }
  }

  // If still no coordinates, return placeholder or Other
  if (isNaN(fLat) || isNaN(fLng)) {
    return (lat === "" || lng === "") ? "" : "Other";
  }

  // Basic validation - if outside logical range, it's Other
  if (Math.abs(fLat) > 90 || Math.abs(fLng) > 180) return "Other";

  // Check West Bengal bounds (approx Lat 21-27, Lng 85-90)
  // If reversed (Lng around 25, Lat around 88), swap them
  if (fLng > 20 && fLng < 30 && fLat > 80 && fLat < 95) {
    const temp = fLat;
    fLat = fLng;
    fLng = temp;
  }

  const matched = WEST_BENGAL_DISTRICTS.find(d =>
    Math.abs(parseFloat(d.lat) - fLat) < 0.1 &&
    Math.abs(parseFloat(d.lng) - fLng) < 0.1
  );

  return matched ? matched.name : "Other";
};

const API_BASE = "https://api.clicknbit.in"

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
    fullscreen?: boolean
    vertical_content_url?: string
    square_content_url?: string
    compressed_content_url?: string
    geo_point?: string
    // New optional API fields
    area_names?: string[] | string
    radius_km?: number
    is_strict_location?: boolean
    relevance_expires_at?: string
    expires_at?: string
  } | null
  titleMaxLength?: number
  shortDescriptionMaxLength?: number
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

export default function NewsForm({
  token,
  onSuccess,
  editNews = null,
  titleMaxLength = 70,
  shortDescriptionMaxLength = 123
}: NewsFormProps) {
  const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [isLoadingDraft, setIsLoadingDraft] = useState(true)
  const [draftRestored, setDraftRestored] = useState(false)

  const [showImageCrop, setShowImageCrop] = useState(false)
  const [showVideoPicker, setShowVideoPicker] = useState(false)
  const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)

  // Initialize formData based on editNews
  // const initialFormData = {
  //   type_id: editNews?.type_id.toString() || "",
  //   title: editNews?.title || "",
  //   short_description: editNews?.short_description || "",
  //   long_description: editNews?.long_description || "",
  //   content_url: editNews?.content_url || "",
  //   // Auto-select content_type based on type_id
  //   content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
  //   redirect_url: editNews?.redirect_url || "",
  //   tags: editNews?.tags?.join(", ") || "",
  //   category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
  //   latitude: editNews?.latitude || "",
  //   longitude: editNews?.longitude || "",
  //   // New location / area fields for API
  //   area_names: editNews?.area_names ? 
  //     (Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names) 
  //     : "",
  //   radius_km: editNews?.radius_km ?? "",
  //   is_strict_location: editNews?.is_strict_location ?? false,
  //   is_active: editNews?.is_active ?? true,
  //   is_featured: editNews?.is_featured ?? false,
  //   is_breaking: editNews?.is_breaking ?? false,
  //   priority_score: editNews?.priority_score || 0.5,
  //   fullscreen: editNews?.fullscreen ?? false,
  //   vertical_content_url: editNews?.vertical_content_url || "",
  //   square_content_url: editNews?.square_content_url || "",
  //   compressed_content_url: editNews?.compressed_content_url || "",
  //   // Expiration fields
  //   relevance_expires_at: editNews?.relevance_expires_at || "",
  //   expires_at: editNews?.expires_at || "",
  // }
  // Initialize formData based on editNews
  const initialFormData = {
    type_id: editNews?.type_id.toString() || "",
    title: editNews?.title || "",
    short_description: editNews?.short_description || "",
    long_description: editNews?.long_description || "",
    content_url: editNews?.content_url || "",
    // Auto-select content_type based on type_id
    content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
    redirect_url: editNews?.redirect_url || "",
    tags: editNews?.tags?.join(", ") || "",
    category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
    // Parse coordinates from geo_point if latitude/longitude are missing (standard for EWKB/PostGIS)
    latitude: editNews?.latitude || parseHexWKB((editNews as any)?.geo_point)?.lat || "",
    longitude: editNews?.longitude || parseHexWKB((editNews as any)?.geo_point)?.lng || "",
    // New location / area fields for API
    area_names: editNews?.area_names ?
      (Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names)
      : "",
    radius_km: editNews?.radius_km?.toString() || "",
    is_strict_location: editNews?.is_strict_location ?? false,
    is_active: editNews?.is_active ?? true,
    is_featured: editNews?.is_featured ?? false,
    is_breaking: editNews?.is_breaking ?? false,
    priority_score: editNews?.priority_score || 0.5,
    fullscreen: editNews?.fullscreen ?? false,
    vertical_content_url: editNews?.vertical_content_url || "",
    square_content_url: editNews?.square_content_url || "",
    compressed_content_url: editNews?.compressed_content_url || "",
    // Expiration fields
    relevance_expires_at: editNews?.relevance_expires_at || "",
    expires_at: editNews?.expires_at || "",
    // Derived district from lat/lng or geo_point
    district: getDistrictFromCoords(editNews?.latitude, editNews?.longitude, (editNews as any)?.geo_point),
  };
  const [formData, setFormData] = useState(initialFormData)

  const [showPreview, setShowPreview] = useState(false)
  const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

  // Sync form when editNews prop arrives or changes
  useEffect(() => {
    if (editNews) {
      setFormData({
        type_id: editNews.type_id.toString() || "",
        title: editNews.title || "",
        short_description: editNews.short_description || "",
        long_description: editNews.long_description || "",
        content_url: editNews.content_url || "",
        content_type: editNews.content_type || (editNews.type_id === 1 ? "image" : editNews.type_id === 2 ? "video" : "text"),
        redirect_url: editNews.redirect_url || "",
        tags: editNews.tags?.join(", ") || "",
        category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
        latitude: editNews.latitude || parseHexWKB(editNews.geo_point || "")?.lat || "",
        longitude: editNews.longitude || parseHexWKB(editNews.geo_point || "")?.lng || "",
        area_names: editNews.area_names ? (Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names) : "",
        radius_km: editNews.radius_km?.toString() || "",
        is_strict_location: editNews.is_strict_location ?? false,
        is_active: editNews.is_active ?? true,
        is_featured: editNews.is_featured ?? false,
        is_breaking: editNews.is_breaking ?? false,
        priority_score: editNews.priority_score || 0.5,
        fullscreen: editNews.fullscreen ?? false,
        vertical_content_url: editNews.vertical_content_url || "",
        square_content_url: editNews.square_content_url || "",
        compressed_content_url: editNews.compressed_content_url || "",
        relevance_expires_at: editNews.relevance_expires_at || "",
        expires_at: editNews.expires_at || "",
        district: getDistrictFromCoords(editNews.latitude, editNews.longitude, editNews.geo_point),
      });
    }
  }, [editNews]);

  // Effect to auto-select Content Type based on News Type ID
  useEffect(() => {
    const typeId = parseInt(formData.type_id)
    let contentType = "text"

    if (typeId === 1) {
      contentType = "image"
    } else if (typeId === 2) {
      contentType = "video"
    } else {
      contentType = "text"
    }

    // Only update if content_type would change
    if (formData.content_type !== contentType) {
      setFormData(prev => ({
        ...prev,
        content_type: contentType,
        // Reset media URLs if content type changes
        content_url: contentType !== prev.content_type ? "" : prev.content_url,
        vertical_content_url: contentType !== prev.content_type ? "" : prev.vertical_content_url,
        square_content_url: contentType !== prev.content_type ? "" : prev.square_content_url,
        compressed_content_url: contentType !== prev.content_type ? "" : prev.compressed_content_url
      }));
    }
  }, [formData.type_id]);

  useEffect(() => {
    const loadData = async () => {
      if (editNews) {
        // For edit news, we already set the proper content_type in initialFormData
        setInitialContentTypeSet(true);
        setIsLoadingDraft(false);
        return;
      }
      try {
        const response = await fetch(`${API_BASE}/api/autosave/news`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        // if (response.ok) {
        //   const data = await response.json();
        //   const draft = data?.data?.[0] || data;
        //   if (draft && draft.title) {
        //     // Auto-select content_type for draft based on type_id
        //     const typeId = parseInt(draft.type_id?.toString() || "0")
        //     let contentType = "text"
        //     if (typeId === 1) {
        //       contentType = "image"
        //     } else if (typeId === 2) {
        //       contentType = "video"
        //     }

        //     setFormData((prev) => ({
        //       ...prev,
        //       ...draft,
        //       type_id: draft.type_id?.toString() || "",
        //       content_type: contentType,
        //       tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
        //       category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
        //       // restore new fields (normalize arrays -> comma string for area_names)
        //       area_names: draft.area_names ? 
        //         (Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names) 
        //         : "",
        //       radius_km: draft.radius_km ?? "",
        //       is_strict_location: draft.is_strict_location ?? false,
        //       relevance_expires_at: draft.relevance_expires_at || "",
        //       expires_at: draft.expires_at || "",
        //     }));
        //     setDraftRestored(true);
        //   }
        // }

        if (response.ok) {
          const data = await response.json();
          const draft = data?.data?.[0] || data;
          if (draft && draft.title) {
            // Auto-select content_type for draft based on type_id
            const typeId = parseInt(draft.type_id?.toString() || "0")
            let contentType = "text"
            if (typeId === 1) {
              contentType = "image"
            } else if (typeId === 2) {
              contentType = "video"
            }

            setFormData((prev) => ({
              ...prev,
              ...draft,
              type_id: draft.type_id?.toString() || "",
              content_type: contentType,
              tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
              category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
              // restore new fields
              area_names: draft.area_names ?
                (Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names)
                : "",
              radius_km: draft.radius_km?.toString() || "",
              is_strict_location: draft.is_strict_location ?? false,
              relevance_expires_at: draft.relevance_expires_at || "",
              expires_at: draft.expires_at || "",
              district: getDistrictFromCoords(draft.latitude, draft.longitude, draft.geo_point),
              // Also ensure coordinates are extracted into form state if available in geo_point
              ...(parseHexWKB(draft.geo_point) || {})
            }));
            setDraftRestored(true);
          }
        }
      } catch (err) {
        console.error("Failed to load draft:", err);
      } finally {
        setIsLoadingDraft(false);
      }
    };
    loadData();
  }, [token, editNews]);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catsRes] = await Promise.all([
          fetch(`${API_BASE}/api/categories`)
        ])
        const catsData = await catsRes.json()
        setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
      } catch (err) {
        console.error("Metadata fetch error:", err)
      }
    }
    fetchMetadata()
  }, [token])

  const handleMediaUpload = async (
    url: string,
    blobFile?: File
  ) => {
    console.log("blobFile", blobFile);

    // Always store original URL (DB-safe)
    setFormData(prev => ({ ...prev, content_url: url }));

    // IMAGE FLOW
    if (formData.content_type === "image") {
      // CASE 1: We received a File (best case)
      if (blobFile instanceof File) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setTempMediaUrl(event.target.result as string);
            setShowImageCrop(true);
          }
        };
        reader.readAsDataURL(blobFile);
        return;
      }

      // CASE 2: No file provided → fetch remote image
      try {
        const res = await fetch(url);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);

        setTempMediaUrl(blobUrl);
        setShowImageCrop(true);
      } catch (err) {
        console.error("Image blob conversion failed:", err);
        // Fallback (may fail if CORS)
        setTempMediaUrl(url);
        setShowImageCrop(true);
      }

      return;
    }

    // VIDEO FLOW (unchanged)
    if (formData.content_type === "video") {
      setTempMediaUrl(url);
      setShowVideoPicker(true);
    }
  };

  const onCropComplete = async ({ vertical, horizontal }: any) => {
    setLoading(true);
    setError("");

    try {
      const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
      if (!sourceForCompression) throw new Error("No source found for thumbnail processing");

      const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, {
        maxWidth: 10,
        maxHeight: 10,
        quality: 0.2
      });

      const vFormData = new FormData();
      vFormData.append("image", vertical.file);
      vFormData.append("folder", "images/original");

      const sFormData = new FormData();
      sFormData.append("image", horizontal.file);
      sFormData.append("folder", "images/square");

      const cFormData = new FormData();
      cFormData.append("image", compressedResult.file);
      cFormData.append("folder", "images/compressed");

      const [vRes, sRes, cRes] = await Promise.all([
        fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
        fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
        fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
      ]);

      if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");

      const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);

      const vUrl = vJson.data?.url || vJson.url;
      const sUrl = sJson.data?.url || sJson.url;
      const cUrl = cJson.data?.url || cJson.url;

      setFormData(prev => ({
        ...prev,
        vertical_content_url: vUrl,
        square_content_url: sUrl,
        compressed_content_url: cUrl,
        // FIX: If video, keep the original video URL. If image, use the vertical crop.
        content_url: prev.content_type === "video" ? prev.content_url : vUrl
      }));

    } catch (err) {
      console.error(err);
      setError("Failed to process and upload thumbnails.");
    } finally {
      setLoading(false);
      setShowImageCrop(false);
      setShowVideoPicker(false);
    }
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError("");

  //   try {
  //     // Build payload matching backend expectations
  //     const payload: any = {
  //       type_id: parseInt(formData.type_id),
  //       title: formData.title,
  //       short_description: formData.short_description,
  //       long_description: formData.long_description,
  //       content_type: formData.content_type,
  //       content_url: formData.content_url,
  //       redirect_url: formData.redirect_url,
  //       is_active: formData.is_active,
  //       is_featured: formData.is_featured,
  //       is_breaking: formData.is_breaking,
  //       fullscreen: formData.fullscreen,
  //       priority_score: parseFloat(formData.priority_score.toString()),
  //       tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()).filter(t => t) : [],
  //       category: formData.category,
  //       // Add latitude/longitude separately for backend to convert to geo_point
  //       latitude: formData.latitude ? parseFloat(formData.latitude) : null,
  //       longitude: formData.longitude ? parseFloat(formData.longitude) : null,
  //       // Location / area fields
  //       area_names: formData.area_names ? formData.area_names.split(",").map((a: string) => a.trim()).filter((a: string) => a) : [],
  //       // radius_km: formData.radius_km !== "" ? parseFloat(formData.radius_km.toString()) : null,
  //         radius_km: formData.radius_km !== "" && formData.radius_km !== "0" ? 
  // parseFloat(formData.radius_km.toString()) : 
  // null,
  //       is_strict_location: formData.is_strict_location,
  //       // Expiration dates
  //       relevance_expires_at: formData.relevance_expires_at || null,
  //       expires_at: formData.expires_at || null,
  //       // Image thumbnails
  //       vertical_content_url: formData.vertical_content_url,
  //       square_content_url: formData.square_content_url,
  //       compressed_content_url: formData.compressed_content_url,

  //     };

  //     // Add conditional validation based on content_type
  //     if (formData.content_type !== 'text' && !formData.content_url) {
  //       setError("Content URL is required for image/video types");
  //       setLoading(false);
  //       return;
  //     }

  //     if ((formData.content_type === 'image' || formData.content_type === 'video') && 
  //         (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url)) {
  //       setError("Vertical, square, and compressed thumbnails are required for image/video content");
  //       setLoading(false);
  //       return;
  //     }

  //     // Validate priority score
  //     const priorityScore = parseFloat(formData.priority_score.toString());
  //     if (priorityScore < 0 || priorityScore > 1) {
  //       setError("Priority score must be between 0 and 1");
  //       setLoading(false);
  //       return;
  //     }

  //     // Remove empty values
  //     Object.keys(payload).forEach(key => {
  //       if (payload[key] === null || payload[key] === undefined || payload[key] === "") {
  //         delete payload[key];
  //       }
  //     });

  //     const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
  //       method: editNews ? "PUT" : "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`
  //       },
  //       body: JSON.stringify(payload),
  //     });

  //     if (!response.ok) {
  //       const errData = await response.json();
  //       throw new Error(errData.message || "Submission failed");
  //     }

  //     onSuccess();
  //   } catch (err: any) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Create geo_point string from latitude/longitude
      let geoPoint = null;
      if (formData.latitude && formData.longitude) {
        // Backend expects: POINT(longitude latitude)
        geoPoint = `POINT(${formData.longitude} ${formData.latitude})`;
      }

      // Build payload matching backend expectations
      const payload: any = {
        type_id: parseInt(formData.type_id),
        title: formData.title,
        short_description: formData.short_description,
        long_description: formData.long_description,
        content_type: formData.content_type,
        content_url: formData.content_url,
        redirect_url: formData.redirect_url,
        tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()).filter(t => t) : [],
        category: formData.category,
        area_names: formData.area_names ? formData.area_names.split(",").map((a: string) => a.trim()).filter((a: string) => a) : [],
        radius_km: formData.radius_km !== "" && formData.radius_km !== "0" ?
          parseFloat(formData.radius_km.toString()) :
          null,
        is_strict_location: formData.is_strict_location,
        is_active: formData.is_active,
        is_featured: formData.is_featured,
        is_breaking: formData.is_breaking,
        priority_score: parseFloat(formData.priority_score.toString()),
        relevance_expires_at: formData.relevance_expires_at || null,
        expires_at: formData.expires_at || null,
        fullscreen: formData.fullscreen,
        vertical_content_url: formData.vertical_content_url,
        square_content_url: formData.square_content_url,
        compressed_content_url: formData.compressed_content_url,
        geo_point: geoPoint  // ADD THIS LINE - send geo_point instead of latitude/longitude
      };

      // Add conditional validation based on content_type
      if (formData.content_type !== 'text' && !formData.content_url) {
        setError("Content URL is required for image/video types");
        setLoading(false);
        return;
      }

      if ((formData.content_type === 'image' || formData.content_type === 'video') &&
        (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url)) {
        setError("Vertical, square, and compressed thumbnails are required for image/video content");
        setLoading(false);
        return;
      }

      // Validate priority score
      const priorityScore = parseFloat(formData.priority_score.toString());
      if (priorityScore < 0 || priorityScore > 1) {
        setError("Priority score must be between 0 and 1");
        setLoading(false);
        return;
      }

      // Remove empty values
      Object.keys(payload).forEach(key => {
        // Keep null for geo_point so backend can reset it if "Other" is selected
        if (key === 'geo_point' && payload[key] === null) return;

        if (payload[key] === null || payload[key] === undefined || payload[key] === "") {
          delete payload[key];
        }
      });

      const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
        method: editNews ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Submission failed");
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const titleCharCount = formData.title.length
  const shortDescCharCount = formData.short_description.length
  const priorityScore = parseFloat(formData.priority_score.toString())

  if (isLoadingDraft) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error and warning messages */}
      {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
      {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}

      {/* Validation warnings */}
      {formData.content_type !== 'text' && !formData.content_url && (
        <Alert variant="destructive">
          <AlertDescription>
            Content URL is required for {formData.content_type} content type
          </AlertDescription>
        </Alert>
      )}

      {(formData.content_type === 'image' || formData.content_type === 'video') &&
        (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url) && (
          <Alert variant="destructive">
            <AlertDescription>
              Please upload and crop thumbnails (vertical, square, and compressed) for {formData.content_type} content
            </AlertDescription>
          </Alert>
        )}

      {priorityScore < 0 || priorityScore > 1 ? (
        <Alert variant="destructive">
          <AlertDescription>
            Priority score must be between 0 and 1
          </AlertDescription>
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">News Type *</label>
          <select
            value={formData.type_id}
            onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
            className="w-full px-3 py-2 border rounded-md bg-background"
            required
          >
            <option value="">Select type</option>
            <option value="1">Image</option>
            <option value="2">Video</option>
            <option value="3">Text</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Category *</label>
          <select
            multiple
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
            className="w-full px-3 py-2 border rounded-md bg-background"
            required
          >
            {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center justify-between">
          <span>Title *</span>
          <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
            {titleCharCount}/{titleMaxLength}
          </span>
        </label>
        <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center justify-between">
          <span>Short Description *</span>
          <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
            {shortDescCharCount}/{shortDescriptionMaxLength}
          </span>
        </label>
        <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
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
        <div className="space-y-2 border p-4 rounded-md bg-slate-50">
          <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
          <MediaUpload
            token={token}
            mediaType={formData.content_type as "image" | "video"}
            onUploadSuccess={handleMediaUpload}
            currentUrl={formData.content_url}
          />

          {(formData.vertical_content_url || formData.square_content_url) && (
            <div className="mt-4 bg-white p-3 rounded border shadow-sm">
              <div className="flex gap-4 items-center justify-center">
                {formData.vertical_content_url && (
                  <div className="text-center">
                    <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
                    <img src={formData.vertical_content_url} className="h-32 w-auto border rounded shadow-sm" alt="Vertical" />
                  </div>
                )}
                {formData.square_content_url && (
                  <div className="text-center">
                    <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
                    <img src={formData.square_content_url} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Square" />
                  </div>
                )}
              </div>

              <div className="mt-3 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTempMediaUrl(formData.vertical_content_url || formData.content_url);
                    setShowImageCrop(true);
                  }}
                >
                  ✎ Edit Crop / Re-crop Images
                </Button>
              </div>
            </div>
          )}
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
              placeholder="https://example.com/image.png"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Area Names (comma-separated)</label>
          <Input
            value={formData.area_names}
            onChange={(e) => setFormData({ ...formData, area_names: e.target.value })}
            placeholder="Neighborhood A, Neighborhood B"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Radius (km)</label>
          <Input
            type="number"
            step="any"
            value={formData.radius_km}
            onChange={(e) => setFormData({ ...formData, radius_km: e.target.value })}
            placeholder="e.g., 5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Relevance Expires At</label>
          <Input
            type="datetime-local"
            value={formData.relevance_expires_at}
            onChange={(e) => setFormData({ ...formData, relevance_expires_at: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Expires At</label>
          <Input
            type="datetime-local"
            value={formData.expires_at}
            onChange={(e) => setFormData({ ...formData, expires_at: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">District (West Bengal) *</label>
        <select
          value={(formData as any).district}
          onChange={(e) => {
            const districtName = e.target.value;
            if (districtName === "Other") {
              setFormData({
                ...formData,
                district: "Other",
                latitude: "",
                longitude: ""
              } as any);
              return;
            }
            const district = WEST_BENGAL_DISTRICTS.find(d => d.name === districtName);
            if (district) {
              setFormData({
                ...formData,
                district: districtName,
                latitude: district.lat,
                longitude: district.lng
              } as any);
            } else {
              setFormData({
                ...formData,
                district: "",
                latitude: "",
                longitude: ""
              } as any);
            }
          }}
          className="w-full px-3 py-2 border rounded-md bg-background"
          required
        >
          <option value="">Select a district</option>
          <option value="Other">Other (No Location)</option>
          {WEST_BENGAL_DISTRICTS.map((district) => (
            <option key={district.name} value={district.name}>
              {district.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Coordinates will be automatically sent: {formData.latitude && formData.longitude ?
            `${parseFloat(formData.latitude).toFixed(4)}, ${parseFloat(formData.longitude).toFixed(4)}` :
            "None"}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
          Active
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
          Breaking
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
          Fullscreen
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={formData.is_strict_location} onChange={(e) => setFormData({ ...formData, is_strict_location: e.target.checked })} />
          Strict Location
        </label>
        <div className="space-y-2">
          <label className="text-sm font-medium">Priority</label>
          <Input
            type="number"
            min="0"
            max="1"
            step="0.1"
            value={formData.priority_score}
            onChange={(e) => setFormData({ ...formData, priority_score: parseFloat(e.target.value) || 0.5 })}
          />
        </div>
      </div>

      <div className="flex gap-2 pt-6">
        <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
        <Button
          type="submit"
          disabled={
            loading ||
            !formData.content_url ||
            (formData.content_type !== 'text' &&
              (!formData.vertical_content_url ||
                !formData.square_content_url ||
                !formData.compressed_content_url)) ||
            priorityScore < 0 ||
            priorityScore > 1
          }
          className="flex-1"
        >
          {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
        </Button>
      </div>

      <DualCropper
        open={showImageCrop}
        image={tempMediaUrl ?? ""}
        onClose={() => setShowImageCrop(false)}
        onDone={onCropComplete}
      />

      <VideoThumbnailPicker
        open={showVideoPicker}
        videoUrl={tempMediaUrl}
        onClose={() => setShowVideoPicker(false)}
        onDone={onCropComplete}
      />

      <ContentPreviewModal
        open={showPreview}
        onClose={() => setShowPreview(false)}
        data={{
          ...formData,
          type: "news",
          content_url: formData.vertical_content_url || formData.content_url
        }}
      />
    </form>
  )
}