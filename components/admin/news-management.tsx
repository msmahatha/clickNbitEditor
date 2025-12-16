// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import NewsForm from "./news-form"
// import NewsList from "./news-list"

// const API_BASE = "https://api.clicknbit.in"

// interface NewsManagementProps {
//   token: string
// }

// export default function NewsManagement({ token }: NewsManagementProps) {
//   const [showForm, setShowForm] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [refreshTrigger, setRefreshTrigger] = useState(0)
//   const [error, setError] = useState("")
//   const [editingNews, setEditingNews] = useState<any>(null)

//   const handleNewsCreated = () => {
//     setShowForm(false)
//     setEditingNews(null)
//     setRefreshTrigger((prev) => prev + 1)
//     setError("")
//   }

//   const handleEditNews = async (newsId: string) => {
//     try {
//       const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })

//       if (!response.ok) throw new Error("Failed to fetch news details")

//       const result = await response.json()
//       const newsData = result.data

//       // Transform the data to match NewsForm expected format
//       setEditingNews({
//         news_id: newsData.news_id,
//         type_id: newsData.type_id,
//         title: newsData.title,
//         short_description: newsData.short_description,
//         long_description: newsData.long_description,
//         content_url: newsData.content_url,
//         content_type: newsData.content_type,
//         redirect_url: newsData.redirect_url,
//         tags: newsData.tags,
//         category: newsData.category,
//         is_active: newsData.is_active,
//         is_featured: newsData.is_featured,
//         is_breaking: newsData.is_breaking,
//         priority_score: Number.parseFloat(newsData.priority_score),
//       })
//       setShowForm(true)
//       setError("")
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to load news for editing")
//     }
//   }

//   return (
//     <div className="space-y-6">
//       {error && (
//         <Alert variant="destructive">
//           <AlertDescription>{error}</AlertDescription>
//         </Alert>
//       )}

//       <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
//         <div className="flex-1 w-full sm:w-auto">
//           <Input
//             placeholder="Search news by title..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full"
//           />
//         </div>
//         <Button
//           onClick={() => {
//             if (showForm) {
//               setEditingNews(null)
//             }
//             setShowForm(!showForm)
//           }}
//           className="w-full sm:w-auto"
//         >
//           {showForm ? "Cancel" : "+ Add News"}
//         </Button>
//       </div>

//       {showForm && (
//         <Card>
//           <CardHeader>
//             <CardTitle>{editingNews ? "Edit Article" : "Create New Article"}</CardTitle>
//             <CardDescription>
//               {editingNews ? "Update the news article details" : "Add a new news article to your platform"}
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <NewsForm token={token} onSuccess={handleNewsCreated} editNews={editingNews} />
//           </CardContent>
//         </Card>
//       )}

//       <NewsList token={token} searchQuery={searchQuery} refreshTrigger={refreshTrigger} onEdit={handleEditNews} />
//     </div>
//   )
// }
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import NewsForm from "./news-form"
import NewsList from "./news-list"

const API_BASE = "https://api.clicknbit.in"

interface NewsManagementProps {
  token: string
}

export default function NewsManagement({ token }: NewsManagementProps) {
  const [showForm, setShowForm] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [error, setError] = useState("")
  const [editingNews, setEditingNews] = useState<any>(null)

  const handleNewsCreated = () => {
    setShowForm(false)
    setEditingNews(null)
    setRefreshTrigger((prev) => prev + 1)
    setError("")
  }

  const handleEditNews = async (newsId: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Failed to fetch news details")

      const result = await response.json()
      const newsData = result.data

      // Transform the data to match NewsForm expected format
      setEditingNews({
        news_id: newsData.news_id,
        type_id: newsData.type_id,
        title: newsData.title,
        short_description: newsData.short_description,
        long_description: newsData.long_description,
        content_url: newsData.content_url,
        content_type: newsData.content_type,
        redirect_url: newsData.redirect_url,
        tags: newsData.tags,
        category: newsData.category,
        is_active: newsData.is_active,
        is_featured: newsData.is_featured,
        is_breaking: newsData.is_breaking,
        priority_score: Number.parseFloat(newsData.priority_score),
        fullscreen: newsData.fullscreen,
      })
      setShowForm(true)
      setError("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load news for editing")
    }
  }

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 70) {
      setSearchQuery(value)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:w-auto relative">
          <Input
            placeholder="Search news by title..."
            value={searchQuery}
            onChange={handleSearchInput}
            className="w-full pr-16"
            maxLength={70}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">
            {searchQuery.length}/70
          </div>
        </div>
        <Button
          onClick={() => {
            if (showForm) {
              setEditingNews(null)
            }
            setShowForm(!showForm)
          }}
          className="w-full sm:w-auto"
        >
          {showForm ? "Cancel" : "+ Add News"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingNews ? "Edit Article" : "Create New Article"}</CardTitle>
            <CardDescription>
              {editingNews ? "Update the news article details" : "Add a new news article to your platform"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <NewsForm 
              token={token} 
              onSuccess={handleNewsCreated} 
              editNews={editingNews}
              titleMaxLength={70}
              shortDescriptionMaxLength={123}
            />
          </CardContent>
        </Card>
      )}

      <NewsList token={token} searchQuery={searchQuery} refreshTrigger={refreshTrigger} onEdit={handleEditNews} />
    </div>
  )
}