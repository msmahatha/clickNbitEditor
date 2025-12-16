// // // "use client"

// // // import { useEffect } from "react"

// // // import { useState } from "react"

// // // import type React from "react"
// // // import { Button } from "@/components/ui/button"
// // // import { Input } from "@/components/ui/input"
// // // import { Textarea } from "@/components/ui/textarea"
// // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // import MediaUpload from "./media-upload"
// // // import ContentPreviewModal from "./content-preview-modal"

// // // const API_BASE = "https://api.clicknbit.in"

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
// // //   } | null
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
// // //   return text
// // //     .trim()
// // //     .split(/\s+/)
// // //     .filter((word) => word.length > 0).length
// // // }

// // // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // //   const [categories, setCategories] = useState<Category[]>([])
// // //   const [loading, setLoading] = useState(false)
// // //   const [error, setError] = useState("")
// // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // //   const [draftRestored, setDraftRestored] = useState(false)
// // //   const [formData, setFormData] = useState({
// // //     type_id: editNews?.type_id.toString() || "",
// // //     title: editNews?.title || "",
// // //     short_description: editNews?.short_description || "",
// // //     long_description: editNews?.long_description || "",
// // //     content_url: editNews?.content_url || "",
// // //     content_type: editNews?.content_type || "text",
// // //     redirect_url: editNews?.redirect_url || "",
// // //     tags: editNews?.tags?.join(", ") || "",
// // //     category: editNews?.category || "",
// // //     latitude: editNews?.latitude || "",
// // //     longitude: editNews?.longitude || "",
// // //     is_active: editNews?.is_active ?? true,
// // //     is_featured: editNews?.is_featured ?? false,
// // //     is_breaking: editNews?.is_breaking ?? false,
// // //     priority_score: editNews?.priority_score || 0,
// // //   })
// // //   const [showPreview, setShowPreview] = useState(false)

// // //   useEffect(() => {
// // //     const loadDraft = async () => {
// // //       if (editNews) {
// // //         console.log("[v0] Editing mode - skipping draft load")
// // //         setIsLoadingDraft(false)
// // //         return
// // //       }

// // //       try {
// // //         console.log("[v0] Loading draft from API...")
// // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         })

// // //         console.log("[v0] Draft load response status:", response.status)

// // //         if (response.ok) {
// // //           const data = await response.json()
// // //           console.log("[v0] Draft data received:", data)

// // //           const draft = data?.data?.[0] || data
// // //           console.log("[v0] Extracted draft:", draft)

// // //           if (draft && draft.title) {
// // //             console.log("[v0] Restoring draft to form")
// // //             setFormData({
// // //               type_id: draft.type_id?.toString() || "",
// // //               title: draft.title || "",
// // //               short_description: draft.short_description || "",
// // //               long_description: draft.long_description || "",
// // //               content_url: draft.content_url || "",
// // //               content_type: draft.content_type || "text",
// // //               redirect_url: draft.redirect_url || "",
// // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // //               category: draft.category || "",
// // //               latitude: draft.latitude || "",
// // //               longitude: draft.longitude || "",
// // //               is_active: draft.is_active ?? true,
// // //               is_featured: draft.is_featured ?? false,
// // //               is_breaking: draft.is_breaking ?? false,
// // //               priority_score: draft.priority_score || 0,
// // //             })
// // //             setDraftRestored(true)
// // //             console.log("[v0] Draft restored successfully")
// // //           } else {
// // //             console.log("[v0] No draft to restore (empty or no title)")
// // //           }
// // //         }
// // //       } catch (err) {
// // //         console.error("[v0] Failed to load draft:", err)
// // //       } finally {
// // //         setIsLoadingDraft(false)
// // //       }
// // //     }

// // //     loadDraft()
// // //   }, [token, editNews])

// // //   const autosave = async (data: typeof formData) => {
// // //     if (editNews) {
// // //       console.log("[v0] Editing mode - skipping autosave")
// // //       return
// // //     }

// // //     console.log("[v0] Autosave triggered")
// // //     console.log("[v0] Current form data:", data)

// // //     try {
// // //       let geoPoint = null
// // //       if (data.latitude && data.longitude) {
// // //         const lat = Number.parseFloat(data.latitude)
// // //         const lon = Number.parseFloat(data.longitude)
// // //         if (!isNaN(lat) && !isNaN(lon)) {
// // //           geoPoint = `POINT(${lon} ${lat})`
// // //         }
// // //       }

// // //       const payload = {
// // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // //         title: data.title,
// // //         short_description: data.short_description,
// // //         long_description: data.long_description,
// // //         content_url: data.content_url,
// // //         content_type: data.content_type,
// // //         redirect_url: data.redirect_url,
// // //         tags: data.tags
// // //           .split(",")
// // //           .map((t) => t.trim())
// // //           .filter((t) => t),
// // //         category: data.category,
// // //         geo_point: geoPoint,
// // //         is_active: data.is_active,
// // //         is_featured: data.is_featured,
// // //         is_breaking: data.is_breaking,
// // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // //       }

// // //       console.log("[v0] Checking if draft exists...")
// // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // //         headers: { Authorization: `Bearer ${token}` },
// // //       })

// // //       console.log("[v0] Check response status:", checkResponse.status)
// // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // //       console.log("[v0] Full check data:", checkData)

// // //       const draftRecord = checkData?.data?.[0] || checkData
// // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // //       console.log(
// // //         "[v0] Draft exists:",
// // //         !!draftExists,
// // //         "- news_id:",
// // //         draftRecord?.news_id,
// // //         "admin_id:",
// // //         draftRecord?.admin_id,
// // //       )

// // //       const method = draftExists ? "PATCH" : "POST"
// // //       console.log("[v0] Using method:", method)
// // //       console.log("[v0] Autosave payload:", payload)

// // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //         method,
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //           Authorization: `Bearer ${token}`,
// // //         },
// // //         body: JSON.stringify(payload),
// // //       })

// // //       console.log("[v0] Autosave response status:", response.status)

// // //       if (response.ok) {
// // //         const result = await response.json()
// // //         console.log("[v0] Autosave successful:", result)
// // //       } else {
// // //         const errorText = await response.text()
// // //         console.error("[v0] Autosave failed:", errorText)
// // //       }
// // //     } catch (err) {
// // //       console.error("[v0] Autosave error:", err)
// // //     }
// // //   }

// // //   useEffect(() => {
// // //     if (isLoadingDraft || editNews) {
// // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // //       return
// // //     }

// // //     console.log("[v0] Form data changed, setting up autosave timer")

// // //     const timer = setTimeout(() => {
// // //       console.log("[v0] Autosave timer fired")
// // //       autosave(formData)
// // //     }, 1000)

// // //     return () => {
// // //       clearTimeout(timer)
// // //     }
// // //   }, [formData, isLoadingDraft, editNews])

// // //   useEffect(() => {
// // //     if (editNews) {
// // //       setFormData({
// // //         type_id: editNews.type_id.toString(),
// // //         title: editNews.title,
// // //         short_description: editNews.short_description,
// // //         long_description: editNews.long_description,
// // //         content_url: editNews.content_url,
// // //         content_type: editNews.content_type,
// // //         redirect_url: editNews.redirect_url,
// // //         tags: editNews.tags.join(", "),
// // //         category: editNews.category,
// // //         latitude: editNews.latitude,
// // //         longitude: editNews.longitude,
// // //         is_active: editNews.is_active,
// // //         is_featured: editNews.is_featured,
// // //         is_breaking: editNews.is_breaking,
// // //         priority_score: editNews.priority_score,
// // //       })
// // //     }
// // //   }, [editNews])

// // //   useEffect(() => {
// // //     const fetchNewsTypes = async () => {
// // //       try {
// // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         })
// // //         const data = await response.json()
// // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // //       } catch (err) {
// // //         console.error("Failed to fetch news types:", err)
// // //       }
// // //     }

// // //     const fetchCategories = async () => {
// // //       try {
// // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // //         const data = await response.json()
// // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // //       } catch (err) {
// // //         console.error("Failed to fetch categories:", err)
// // //       }
// // //     }

// // //     fetchNewsTypes()
// // //     fetchCategories()
// // //   }, [token])

// // //   const handleSubmit = async (e: React.FormEvent) => {
// // //     e.preventDefault()
// // //     setError("")
// // //     setLoading(true)

// // //     try {
// // //       if (!formData.type_id) {
// // //         throw new Error("Format ID is required")
// // //       }

// // //       if (!formData.title.trim()) {
// // //         throw new Error("Title is required")
// // //       }

// // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // //         throw new Error("Media is required")
// // //       }

// // //       let geoPoint = null
// // //       if (formData.latitude && formData.longitude) {
// // //         const lat = Number.parseFloat(formData.latitude)
// // //         const lon = Number.parseFloat(formData.longitude)
// // //         if (!isNaN(lat) && !isNaN(lon)) {
// // //           geoPoint = `POINT(${lon} ${lat})`
// // //         }
// // //       }

// // //       const payload = {
// // //         ...formData,
// // //         type_id: Number.parseInt(formData.type_id),
// // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // //         geo_point: geoPoint,
// // //       }

// // //       delete (payload as any).latitude
// // //       delete (payload as any).longitude

// // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// // //       const method = editNews ? "PUT" : "POST"

// // //       console.log("[v0] Submitting news with method:", method)
// // //       console.log("[v0] Submission payload:", payload)

// // //       const response = await fetch(url, {
// // //         method,
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //           Authorization: `Bearer ${token}`,
// // //         },
// // //         body: JSON.stringify(payload),
// // //       })

// // //       console.log("[v0] Submission response status:", response.status)

// // //       if (!response.ok) {
// // //         const data = await response.json()
// // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // //       }

// // //       if (!editNews) {
// // //         console.log("[v0] Deleting autosave draft...")
// // //         try {
// // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // //             method: "DELETE",
// // //             headers: { Authorization: `Bearer ${token}` },
// // //           })
// // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // //         } catch (err) {
// // //           console.error("[v0] Failed to delete draft:", err)
// // //         }
// // //       }

// // //       console.log("[v0] News submission successful")
// // //       onSuccess()
// // //     } catch (err) {
// // //       console.error("[v0] Submission error:", err)
// // //       setError(err instanceof Error ? err.message : "An error occurred")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   const titleWordCount = countWords(formData.title)
// // //   const shortDescWordCount = countWords(formData.short_description)

// // //   if (isLoadingDraft) {
// // //     return (
// // //       <div className="flex items-center justify-center p-8">
// // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // //       </div>
// // //     )
// // //   }

// // //   return (
// // //     <form onSubmit={handleSubmit} className="space-y-4">
// // //       {error && (
// // //         <Alert variant="destructive">
// // //           <AlertDescription>{error}</AlertDescription>
// // //         </Alert>
// // //       )}

// // //       {draftRestored && !editNews && (
// // //         <Alert>
// // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // //         </Alert>
// // //       )}

// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">News Type *</label>
// // //           <select
// // //             value={formData.type_id}
// // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             <option value="">Select a type</option>
// // //             {newsTypes.map((type) => (
// // //               <option key={type.type_id} value={type.type_id}>
// // //                 {type.name}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>

// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Category *</label>
// // //           <select
// // //             value={formData.category}
// // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             <option value="">Select a category</option>
// // //             {categories
// // //               .filter((cat) => cat?.category_name)
// // //               .map((cat) => (
// // //                 <option key={cat.id} value={cat.category_name}>
// // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // //                 </option>
// // //               ))}
// // //           </select>
// // //         </div>
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Title *</span>
// // //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// // //         </label>
// // //         <Input
// // //           value={formData.title}
// // //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // //           placeholder="News headline"
// // //           required
// // //         />
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Short Description *</span>
// // //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// // //         </label>
// // //         <Textarea
// // //           value={formData.short_description}
// // //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// // //           placeholder="Brief summary"
// // //           rows={2}
// // //           required
// // //         />
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium">Long Description</label>
// // //         <Textarea
// // //           value={formData.long_description}
// // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // //           placeholder="Detailed description (optional)"
// // //           rows={3}
// // //         />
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

// // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">
// // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // //           </label>
// // //           <MediaUpload
// // //             token={token}
// // //             mediaType={formData.content_type as "image" | "video"}
// // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // //             currentUrl={formData.content_url}
// // //           />
// // //         </div>
// // //       )}

// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //         {formData.content_type === "text" && (
// // //           <div className="space-y-2">
// // //             <label className="text-sm font-medium">Content URL</label>
// // //             <Input
// // //               type="url"
// // //               value={formData.content_url}
// // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // //               placeholder="https://example.com"
// // //             />
// // //           </div>
// // //         )}

// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Redirect URL</label>
// // //           <Input
// // //             type="url"
// // //             value={formData.redirect_url}
// // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // //             placeholder="https://example.com"
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // //         <Input
// // //           value={formData.tags}
// // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // //           placeholder="tag1, tag2, tag3"
// // //         />
// // //       </div>

// // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Latitude</label>
// // //           <Input
// // //             type="number"
// // //             step="any"
// // //             value={formData.latitude}
// // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // //             placeholder="e.g., 40.7128"
// // //           />
// // //         </div>
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Longitude</label>
// // //           <Input
// // //             type="number"
// // //             step="any"
// // //             value={formData.longitude}
// // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // //             placeholder="e.g., -74.0060"
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // //         <label className="flex items-center gap-2">
// // //           <input
// // //             type="checkbox"
// // //             checked={formData.is_active}
// // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // //             className="rounded"
// // //           />
// // //           <span className="text-sm">Active</span>
// // //         </label>
// // //         <label className="flex items-center gap-2">
// // //           <input
// // //             type="checkbox"
// // //             checked={formData.is_featured}
// // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // //             className="rounded"
// // //           />
// // //           <span className="text-sm">Featured</span>
// // //         </label>
// // //         <label className="flex items-center gap-2">
// // //           <input
// // //             type="checkbox"
// // //             checked={formData.is_breaking}
// // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // //             className="rounded"
// // //           />
// // //           <span className="text-sm">Breaking</span>
// // //         </label>
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Priority</label>
// // //           <Input
// // //             type="number"
// // //             min="0"
// // //             max="10"
// // //             step="0.5"
// // //             value={formData.priority_score}
// // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="flex gap-2 pt-4">
// // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // //           Preview
// // //         </Button>
// // //         <Button type="submit" disabled={loading} className="flex-1">
// // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // //         </Button>
// // //       </div>

// // //       <ContentPreviewModal
// // //         open={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         data={{
// // //           type: "news",
// // //           title: formData.title,
// // //           short_description: formData.short_description,
// // //           content_url: formData.content_url,
// // //           content_type: formData.content_type,
// // //           category: formData.category,
// // //           is_breaking: formData.is_breaking,
// // //           is_featured: formData.is_featured,
// // //         }}
// // //       />
// // //     </form>
// // //   )
// // // }

// // "use client"

// // import { useEffect } from "react"
// // import { useState } from "react"
// // import type React from "react"
// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import MediaUpload from "./media-upload"
// // import ContentPreviewModal from "./content-preview-modal"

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
// //   } | null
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

// // const countWords = (text: string): number => {
// //   return text
// //     .trim()
// //     .split(/\s+/)
// //     .filter((word) => word.length > 0).length
// // }

// // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// //   const [categories, setCategories] = useState<Category[]>([])
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// //   const [draftRestored, setDraftRestored] = useState(false)
// //   const [formData, setFormData] = useState({
// //     type_id: editNews?.type_id.toString() || "",
// //     title: editNews?.title || "",
// //     short_description: editNews?.short_description || "",
// //     long_description: editNews?.long_description || "",
// //     content_url: editNews?.content_url || "",
// //     content_type: editNews?.content_type || "text",
// //     redirect_url: editNews?.redirect_url || "",
// //     tags: editNews?.tags?.join(", ") || "",
// //     category: editNews?.category || "",
// //     latitude: editNews?.latitude || "",
// //     longitude: editNews?.longitude || "",
// //     is_active: editNews?.is_active ?? true,
// //     is_featured: editNews?.is_featured ?? false,
// //     is_breaking: editNews?.is_breaking ?? false,
// //     priority_score: editNews?.priority_score || 0,
// //   })
// //   const [showPreview, setShowPreview] = useState(false)
// //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

// //   useEffect(() => {
// //     const loadDraft = async () => {
// //       if (editNews) {
// //         console.log("[v0] Editing mode - skipping draft load")
// //         setIsLoadingDraft(false)
// //         return
// //       }

// //       try {
// //         console.log("[v0] Loading draft from API...")
// //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         })

// //         console.log("[v0] Draft load response status:", response.status)

// //         if (response.ok) {
// //           const data = await response.json()
// //           console.log("[v0] Draft data received:", data)

// //           const draft = data?.data?.[0] || data
// //           console.log("[v0] Extracted draft:", draft)

// //           if (draft && draft.title) {
// //             console.log("[v0] Restoring draft to form")
// //             setFormData({
// //               type_id: draft.type_id?.toString() || "",
// //               title: draft.title || "",
// //               short_description: draft.short_description || "",
// //               long_description: draft.long_description || "",
// //               content_url: draft.content_url || "",
// //               content_type: draft.content_type || "text",
// //               redirect_url: draft.redirect_url || "",
// //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// //               category: draft.category || "",
// //               latitude: draft.latitude || "",
// //               longitude: draft.longitude || "",
// //               is_active: draft.is_active ?? true,
// //               is_featured: draft.is_featured ?? false,
// //               is_breaking: draft.is_breaking ?? false,
// //               priority_score: draft.priority_score || 0,
// //             })
// //             setDraftRestored(true)
// //             console.log("[v0] Draft restored successfully")
// //           } else {
// //             console.log("[v0] No draft to restore (empty or no title)")
// //           }
// //         }
// //       } catch (err) {
// //         console.error("[v0] Failed to load draft:", err)
// //       } finally {
// //         setIsLoadingDraft(false)
// //       }
// //     }

// //     loadDraft()
// //   }, [token, editNews])

// //   // Effect to handle content_type from editNews
// //   useEffect(() => {
// //     if (editNews && !initialContentTypeSet) {
// //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)
      
// //       // Auto-select content_type based on editNews
// //       if (editNews.content_type) {
// //         setFormData(prev => ({
// //           ...prev,
// //           content_type: editNews.content_type
// //         }))
// //         setInitialContentTypeSet(true)
// //       }
// //     }
// //   }, [editNews, initialContentTypeSet])

// //   const autosave = async (data: typeof formData) => {
// //     if (editNews) {
// //       console.log("[v0] Editing mode - skipping autosave")
// //       return
// //     }

// //     console.log("[v0] Autosave triggered")
// //     console.log("[v0] Current form data:", data)

// //     try {
// //       let geoPoint = null
// //       if (data.latitude && data.longitude) {
// //         const lat = Number.parseFloat(data.latitude)
// //         const lon = Number.parseFloat(data.longitude)
// //         if (!isNaN(lat) && !isNaN(lon)) {
// //           geoPoint = `POINT(${lon} ${lat})`
// //         }
// //       }

// //       const payload = {
// //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// //         title: data.title,
// //         short_description: data.short_description,
// //         long_description: data.long_description,
// //         content_url: data.content_url,
// //         content_type: data.content_type,
// //         redirect_url: data.redirect_url,
// //         tags: data.tags
// //           .split(",")
// //           .map((t) => t.trim())
// //           .filter((t) => t),
// //         category: data.category,
// //         geo_point: geoPoint,
// //         is_active: data.is_active,
// //         is_featured: data.is_featured,
// //         is_breaking: data.is_breaking,
// //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// //       }

// //       console.log("[v0] Checking if draft exists...")
// //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       })

// //       console.log("[v0] Check response status:", checkResponse.status)
// //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// //       console.log("[v0] Full check data:", checkData)

// //       const draftRecord = checkData?.data?.[0] || checkData
// //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// //       console.log(
// //         "[v0] Draft exists:",
// //         !!draftExists,
// //         "- news_id:",
// //         draftRecord?.news_id,
// //         "admin_id:",
// //         draftRecord?.admin_id,
// //       )

// //       const method = draftExists ? "PATCH" : "POST"
// //       console.log("[v0] Using method:", method)
// //       console.log("[v0] Autosave payload:", payload)

// //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify(payload),
// //       })

// //       console.log("[v0] Autosave response status:", response.status)

// //       if (response.ok) {
// //         const result = await response.json()
// //         console.log("[v0] Autosave successful:", result)
// //       } else {
// //         const errorText = await response.text()
// //         console.error("[v0] Autosave failed:", errorText)
// //       }
// //     } catch (err) {
// //       console.error("[v0] Autosave error:", err)
// //     }
// //   }

// //   useEffect(() => {
// //     if (isLoadingDraft || editNews) {
// //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// //       return
// //     }

// //     console.log("[v0] Form data changed, setting up autosave timer")

// //     const timer = setTimeout(() => {
// //       console.log("[v0] Autosave timer fired")
// //       autosave(formData)
// //     }, 1000)

// //     return () => {
// //       clearTimeout(timer)
// //     }
// //   }, [formData, isLoadingDraft, editNews])

// //   useEffect(() => {
// //     if (editNews) {
// //       console.log("[v0] Setting editNews data to form")
// //       setFormData({
// //         type_id: editNews.type_id.toString(),
// //         title: editNews.title,
// //         short_description: editNews.short_description,
// //         long_description: editNews.long_description,
// //         content_url: editNews.content_url,
// //         content_type: editNews.content_type, // This should already be set correctly
// //         redirect_url: editNews.redirect_url,
// //         tags: editNews.tags.join(", "),
// //         category: editNews.category,
// //         latitude: editNews.latitude,
// //         longitude: editNews.longitude,
// //         is_active: editNews.is_active,
// //         is_featured: editNews.is_featured,
// //         is_breaking: editNews.is_breaking,
// //         priority_score: editNews.priority_score,
// //       })
// //     }
// //   }, [editNews])

// //   useEffect(() => {
// //     const fetchNewsTypes = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE}/api/news-types`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         })
// //         const data = await response.json()
// //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// //       } catch (err) {
// //         console.error("Failed to fetch news types:", err)
// //       }
// //     }

// //     const fetchCategories = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE}/api/categories`, {})
// //         const data = await response.json()
// //         setCategories(Array.isArray(data) ? data : data.data || [])
// //       } catch (err) {
// //         console.error("Failed to fetch categories:", err)
// //       }
// //     }

// //     fetchNewsTypes()
// //     fetchCategories()
// //   }, [token])

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setError("")
// //     setLoading(true)

// //     try {
// //       if (!formData.type_id) {
// //         throw new Error("Format ID is required")
// //       }

// //       if (!formData.title.trim()) {
// //         throw new Error("Title is required")
// //       }

// //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// //         throw new Error("Media is required")
// //       }

// //       let geoPoint = null
// //       if (formData.latitude && formData.longitude) {
// //         const lat = Number.parseFloat(formData.latitude)
// //         const lon = Number.parseFloat(formData.longitude)
// //         if (!isNaN(lat) && !isNaN(lon)) {
// //           geoPoint = `POINT(${lon} ${lat})`
// //         }
// //       }

// //       const payload = {
// //         ...formData,
// //         type_id: Number.parseInt(formData.type_id),
// //         tags: formData.tags.split(",").map((t) => t.trim()),
// //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// //         geo_point: geoPoint,
// //       }

// //       delete (payload as any).latitude
// //       delete (payload as any).longitude

// //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

// //       const method = editNews ? "PUT" : "POST"

// //       console.log("[v0] Submitting news with method:", method)
// //       console.log("[v0] Submission payload:", payload)

// //       const response = await fetch(url, {
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify(payload),
// //       })

// //       console.log("[v0] Submission response status:", response.status)

// //       if (!response.ok) {
// //         const data = await response.json()
// //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// //       }

// //       if (!editNews) {
// //         console.log("[v0] Deleting autosave draft...")
// //         try {
// //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// //             method: "DELETE",
// //             headers: { Authorization: `Bearer ${token}` },
// //           })
// //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// //         } catch (err) {
// //           console.error("[v0] Failed to delete draft:", err)
// //         }
// //       }

// //       console.log("[v0] News submission successful")
// //       onSuccess()
// //     } catch (err) {
// //       console.error("[v0] Submission error:", err)
// //       setError(err instanceof Error ? err.message : "An error occurred")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const titleWordCount = countWords(formData.title)
// //   const shortDescWordCount = countWords(formData.short_description)

// //   if (isLoadingDraft) {
// //     return (
// //       <div className="flex items-center justify-center p-8">
// //         <div className="text-sm text-muted-foreground">Loading...</div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <form onSubmit={handleSubmit} className="space-y-4">
// //       {error && (
// //         <Alert variant="destructive">
// //           <AlertDescription>{error}</AlertDescription>
// //         </Alert>
// //       )}

// //       {draftRestored && !editNews && (
// //         <Alert>
// //           <AlertDescription>Draft restored from autosave</AlertDescription>
// //         </Alert>
// //       )}

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">News Type *</label>
// //           <select
// //             value={formData.type_id}
// //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             <option value="">Select a type</option>
// //             {newsTypes.map((type) => (
// //               <option key={type.type_id} value={type.type_id}>
// //                 {type.name}
// //               </option>
// //             ))}
// //           </select>
// //         </div>

// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Category *</label>
// //           <select
// //             value={formData.category}
// //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             <option value="">Select a category</option>
// //             {categories
// //               .filter((cat) => cat?.category_name)
// //               .map((cat) => (
// //                 <option key={cat.id} value={cat.category_name}>
// //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// //                 </option>
// //               ))}
// //           </select>
// //         </div>
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Title *</span>
// //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// //         </label>
// //         <Input
// //           value={formData.title}
// //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// //           placeholder="News headline"
// //           required
// //         />
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Short Description *</span>
// //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// //         </label>
// //         <Textarea
// //           value={formData.short_description}
// //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// //           placeholder="Brief summary"
// //           rows={2}
// //           required
// //         />
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium">Long Description</label>
// //         <Textarea
// //           value={formData.long_description}
// //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// //           placeholder="Detailed description (optional)"
// //           rows={3}
// //         />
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
// //         {editNews && (
// //           <p className="text-xs text-muted-foreground mt-1">
// //             Current type: {formData.content_type}
// //             {formData.content_type === "image" && " (Image)"}
// //             {formData.content_type === "video" && " (Video)"}
// //             {formData.content_type === "text" && " (Text Only)"}
// //           </p>
// //         )}
// //       </div>

// //       {(formData.content_type === "image" || formData.content_type === "video") && (
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">
// //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// //           </label>
// //           <MediaUpload
// //             token={token}
// //             mediaType={formData.content_type as "image" | "video"}
// //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// //             currentUrl={formData.content_url}
// //           />
// //         </div>
// //       )}

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         {formData.content_type === "text" && (
// //           <div className="space-y-2">
// //             <label className="text-sm font-medium">Content URL</label>
// //             <Input
// //               type="url"
// //               value={formData.content_url}
// //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// //               placeholder="https://example.com"
// //             />
// //           </div>
// //         )}

// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Redirect URL</label>
// //           <Input
// //             type="url"
// //             value={formData.redirect_url}
// //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// //             placeholder="https://example.com"
// //           />
// //         </div>
// //       </div>

// //       <div className="space-y-2">
// //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// //         <Input
// //           value={formData.tags}
// //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// //           placeholder="tag1, tag2, tag3"
// //         />
// //       </div>

// //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Latitude</label>
// //           <Input
// //             type="number"
// //             step="any"
// //             value={formData.latitude}
// //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// //             placeholder="e.g., 40.7128"
// //           />
// //         </div>
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Longitude</label>
// //           <Input
// //             type="number"
// //             step="any"
// //             value={formData.longitude}
// //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// //             placeholder="e.g., -74.0060"
// //           />
// //         </div>
// //       </div>

// //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //         <label className="flex items-center gap-2">
// //           <input
// //             type="checkbox"
// //             checked={formData.is_active}
// //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// //             className="rounded"
// //           />
// //           <span className="text-sm">Active</span>
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input
// //             type="checkbox"
// //             checked={formData.is_featured}
// //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// //             className="rounded"
// //           />
// //           <span className="text-sm">Featured</span>
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input
// //             type="checkbox"
// //             checked={formData.is_breaking}
// //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// //             className="rounded"
// //           />
// //           <span className="text-sm">Breaking</span>
// //         </label>
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Priority</label>
// //           <Input
// //             type="number"
// //             min="0"
// //             max="10"
// //             step="0.5"
// //             value={formData.priority_score}
// //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// //           />
// //         </div>
// //       </div>

// //       <div className="flex gap-2 pt-4">
// //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// //           Preview
// //         </Button>
// //         <Button type="submit" disabled={loading} className="flex-1">
// //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// //         </Button>
// //       </div>

// //       <ContentPreviewModal
// //         open={showPreview}
// //         onClose={() => setShowPreview(false)}
// //         data={{
// //           type: "news",
// //           title: formData.title,
// //           short_description: formData.short_description,
// //           content_url: formData.content_url,
// //           content_type: formData.content_type,
// //           category: formData.category,
// //           is_breaking: formData.is_breaking,
// //           is_featured: formData.is_featured,
// //         }}
// //       />
// //     </form>
// //   )
// // }




// "use client"

// import { useEffect } from "react"
// import { useState } from "react"
// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import MediaUpload from "./media-upload"
// import ContentPreviewModal from "./content-preview-modal"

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

// const countWords = (text: string): number => {
//   return text
//     .trim()
//     .split(/\s+/)
//     .filter((word) => word.length > 0).length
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
//   const [formData, setFormData] = useState({
//     type_id: editNews?.type_id.toString() || "",
//     title: editNews?.title || "",
//     short_description: editNews?.short_description || "",
//     long_description: editNews?.long_description || "",
//     content_url: editNews?.content_url || "",
//     content_type: editNews?.content_type || "text",
//     redirect_url: editNews?.redirect_url || "",
//     tags: editNews?.tags?.join(", ") || "",
//     category: editNews?.category || "",
//     latitude: editNews?.latitude || "",
//     longitude: editNews?.longitude || "",
//     is_active: editNews?.is_active ?? true,
//     is_featured: editNews?.is_featured ?? false,
//     is_breaking: editNews?.is_breaking ?? false,
//     priority_score: editNews?.priority_score || 0,
//   })
//   const [showPreview, setShowPreview] = useState(false)
//   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

//   useEffect(() => {
//     const loadDraft = async () => {
//       if (editNews) {
//         console.log("[v0] Editing mode - skipping draft load")
//         setIsLoadingDraft(false)
//         return
//       }

//       try {
//         console.log("[v0] Loading draft from API...")
//         const response = await fetch(`${API_BASE}/api/autosave/news`, {
//           headers: { Authorization: `Bearer ${token}` },
//         })

//         console.log("[v0] Draft load response status:", response.status)

//         if (response.ok) {
//           const data = await response.json()
//           console.log("[v0] Draft data received:", data)

//           const draft = data?.data?.[0] || data
//           console.log("[v0] Extracted draft:", draft)

//           if (draft && draft.title) {
//             console.log("[v0] Restoring draft to form")
//             setFormData({
//               type_id: draft.type_id?.toString() || "",
//               title: draft.title || "",
//               short_description: draft.short_description || "",
//               long_description: draft.long_description || "",
//               content_url: draft.content_url || "",
//               content_type: draft.content_type || "text",
//               redirect_url: draft.redirect_url || "",
//               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
//               category: draft.category || "",
//               latitude: draft.latitude || "",
//               longitude: draft.longitude || "",
//               is_active: draft.is_active ?? true,
//               is_featured: draft.is_featured ?? false,
//               is_breaking: draft.is_breaking ?? false,
//               priority_score: draft.priority_score || 0,
//             })
//             setDraftRestored(true)
//             console.log("[v0] Draft restored successfully")
//           } else {
//             console.log("[v0] No draft to restore (empty or no title)")
//           }
//         }
//       } catch (err) {
//         console.error("[v0] Failed to load draft:", err)
//       } finally {
//         setIsLoadingDraft(false)
//       }
//     }

//     loadDraft()
//   }, [token, editNews])

//   // Effect to handle content_type from editNews
//   useEffect(() => {
//     if (editNews && !initialContentTypeSet) {
//       console.log("[v0] Setting content_type from editNews:", editNews.content_type)
      
//       // Auto-select content_type based on editNews
//       if (editNews.content_type) {
//         setFormData(prev => ({
//           ...prev,
//           content_type: editNews.content_type
//         }))
//         setInitialContentTypeSet(true)
//       }
//     }
//   }, [editNews, initialContentTypeSet])

//   const autosave = async (data: typeof formData) => {
//     if (editNews) {
//       console.log("[v0] Editing mode - skipping autosave")
//       return
//     }

//     console.log("[v0] Autosave triggered")
//     console.log("[v0] Current form data:", data)

//     try {
//       let geoPoint = null
//       if (data.latitude && data.longitude) {
//         const lat = Number.parseFloat(data.latitude)
//         const lon = Number.parseFloat(data.longitude)
//         if (!isNaN(lat) && !isNaN(lon)) {
//           geoPoint = `POINT(${lon} ${lat})`
//         }
//       }

//       const payload = {
//         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
//         title: data.title,
//         short_description: data.short_description,
//         long_description: data.long_description,
//         content_url: data.content_url,
//         content_type: data.content_type,
//         redirect_url: data.redirect_url,
//         tags: data.tags
//           .split(",")
//           .map((t) => t.trim())
//           .filter((t) => t),
//         category: data.category,
//         geo_point: geoPoint,
//         is_active: data.is_active,
//         is_featured: data.is_featured,
//         is_breaking: data.is_breaking,
//         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
//       }

//       console.log("[v0] Checking if draft exists...")
//       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })

//       console.log("[v0] Check response status:", checkResponse.status)
//       const checkData = checkResponse.ok ? await checkResponse.json() : null
//       console.log("[v0] Full check data:", checkData)

//       const draftRecord = checkData?.data?.[0] || checkData
//       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
//       console.log(
//         "[v0] Draft exists:",
//         !!draftExists,
//         "- news_id:",
//         draftRecord?.news_id,
//         "admin_id:",
//         draftRecord?.admin_id,
//       )

//       const method = draftExists ? "PATCH" : "POST"
//       console.log("[v0] Using method:", method)
//       console.log("[v0] Autosave payload:", payload)

//       const response = await fetch(`${API_BASE}/api/autosave/news`, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       })

//       console.log("[v0] Autosave response status:", response.status)

//       if (response.ok) {
//         const result = await response.json()
//         console.log("[v0] Autosave successful:", result)
//       } else {
//         const errorText = await response.text()
//         console.error("[v0] Autosave failed:", errorText)
//       }
//     } catch (err) {
//       console.error("[v0] Autosave error:", err)
//     }
//   }

//   useEffect(() => {
//     if (isLoadingDraft || editNews) {
//       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
//       return
//     }

//     console.log("[v0] Form data changed, setting up autosave timer")

//     const timer = setTimeout(() => {
//       console.log("[v0] Autosave timer fired")
//       autosave(formData)
//     }, 1000)

//     return () => {
//       clearTimeout(timer)
//     }
//   }, [formData, isLoadingDraft, editNews])

//   useEffect(() => {
//     if (editNews) {
//       console.log("[v0] Setting editNews data to form")
//       setFormData({
//         type_id: editNews.type_id.toString(),
//         title: editNews.title.substring(0, titleMaxLength), // Ensure it doesn't exceed limit
//         short_description: editNews.short_description.substring(0, shortDescriptionMaxLength), // Ensure it doesn't exceed limit
//         long_description: editNews.long_description,
//         content_url: editNews.content_url,
//         content_type: editNews.content_type, // This should already be set correctly
//         redirect_url: editNews.redirect_url,
//         tags: editNews.tags.join(", "),
//         category: editNews.category,
//         latitude: editNews.latitude,
//         longitude: editNews.longitude,
//         is_active: editNews.is_active,
//         is_featured: editNews.is_featured,
//         is_breaking: editNews.is_breaking,
//         priority_score: editNews.priority_score,
//       })
//     }
//   }, [editNews, titleMaxLength, shortDescriptionMaxLength])

//   useEffect(() => {
//     const fetchNewsTypes = async () => {
//       try {
//         const response = await fetch(`${API_BASE}/api/news-types`, {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         const data = await response.json()
//         setNewsTypes(Array.isArray(data) ? data : data.data || [])
//       } catch (err) {
//         console.error("Failed to fetch news types:", err)
//       }
//     }

//     const fetchCategories = async () => {
//       try {
//         const response = await fetch(`${API_BASE}/api/categories`, {})
//         const data = await response.json()
//         setCategories(Array.isArray(data) ? data : data.data || [])
//       } catch (err) {
//         console.error("Failed to fetch categories:", err)
//       }
//     }

//     fetchNewsTypes()
//     fetchCategories()
//   }, [token])

//   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value
//     if (value.length <= titleMaxLength) {
//       setFormData({ ...formData, title: value })
//     }
//   }

//   const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const value = e.target.value
//     if (value.length <= shortDescriptionMaxLength) {
//       setFormData({ ...formData, short_description: value })
//     }
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError("")
//     setLoading(true)

//     try {
//       if (!formData.type_id) {
//         throw new Error("Format ID is required")
//       }

//       if (!formData.title.trim()) {
//         throw new Error("Title is required")
//       }

//       // Validate title length
//       if (formData.title.length > titleMaxLength) {
//         throw new Error(`Title must be ${titleMaxLength} characters or less`)
//       }

//       // Validate short description length
//       if (formData.short_description.length > shortDescriptionMaxLength) {
//         throw new Error(`Short description must be ${shortDescriptionMaxLength} characters or less`)
//       }

//       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
//         throw new Error("Media is required")
//       }

//       let geoPoint = null
//       if (formData.latitude && formData.longitude) {
//         const lat = Number.parseFloat(formData.latitude)
//         const lon = Number.parseFloat(formData.longitude)
//         if (!isNaN(lat) && !isNaN(lon)) {
//           geoPoint = `POINT(${lon} ${lat})`
//         }
//       }

//       const payload = {
//         ...formData,
//         type_id: Number.parseInt(formData.type_id),
//         tags: formData.tags.split(",").map((t) => t.trim()),
//         priority_score: Number.parseFloat(formData.priority_score.toString()),
//         geo_point: geoPoint,
//       }

//       delete (payload as any).latitude
//       delete (payload as any).longitude

//       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`

//       const method = editNews ? "PUT" : "POST"

//       console.log("[v0] Submitting news with method:", method)
//       console.log("[v0] Submission payload:", payload)

//       const response = await fetch(url, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       })

//       console.log("[v0] Submission response status:", response.status)

//       if (!response.ok) {
//         const data = await response.json()
//         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
//       }

//       if (!editNews) {
//         console.log("[v0] Deleting autosave draft...")
//         try {
//           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
//             method: "DELETE",
//             headers: { Authorization: `Bearer ${token}` },
//           })
//           console.log("[v0] Draft delete response status:", deleteResponse.status)
//         } catch (err) {
//           console.error("[v0] Failed to delete draft:", err)
//         }
//       }

//       console.log("[v0] News submission successful")
//       onSuccess()
//     } catch (err) {
//       console.error("[v0] Submission error:", err)
//       setError(err instanceof Error ? err.message : "An error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const titleWordCount = countWords(formData.title)
//   const shortDescWordCount = countWords(formData.short_description)
//   const titleCharCount = formData.title.length
//   const shortDescCharCount = formData.short_description.length

//   if (isLoadingDraft) {
//     return (
//       <div className="flex items-center justify-center p-8">
//         <div className="text-sm text-muted-foreground">Loading...</div>
//       </div>
//     )
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {error && (
//         <Alert variant="destructive">
//           <AlertDescription>{error}</AlertDescription>
//         </Alert>
//       )}

//       {draftRestored && !editNews && (
//         <Alert>
//           <AlertDescription>Draft restored from autosave</AlertDescription>
//         </Alert>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">News Type *</label>
//           <select
//             value={formData.type_id}
//             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             <option value="">Select a type</option>
//             {newsTypes.map((type) => (
//               <option key={type.type_id} value={type.type_id}>
//                 {type.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="space-y-2">
//           <label className="text-sm font-medium">Category *</label>
//           <select
//             value={formData.category}
//             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             <option value="">Select a category</option>
//             {categories
//               .filter((cat) => cat?.category_name)
//               .map((cat) => (
//                 <option key={cat.id} value={cat.category_name}>
//                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
//                 </option>
//               ))}
//           </select>
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Title *</span>
//           <span className={`text-xs ${titleCharCount >= titleMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
//             {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
//           </span>
//         </label>
//         <div className="relative">
//           <Input
//             value={formData.title}
//             onChange={handleTitleChange}
//             placeholder="News headline"
//             required
//             maxLength={titleMaxLength}
//             className="pr-20"
//           />
//           {titleCharCount >= titleMaxLength && (
//             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//               <span className="text-xs text-red-500 font-semibold">Max reached</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Short Description *</span>
//           <span className={`text-xs ${shortDescCharCount >= shortDescriptionMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
//             {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
//           </span>
//         </label>
//         <div className="relative">
//           <Textarea
//             value={formData.short_description}
//             onChange={handleShortDescriptionChange}
//             placeholder="Brief summary"
//             rows={2}
//             required
//             maxLength={shortDescriptionMaxLength}
//             className="pr-20 min-h-[80px]"
//           />
//           {shortDescCharCount >= shortDescriptionMaxLength && (
//             <div className="absolute right-3 top-3">
//               <span className="text-xs text-red-500 font-semibold">Max reached</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label className="text-sm font-medium">Long Description</label>
//         <Textarea
//           value={formData.long_description}
//           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
//           placeholder="Detailed description (optional)"
//           rows={3}
//         />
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
//         {editNews && (
//           <p className="text-xs text-muted-foreground mt-1">
//             Current type: {formData.content_type}
//             {formData.content_type === "image" && " (Image)"}
//             {formData.content_type === "video" && " (Video)"}
//             {formData.content_type === "text" && " (Text Only)"}
//           </p>
//         )}
//       </div>

//       {(formData.content_type === "image" || formData.content_type === "video") && (
//         <div className="space-y-2">
//           <label className="text-sm font-medium">
//             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
//           </label>
//           <MediaUpload
//             token={token}
//             mediaType={formData.content_type as "image" | "video"}
//             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
//             currentUrl={formData.content_url}
//           />
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {formData.content_type === "text" && (
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Content URL</label>
//             <Input
//               type="url"
//               value={formData.content_url}
//               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
//               placeholder="https://example.com"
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

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Latitude</label>
//           <Input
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

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <label className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={formData.is_active}
//             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
//             className="rounded"
//           />
//           <span className="text-sm">Active</span>
//         </label>
//         <label className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={formData.is_featured}
//             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
//             className="rounded"
//           />
//           <span className="text-sm">Featured</span>
//         </label>
//         <label className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={formData.is_breaking}
//             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
//             className="rounded"
//           />
//           <span className="text-sm">Breaking</span>
//         </label>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Priority</label>
//           <Input
//             type="number"
//             min="0"
//             max="10"
//             step="0.5"
//             value={formData.priority_score}
//             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
//           />
//         </div>
//       </div>

//       <div className="flex gap-2 pt-4">
//         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
//           Preview
//         </Button>
//         <Button type="submit" disabled={loading} className="flex-1">
//           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
//         </Button>
//       </div>

//       <ContentPreviewModal
//         open={showPreview}
//         onClose={() => setShowPreview(false)}
//         data={{
//           type: "news",
//           title: formData.title,
//           short_description: formData.short_description,
//           content_url: formData.content_url,
//           content_type: formData.content_type,
//           category: formData.category,
//           is_breaking: formData.is_breaking,
//           is_featured: formData.is_featured,
//         }}
//       />
//     </form>
//   )
// }







"use client"

import { useEffect } from "react"
import { useState } from "react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import MediaUpload from "./media-upload"
import ContentPreviewModal from "./content-preview-modal"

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
    category: string[]
    latitude: string
    longitude: string
    is_active: boolean
    is_featured: boolean
    is_breaking: boolean
    priority_score: number
    fullscreen?: boolean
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

const countWords = (text: string): number => {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length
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
  const [warning, setWarning] = useState("")
  const [isLoadingDraft, setIsLoadingDraft] = useState(true)
  const [draftRestored, setDraftRestored] = useState(false)
  const [isRestoringDraft, setIsRestoringDraft] = useState(false)
  const [formData, setFormData] = useState({
    type_id: editNews?.type_id.toString() || "",
    title: editNews?.title || "",
    short_description: editNews?.short_description || "",
    long_description: editNews?.long_description || "",
    content_url: editNews?.content_url || "",
    content_type: editNews?.content_type || "text",
    redirect_url: editNews?.redirect_url || "",
    tags: editNews?.tags?.join(", ") || "",
    category: Array.isArray(editNews?.category)
      ? editNews!.category
      : editNews?.category
      ? [editNews.category]
      : [],
    latitude: editNews?.latitude || "",
    longitude: editNews?.longitude || "",
    is_active: editNews?.is_active ?? true,
    is_featured: editNews?.is_featured ?? false,
    is_breaking: editNews?.is_breaking ?? false,
    priority_score: editNews?.priority_score || 0,
    fullscreen: editNews?.fullscreen ?? false,
  })
  const [showPreview, setShowPreview] = useState(false)
  const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)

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
            setIsRestoringDraft(true)
            setFormData({
              type_id: draft.type_id?.toString() || "",
              title: draft.title || "",
              short_description: draft.short_description || "",
              long_description: draft.long_description || "",
              content_url: draft.content_url || "",
              content_type: draft.content_type || "text",
              redirect_url: draft.redirect_url || "",
              tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
              category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
              latitude: draft.latitude || "",
              longitude: draft.longitude || "",
              is_active: draft.is_active ?? true,
              is_featured: draft.is_featured ?? false,
              is_breaking: draft.is_breaking ?? false,
              priority_score: draft.priority_score || 0,
              fullscreen: draft.fullscreen ?? false,
            })
            setIsRestoringDraft(false)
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

  // Effect to handle content_type from editNews
  useEffect(() => {
    if (editNews && !initialContentTypeSet) {
      console.log("[v0] Setting content_type from editNews:", editNews.content_type)
      
      // Auto-select content_type based on editNews
      if (editNews.content_type) {
        setFormData(prev => ({
          ...prev,
          content_type: editNews.content_type
        }))
        setInitialContentTypeSet(true)
      }
    }
  }, [editNews, initialContentTypeSet])

  // Effect to update warnings when title or description changes
  useEffect(() => {
    const warnings = []
    
    if (formData.title.length > titleMaxLength) {
      warnings.push(`Title exceeds ${titleMaxLength} characters by ${formData.title.length - titleMaxLength} characters`)
    }
    
    if (formData.short_description.length > shortDescriptionMaxLength) {
      warnings.push(`Short description exceeds ${shortDescriptionMaxLength} characters by ${formData.short_description.length - shortDescriptionMaxLength} characters`)
    }
    
    if (warnings.length > 0) {
      setWarning(warnings.join(". "))
    } else {
      setWarning("")
    }
  }, [formData.title, formData.short_description, titleMaxLength, shortDescriptionMaxLength])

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
        fullscreen: data.fullscreen,
      }

      console.log("[v0] Checking if draft exists...")
      const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      console.log("[v0] Check response status:", checkResponse.status)
      const checkData = checkResponse.ok ? await checkResponse.json() : null
      console.log("[v0] Full check data:", checkData)

      const draftRecord = checkData?.data?.[0] || checkData
      let draftExists = false
      if (draftRecord && typeof draftRecord === 'object' && !Array.isArray(draftRecord)) {
        if (draftRecord.data && Array.isArray(draftRecord.data)) {
          draftExists = draftRecord.data.length > 0
        } else {
          // It's the draft object directly
          draftExists = true
        }
      }
      console.log(
        "[v0] Draft exists:",
        draftExists,
        "- draftRecord:",
        draftRecord,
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
    if (isLoadingDraft || editNews || isRestoringDraft) {
      console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews, "isRestoringDraft:", isRestoringDraft)
      return
    }

    console.log("[v0] Form data changed, setting up autosave timer")

    const timer = setTimeout(() => {
      console.log("[v0] Autosave timer fired")
      autosave(formData)
    }, 1000)

    return () => {
      clearTimeout(timer)
    }
  }, [formData, isLoadingDraft, editNews])

  useEffect(() => {
    if (editNews) {
      console.log("[v0] Setting editNews data to form")
      setFormData({
        type_id: editNews.type_id.toString(),
        title: editNews.title,
        short_description: editNews.short_description,
        long_description: editNews.long_description,
        content_url: editNews.content_url,
        content_type: editNews.content_type,
        redirect_url: editNews.redirect_url,
        tags: editNews.tags.join(", "),
        category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
        latitude: editNews.latitude,
        longitude: editNews.longitude,
        is_active: editNews.is_active,
        is_featured: editNews.is_featured,
        is_breaking: editNews.is_breaking,
        priority_score: editNews.priority_score,
        fullscreen: editNews.fullscreen ?? false,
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

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value })
  }

  const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, short_description: e.target.value })
  }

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

      // Don't block submission for length warnings, just show them
      if (formData.title.length > titleMaxLength) {
        console.warn(`Title exceeds ${titleMaxLength} characters: ${formData.title.length}`)
      }

      if (formData.short_description.length > shortDescriptionMaxLength) {
        console.warn(`Short description exceeds ${shortDescriptionMaxLength} characters: ${formData.short_description.length}`)
      }

      if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
        throw new Error("Media is required")
      }

      if (!formData.category || (Array.isArray(formData.category) && formData.category.length === 0)) {
        throw new Error("Category is required")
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
  const titleCharCount = formData.title.length
  const shortDescCharCount = formData.short_description.length

  // if (isLoadingDraft) {
  //   return (
  //     <div className="flex items-center justify-center p-8">
  //       <div className="text-sm text-muted-foreground">Loading...</div>
  //     </div>
  //   )
  // }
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
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* {warning && (
        <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
          <AlertDescription className="text-yellow-800">
            {warning}
          </AlertDescription>
        </Alert>
      )} */}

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
          <label className="text-sm font-medium">Categories *</label>
          <select
            multiple
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: Array.from(e.target.selectedOptions).map((o) => o.value),
              })
            }
            className="w-full px-3 py-2 border rounded-md bg-background"
            required
          >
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
          <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
            {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
            {titleCharCount > titleMaxLength && ' (Exceeded)'}
          </span>
        </label>
        <div className="relative">
          <Input
            value={formData.title}
            onChange={handleTitleChange}
            placeholder="News headline"
            required
            className={`pr-20 ${titleCharCount > titleMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
          />
          {titleCharCount > titleMaxLength && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center justify-between">
          <span>Short Description *</span>
          <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
            {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
            {shortDescCharCount > shortDescriptionMaxLength && ' (Exceeded)'}
          </span>
        </label>
        <div className="relative">
          <Textarea
            value={formData.short_description}
            onChange={handleShortDescriptionChange}
            placeholder="Brief summary"
            rows={2}
            required
            className={`pr-20 min-h-[80px] ${shortDescCharCount > shortDescriptionMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
          />
          {shortDescCharCount > shortDescriptionMaxLength && (
            <div className="absolute right-3 top-3">
              <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
            </div>
          )}
        </div>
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
        {editNews && (
          <p className="text-xs text-muted-foreground mt-1">
            Current type: {formData.content_type}
            {formData.content_type === "image" && " (Image)"}
            {formData.content_type === "video" && " (Video)"}
            {formData.content_type === "text" && " (Text Only)"}
          </p>
        )}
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
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.fullscreen}
            onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })}
            className="rounded"
          />
          <span className="text-sm">Fullscreen</span>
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
          fullscreen: formData.fullscreen,
        }}
      />
    </form>
  )
}