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
import Top10Management from "./top-10-management"

// const API_BASE = "https://api.clicknbit.in"
const API_BASE = ""

interface NewsManagementProps {
  token: string
}

export default function NewsManagement({ token }: NewsManagementProps) {
  const [activeTab, setActiveTab] = useState<"news" | "top10">("news")
  const [showForm, setShowForm] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [error, setError] = useState("")
  const [editingNews, setEditingNews] = useState<any>(null)
  // WKB Parser for PostGIS Point data
  const parseWKBPoint = (wkbHex: string): { latitude: number, longitude: number } | null => {
    try {
      console.log("Parsing WKB:", wkbHex);

      if (!wkbHex || typeof wkbHex !== 'string') {
        console.log("Invalid WKB input");
        return null;
      }

      // Check if it's a valid WKB Point with SRID 4326
      if (!wkbHex.startsWith('0101000020E6100000')) {
        console.log("Not a standard Point WKB with SRID 4326");
        return null;
      }

      // Skip the header (9 bytes = 18 hex chars):
      // 01 (byte order) + 01000020 (WKB type for Point) + E6100000 (SRID 4326)
      const coordHex = wkbHex.substring(18); // Get coordinates part

      if (coordHex.length < 32) {
        console.log("Invalid coordinate length");
        return null;
      }

      // Coordinates are stored as 2 doubles (8 bytes each = 16 hex chars each)
      // Longitude comes first, then latitude
      const lonHex = coordHex.substring(0, 16);
      const latHex = coordHex.substring(16, 32);

      console.log("Longitude hex:", lonHex);
      console.log("Latitude hex:", latHex);

      // Helper to convert hex to double (little-endian)
      const hexToDouble = (hex: string): number => {
        // Ensure we have exactly 16 characters
        const paddedHex = hex.padStart(16, '0');

        // Convert hex string to bytes (little-endian)
        const bytes = [];
        for (let i = 0; i < 16; i += 2) {
          bytes.push(parseInt(paddedHex.substring(i, i + 2), 16));
        }

        // Reverse for little-endian (PostGIS uses little-endian in WKB)
        const reversedBytes = bytes.reverse();

        // Create ArrayBuffer and DataView
        const buffer = new ArrayBuffer(8);
        const view = new DataView(buffer);

        // Fill buffer with bytes
        reversedBytes.forEach((byte, index) => {
          view.setUint8(index, byte);
        });

        // Read as double (little-endian)
        return view.getFloat64(0, true);
      };

      const longitude = hexToDouble(lonHex);
      const latitude = hexToDouble(latHex);

      console.log("Parsed coordinates:", { longitude, latitude });

      return { latitude, longitude };
    } catch (err) {
      console.error("WKB parsing error:", err);
      return null;
    }
  };
  const handleNewsCreated = () => {
    setShowForm(false)
    setEditingNews(null)
    setRefreshTrigger((prev) => prev + 1)
    setError("")
  }

  // const handleEditNews = async (newsId: string) => {
  //   try {
  //     const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     })

  //     if (!response.ok) throw new Error("Failed to fetch news details")

  //     const result = await response.json()
  //     const newsData = result.data

  //     // Transform the data to match NewsForm expected format
  //     setEditingNews({
  //       news_id: newsData.news_id,
  //       type_id: newsData.type_id,
  //       title: newsData.title,
  //       short_description: newsData.short_description,
  //       long_description: newsData.long_description,
  //       content_url: newsData.content_url,
  //       content_type: newsData.content_type,
  //       redirect_url: newsData.redirect_url,
  //       tags: newsData.tags,
  //       category: newsData.category,
  //       is_active: newsData.is_active,
  //       is_featured: newsData.is_featured,
  //       is_breaking: newsData.is_breaking,
  //       priority_score: Number.parseFloat(newsData.priority_score),
  //       fullscreen: newsData.fullscreen ?? false,
  //     })
  //     setShowForm(true)
  //     setError("")
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : "Failed to load news for editing")
  //   }
  // }
  // const handleEditNews = async (newsId: string) => {
  //     try {
  //       const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
  //         headers: { Authorization: `Bearer ${token}` },
  //       })

  //       if (!response.ok) throw new Error("Failed to fetch news details")

  //       const result = await response.json()
  //       const newsData = result.data

  //       // Transform the data to match NewsForm expected format including new image keys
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
  //         fullscreen: newsData.fullscreen ?? false,
  //         // MANDATORY: Map the new keys from the API response
  //         vertical_content_url: newsData.vertical_content_url,
  //         square_content_url: newsData.square_content_url,
  //         compressed_content_url: newsData.compressed_content_url,
  //       })
  //       setShowForm(true)
  //       setError("")
  //     } catch (err) {
  //       setError(err instanceof Error ? err.message : "Failed to load news for editing")
  //     }
  //   }

  const handleEditNews = async (newsId: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch news details");

      const result = await response.json();
      const newsData = result.data;

      // Format dates for datetime-local inputs
      const formatDateForInput = (dateString: string | null) => {
        if (!dateString) return "";
        try {
          const date = new Date(dateString);
          // Convert to local timezone and format as YYYY-MM-DDTHH:mm
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          const hours = String(date.getHours()).padStart(2, '0');
          const minutes = String(date.getMinutes()).padStart(2, '0');
          return `${year}-${month}-${day}T${hours}:${minutes}`;
        } catch (e) {
          return "";
        }
      };

      // Extract latitude/longitude from geo_point
      let latitude = "";
      let longitude = "";

      if (newsData.geo_point && typeof newsData.geo_point === 'string') {
        console.log("Original geo_point:", newsData.geo_point);

        // Try to parse WKB format
        const coords = parseWKBPoint(newsData.geo_point);
        if (coords) {
          latitude = coords.latitude.toString();
          longitude = coords.longitude.toString();
          console.log("Successfully parsed coordinates:", { latitude, longitude });
        } else {
          console.log("Could not parse coordinates from geo_point");
        }
      } else {
        console.log("No geo_point found or invalid format");
      }

      // Transform the data to match NewsForm expected format
      const editingNewsData = {
        news_id: newsData.news_id,
        type_id: newsData.type_id,
        title: newsData.title,
        short_description: newsData.short_description,
        long_description: newsData.long_description || "",
        content_url: newsData.content_url,
        content_type: newsData.content_type || (newsData.type_id === 1 ? "image" : newsData.type_id === 2 ? "video" : "text"),
        redirect_url: newsData.redirect_url || "",
        tags: newsData.tags || [],
        category: newsData.category || [],
        latitude: latitude,
        longitude: longitude,
        area_names: newsData.area_names || [],
        radius_km: newsData.radius_km || "",
        is_strict_location: newsData.is_strict_location || false,
        is_active: newsData.is_active,
        is_featured: newsData.is_featured,
        is_breaking: newsData.is_breaking,
        priority_score: parseFloat(newsData.priority_score) || 0.5,
        fullscreen: newsData.fullscreen || false,
        vertical_content_url: newsData.vertical_content_url || "",
        square_content_url: newsData.square_content_url || "",
        compressed_content_url: newsData.compressed_content_url || "",
        relevance_expires_at: formatDateForInput(newsData.relevance_expires_at),
        expires_at: formatDateForInput(newsData.expires_at),
      };

      console.log("Setting editing news data:", editingNewsData);

      setEditingNews(editingNewsData);
      setShowForm(true);
      setError("");
    } catch (err) {
      console.error("Edit news error:", err);
      setError(err instanceof Error ? err.message : "Failed to load news for editing");
    }
  };

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 70) {
      setSearchQuery(value)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b pb-4">
        <Button
          variant={activeTab === "news" ? "default" : "outline"}
          onClick={() => setActiveTab("news")}
          size="sm"
        >
          News Articles
        </Button>
        <Button
          variant={activeTab === "top10" ? "default" : "outline"}
          onClick={() => setActiveTab("top10")}
          size="sm"
        >
          Top 10 Manager
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {activeTab === "news" ? (
        <>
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
        </>
      ) : (
        <Top10Management token={token} />
      )}
    </div>
  )
}