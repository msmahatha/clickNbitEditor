// // "use client"

// // import type React from "react"
// // import { useState, useEffect } from "react"
// // import { Button } from "@/components/ui/button"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import { Upload, X, Loader2, Edit } from "lucide-react"
// // import ImageEditor from "./image-editor"

// // const API_BASE = "https://api.clicknbit.in"

// // interface MediaUploadProps {
// //   token: string
// //   mediaType: "image" | "video"
// //   onUploadSuccess: (url: string) => void
// //   currentUrl?: string
// // }

// // export default function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }: MediaUploadProps) {
// //   const [preview, setPreview] = useState<string | null>(currentUrl || null)
// //   const [uploading, setUploading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [editUrl, setEditUrl] = useState(currentUrl || "")
// //   const [showEditMode, setShowEditMode] = useState(false)
// //   const [showImageEditor, setShowImageEditor] = useState(false)
// //   const [pendingFile, setPendingFile] = useState<File | null>(null)

// //   useEffect(() => {
// //     if (currentUrl) {
// //       setPreview(currentUrl)
// //       setEditUrl(currentUrl)
// //     }
// //   }, [currentUrl])

// //   const uploadFile = async (file: File) => {
// //     setError("")
// //     setUploading(true)

// //     try {
// //       const formData = new FormData()
// //       formData.append(mediaType === "image" ? "image" : "video", file)

// //       const endpoint = mediaType === "image" ? "/api/upload/image" : "/api/upload/video"

// //       const response = await fetch(`${API_BASE}${endpoint}`, {
// //         method: "POST",
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: formData,
// //       })

// //       if (!response.ok) {
// //         const data = await response.json()
// //         throw new Error(data.message || `Failed to upload ${mediaType}`)
// //       }

// //       const data = await response.json()
// //       const uploadedUrl = data.data?.url || data.url || data.data

// //       if (uploadedUrl) {
// //         onUploadSuccess(uploadedUrl)
// //         setEditUrl(uploadedUrl)
// //         setPreview(uploadedUrl)
// //       } else {
// //         throw new Error("No URL returned from upload")
// //       }
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : `Failed to upload ${mediaType}`)
// //       setPreview(null)
// //     } finally {
// //       setUploading(false)
// //     }
// //   }

// //   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = e.target.files?.[0]
// //     if (!file) return

// //     // Validate file type
// //     const isImage = mediaType === "image" && file.type.startsWith("image/")
// //     const isVideo = mediaType === "video" && file.type.startsWith("video/")

// //     if (!isImage && !isVideo) {
// //       setError(`Please select a valid ${mediaType} file`)
// //       return
// //     }

// //     if (isImage) {
// //       const reader = new FileReader()
// //       reader.onload = (event) => {
// //         setPreview(event.target?.result as string)
// //         setPendingFile(file)
// //         setShowImageEditor(true)
// //       }
// //       reader.readAsDataURL(file)
// //     } else {
// //       // For videos, upload directly
// //       const reader = new FileReader()
// //       reader.onload = (event) => {
// //         setPreview(event.target?.result as string)
// //       }
// //       reader.readAsDataURL(file)
// //       await uploadFile(file)
// //     }
// //   }

// //   const handleImageEdited = async (editedFile: File) => {
// //     setShowImageEditor(false)
// //     setPendingFile(null)
// //     await uploadFile(editedFile)
// //   }

// //   const handleEditExisting = () => {
// //     if (preview) {
// //       setShowImageEditor(true)
// //     }
// //   }

// //   const handleUrlUpdate = () => {
// //     if (editUrl.trim()) {
// //       onUploadSuccess(editUrl)
// //       setPreview(editUrl)
// //       setShowEditMode(false)
// //     }
// //   }

// //   return (
// //     <div className="space-y-3">
// //       {/* Preview Section */}
// //       {preview && (
// //         <div className="relative w-full bg-muted rounded-lg overflow-hidden">
// //           {mediaType === "image" ? (
// //             <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-48 object-cover" />
// //           ) : (
// //             <video src={preview} className="w-full h-48 object-cover" controls />
// //           )}
// //           <button
// //             onClick={() => {
// //               setPreview(null)
// //               setEditUrl("")
// //             }}
// //             className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded"
// //           >
// //             <X className="h-4 w-4" />
// //           </button>
// //           {mediaType === "image" && !uploading && (
// //             <button
// //               type="button"
// //               onClick={handleEditExisting}
// //               className="absolute top-2 right-12 bg-blue-500 hover:bg-blue-600 text-white p-1 rounded"
// //             >
// //               <Edit className="h-4 w-4" />
// //             </button>
// //           )}
// //         </div>
// //       )}

// //       {/* Upload Section */}
// //       {!preview && (
// //         <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition">
// //           <input
// //             type="file"
// //             accept={mediaType === "image" ? "image/*" : "video/*"}
// //             onChange={handleFileSelect}
// //             disabled={uploading}
// //             className="hidden"
// //             id={`${mediaType}-upload`}
// //           />
// //           <label htmlFor={`${mediaType}-upload`} className="cursor-pointer">
// //             {uploading ? (
// //               <div className="flex flex-col items-center gap-2">
// //                 <Loader2 className="h-8 w-8 animate-spin text-primary" />
// //                 <p className="text-sm text-muted-foreground">Uploading...</p>
// //               </div>
// //             ) : (
// //               <div className="flex flex-col items-center gap-2">
// //                 <Upload className="h-8 w-8 text-muted-foreground" />
// //                 <p className="text-sm font-medium">Click to upload {mediaType}</p>
// //                 <p className="text-xs text-muted-foreground">or drag and drop</p>
// //               </div>
// //             )}
// //           </label>
// //         </div>
// //       )}

// //       {/* Edit URL Section */}
// //       {preview && (
// //         <div className="space-y-2">
// //           {!showEditMode ? (
// //             <Button type="button" variant="outline" size="sm" onClick={() => setShowEditMode(true)} className="w-full">
// //               Edit URL
// //             </Button>
// //           ) : (
// //             <div className="flex gap-2">
// //               <input
// //                 type="url"
// //                 value={editUrl}
// //                 onChange={(e) => setEditUrl(e.target.value)}
// //                 placeholder="Enter URL"
// //                 className="flex-1 px-3 py-2 border rounded-md text-sm"
// //               />
// //               <Button type="button" size="sm" onClick={handleUrlUpdate}>
// //                 Save
// //               </Button>
// //               <Button type="button" variant="outline" size="sm" onClick={() => setShowEditMode(false)}>
// //                 Cancel
// //               </Button>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {error && (
// //         <Alert variant="destructive">
// //           <AlertDescription>{error}</AlertDescription>
// //         </Alert>
// //       )}

// //       {mediaType === "image" && preview && (
// //         <ImageEditor
// //           imageUrl={preview}
// //           isOpen={showImageEditor}
// //           onClose={() => {
// //             setShowImageEditor(false)
// //             if (pendingFile && !editUrl) {
// //               // If closing editor without saving on new upload, clear preview
// //               setPreview(null)
// //               setPendingFile(null)
// //             }
// //           }}
// //           onSave={handleImageEdited}
// //         />
// //       )}
// //     </div>
// //   )
// // }


// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { Upload, X, Loader2 } from "lucide-react"

// const API_BASE = "https://api.clicknbit.in"

// interface MediaUploadProps {
//   token: string
//   mediaType: "image" | "video"
//   onUploadSuccess: (url: string) => void
//   currentUrl?: string
// }

// export default function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }: MediaUploadProps) {
//   const [preview, setPreview] = useState<string | null>(currentUrl || null)
//   const [uploading, setUploading] = useState(false)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     if (currentUrl) setPreview(currentUrl)
//   }, [currentUrl])

//   // const uploadFile = async (file: File) => {
//   //   setError("")
//   //   setUploading(true)

//   //   try {
//   //     const formData = new FormData()
//   //     formData.append(mediaType === "image" ? "image" : "video", file)
//   //     const endpoint = mediaType === "image" ? "/api/upload/image" : "/api/upload/video"

//   //     const response = await fetch(`${API_BASE}${endpoint}`, {
//   //       method: "POST",
//   //       headers: { Authorization: `Bearer ${token}` },
//   //       body: formData,
//   //     })

//   //     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`)

//   //     const data = await response.json()
//   //     const uploadedUrl = data.data?.url || data.url || data.data

//   //     if (uploadedUrl) {
//   //       onUploadSuccess(uploadedUrl) // This triggers the DualCropper in NewsForm
//   //       setPreview(uploadedUrl)
//   //     }
//   //   } catch (err) {
//   //     setError(err instanceof Error ? err.message : "Upload failed")
//   //   } finally {
//   //     setUploading(false)
//   //   }
//   // }

//   const uploadFile = async (file: File) => {
//   setError("");
//   setUploading(true);

//   try {
//     const formData = new FormData();
//     const isImage = mediaType === "image";
    
//     formData.append(isImage ? "image" : "video", file);
    
//     // Assign folder based on media type
//     if (isImage) {
//       formData.append("folder", "images/original"); 
//     } else {
//       formData.append("folder", "videos/original"); // Required for video
//     }

//     const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";

//     const response = await fetch(`${API_BASE}${endpoint}`, {
//       method: "POST",
//       headers: { Authorization: `Bearer ${token}` },
//       body: formData,
//     });

//     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);

//     const data = await response.json();
//     const uploadedUrl = data.data?.url || data.url || data.data;

//     if (uploadedUrl) {
//       onUploadSuccess(uploadedUrl);
//       setPreview(uploadedUrl);
//     }
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Upload failed");
//   } finally {
//     setUploading(false);
//   }
// };

//   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
    
//     // Direct upload - no local editor
//  // Inside media-upload.tsx
// const uploadFile = async (file: File) => {
//   setError("");
//   setUploading(true);

//   try {
//     const formData = new FormData();
//     const isImage = mediaType === "image";
    
//     formData.append(isImage ? "image" : "video", file);
    
//     // Assign folder based on media type for initial upload
//     if (isImage) {
//       formData.append("folder", "images/original"); 
//     } else {
//       formData.append("folder", "videos/original"); 
//     }

//     const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";

//     const response = await fetch(`${API_BASE}${endpoint}`, {
//       method: "POST",
//       headers: { Authorization: `Bearer ${token}` },
//       body: formData,
//     });
    

//     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);

//     const data = await response.json();
//     const uploadedUrl = data.data?.url || data.url || data.data;

//     if (uploadedUrl) {
//       // This triggers the DualCropper in NewsForm without saving to news database yet
//       onUploadSuccess(uploadedUrl); 
//       setPreview(uploadedUrl);
//     }
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Upload failed");
//   } finally {
//     setUploading(false);
//   }
// };
// };

//   return (
//     <div className="space-y-3">
//       {preview && (
//         <div className="relative w-full bg-muted rounded-lg overflow-hidden border">
//           {mediaType === "image" ? (
//             <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
//           ) : (
//             <video src={preview} className="w-full h-48 object-cover" controls />
//           )}
//           <button
//             type="button"
//             onClick={() => setPreview(null)}
//             className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded shadow-md"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}

//       {!preview && (
//         <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition">
//           <input
//             type="file"
//             accept={mediaType === "image" ? "image/*" : "video/*"}
//             onChange={handleFileSelect}
//             disabled={uploading}
//             className="hidden"
//             id={`${mediaType}-upload`}
//           />
//           <label htmlFor={`${mediaType}-upload`} className="cursor-pointer">
//             {uploading ? (
//               <div className="flex flex-col items-center gap-2">
//                 <Loader2 className="h-8 w-8 animate-spin text-primary" />
//                 <p className="text-sm">Uploading...</p>
//               </div>
//             ) : (
//               <div className="flex flex-col items-center gap-2">
//                 <Upload className="h-8 w-8 text-muted-foreground" />
//                 <p className="text-sm font-medium">Click to upload {mediaType}</p>
//               </div>
//             )}
//           </label>
//         </div>
//       )}

//       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
//     </div>
//   )
// }



















"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, X, Loader2 } from "lucide-react"

const API_BASE = "https://api.clicknbit.in"

interface MediaUploadProps {
  token: string
  mediaType: "image" | "video"
  onUploadSuccess: (
    url: string,
    blobUrl?: File
  ) => void
  currentUrl?: string
}

export default function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }: MediaUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentUrl || null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (currentUrl) setPreview(currentUrl)
  }, [currentUrl])

  const uploadFile = async (file: File) => {
    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      const isImage = mediaType === "image";
      
      formData.append(isImage ? "image" : "video", file);
      
      
      if (isImage) {
        formData.append("folder", "images/original"); 
      } else {
        formData.append("folder", "videos/original"); 
      }

      const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);

      const data = await response.json();
      const uploadedUrl = data.data?.url || data.url || data.data;

      if (uploadedUrl) {
      
        console.log("uploadedUrl", uploadedUrl);
        // Triggers the DualCropper in NewsForm without saving to news database yet
        onUploadSuccess(uploadedUrl, file); 
        setPreview(uploadedUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await uploadFile(file)
  }

  return (
    <div className="space-y-3">
      {preview && (
        <div className="relative w-full bg-muted rounded-lg overflow-hidden border">
          {mediaType === "image" ? (
            <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
          ) : (
            <video src={preview} className="w-full h-48 object-cover" controls />
          )}
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded shadow-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {!preview && (
        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition">
          <input
            type="file"
            accept={mediaType === "image" ? "image/*" : "video/*"}
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
            id={`${mediaType}-upload`}
          />
          <label htmlFor={`${mediaType}-upload`} className="cursor-pointer">
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm">Uploading...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload {mediaType}</p>
              </div>
            )}
          </label>
        </div>
      )}

      {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
    </div>
  )
}