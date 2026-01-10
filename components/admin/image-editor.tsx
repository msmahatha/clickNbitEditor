// // "use client"

// // import type React from "react"
// // import { useState, useRef, useEffect } from "react"
// // import { Button } from "@/components/ui/button"
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

// // interface ImageEditorProps {
// //   imageUrl: string
// //   isOpen: boolean
// //   onClose: () => void
// //   onSave: (editedImage: File) => void
// // }

// // type ResizeHandle = "top-left" | "top-right" | "bottom-left" | "bottom-right" | null

// // export default function ImageEditor({ imageUrl, isOpen, onClose, onSave }: ImageEditorProps) {
// //   const canvasRef = useRef<HTMLCanvasElement>(null)
// //   const containerRef = useRef<HTMLDivElement>(null)
// //   const [image, setImage] = useState<HTMLImageElement | null>(null)
// //   const [cropBox, setCropBox] = useState({ x: 0, y: 0, width: 100, height: 100 })
// //   const [isDraggingBox, setIsDraggingBox] = useState(false)
// //   const [resizingHandle, setResizingHandle] = useState<ResizeHandle>(null)
// //   const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
// //   const [aspectRatioMode, setAspectRatioMode] = useState<"original" | "9:16" | "free">("original")
// //   const [displayScale, setDisplayScale] = useState(1)

// //   useEffect(() => {
// //     if (imageUrl && isOpen) {
// //       const img = new Image()
// //       img.crossOrigin = "anonymous"
// //       img.onload = () => {
// //         setImage(img)
// //         // Initialize crop box to full image size
// //         setCropBox({ x: 0, y: 0, width: img.width, height: img.height })

// //         // Calculate display scale to fit in container
// //         const maxWidth = 800
// //         const maxHeight = 600
// //         const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1)
// //         setDisplayScale(scale)
// //       }
// //       img.src = imageUrl
// //     }
// //   }, [imageUrl, isOpen])

// //   useEffect(() => {
// //     const canvas = canvasRef.current
// //     if (!canvas || !image) return

// //     const ctx = canvas.getContext("2d")
// //     if (!ctx) return

// //     // Set canvas size to image size scaled for display
// //     canvas.width = image.width * displayScale
// //     canvas.height = image.height * displayScale

// //     // Draw full image
// //     ctx.clearRect(0, 0, canvas.width, canvas.height)
// //     ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

// //     // Draw semi-transparent overlay outside crop area
// //     ctx.fillStyle = "rgba(0, 0, 0, 0.5)"

// //     // Top
// //     ctx.fillRect(0, 0, canvas.width, cropBox.y * displayScale)
// //     // Bottom
// //     ctx.fillRect(0, (cropBox.y + cropBox.height) * displayScale, canvas.width, canvas.height)
// //     // Left
// //     ctx.fillRect(0, cropBox.y * displayScale, cropBox.x * displayScale, cropBox.height * displayScale)
// //     // Right
// //     ctx.fillRect(
// //       (cropBox.x + cropBox.width) * displayScale,
// //       cropBox.y * displayScale,
// //       canvas.width,
// //       cropBox.height * displayScale,
// //     )

// //     // Draw crop box border
// //     ctx.strokeStyle = "#fff"
// //     ctx.lineWidth = 2
// //     ctx.strokeRect(
// //       cropBox.x * displayScale,
// //       cropBox.y * displayScale,
// //       cropBox.width * displayScale,
// //       cropBox.height * displayScale,
// //     )

// //     // Draw corner handles
// //     const handleSize = 20
// //     const handles = [
// //       { x: cropBox.x, y: cropBox.y }, // top-left
// //       { x: cropBox.x + cropBox.width, y: cropBox.y }, // top-right
// //       { x: cropBox.x, y: cropBox.y + cropBox.height }, // bottom-left
// //       { x: cropBox.x + cropBox.width, y: cropBox.y + cropBox.height }, // bottom-right
// //     ]

// //     ctx.fillStyle = "#fff"
// //     handles.forEach((handle) => {
// //       ctx.fillRect(
// //         handle.x * displayScale - handleSize / 2,
// //         handle.y * displayScale - handleSize / 2,
// //         handleSize,
// //         handleSize,
// //       )
// //     })
// //   }, [image, cropBox, displayScale])

// //   const getHandleAtPosition = (x: number, y: number): ResizeHandle => {
// //     const handleSize = 20
// //     const threshold = handleSize

// //     const handles: { handle: ResizeHandle; x: number; y: number }[] = [
// //       { handle: "top-left", x: cropBox.x * displayScale, y: cropBox.y * displayScale },
// //       { handle: "top-right", x: (cropBox.x + cropBox.width) * displayScale, y: cropBox.y * displayScale },
// //       { handle: "bottom-left", x: cropBox.x * displayScale, y: (cropBox.y + cropBox.height) * displayScale },
// //       {
// //         handle: "bottom-right",
// //         x: (cropBox.x + cropBox.width) * displayScale,
// //         y: (cropBox.y + cropBox.height) * displayScale,
// //       },
// //     ]

// //     for (const h of handles) {
// //       if (Math.abs(x - h.x) < threshold && Math.abs(y - h.y) < threshold) {
// //         return h.handle
// //       }
// //     }
// //     return null
// //   }

// //   const isInsideCropBox = (x: number, y: number): boolean => {
// //     const scaledX = x / displayScale
// //     const scaledY = y / displayScale
// //     return (
// //       scaledX >= cropBox.x &&
// //       scaledX <= cropBox.x + cropBox.width &&
// //       scaledY >= cropBox.y &&
// //       scaledY <= cropBox.y + cropBox.height
// //     )
// //   }

// //   const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
// //     const canvas = canvasRef.current
// //     if (!canvas) return

// //     const rect = canvas.getBoundingClientRect()
// //     const x = e.clientX - rect.left
// //     const y = e.clientY - rect.top

// //     const handle = getHandleAtPosition(x, y)

// //     if (handle) {
// //       setResizingHandle(handle)
// //     } else if (isInsideCropBox(x, y)) {
// //       setIsDraggingBox(true)
// //     }

// //     setDragStart({ x: e.clientX, y: e.clientY })
// //   }

// //   const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
// //     if (!image) return

// //     const dx = (e.clientX - dragStart.x) / displayScale
// //     const dy = (e.clientY - dragStart.y) / displayScale

// //     if (resizingHandle) {
// //       setCropBox((prev) => {
// //         let aspectRatio: number | null = null
// //         if (aspectRatioMode === "9:16") {
// //           aspectRatio = 9 / 16
// //         } else if (aspectRatioMode === "original" && image) {
// //           aspectRatio = image.width / image.height
// //         }

// //         const newBox = { ...prev }

// //         // Calculate based on which handle is being dragged
// //         switch (resizingHandle) {
// //           case "top-left":
// //             if (aspectRatio) {
// //               // For fixed aspect ratio, adjust both dimensions proportionally
// //               const ratioChange = Math.min(dx, dy)
              
// //               newBox.width = Math.max(50, Math.min(prev.width - ratioChange, prev.x + prev.width))
// //               newBox.height = newBox.width / aspectRatio
// //               newBox.x = prev.x + (prev.width - newBox.width)
// //               newBox.y = prev.y + (prev.height - newBox.height)
// //             } else {
// //               newBox.x = Math.max(0, Math.min(prev.x + dx, prev.x + prev.width - 50))
// //               newBox.y = Math.max(0, Math.min(prev.y + dy, prev.y + prev.height - 50))
// //               newBox.width = prev.width - (newBox.x - prev.x)
// //               newBox.height = prev.height - (newBox.y - prev.y)
// //             }
// //             break
            
// //           case "top-right":
// //             if (aspectRatio) {
// //               newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
// //               newBox.height = newBox.width / aspectRatio
// //               newBox.y = prev.y + (prev.height - newBox.height)
// //             } else {
// //               newBox.y = Math.max(0, Math.min(prev.y + dy, prev.y + prev.height - 50))
// //               newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
// //               newBox.height = prev.height - (newBox.y - prev.y)
// //             }
// //             break
            
// //           case "bottom-left":
// //             if (aspectRatio) {
// //               newBox.width = Math.max(50, Math.min(prev.width - dx, prev.x + prev.width))
// //               newBox.height = newBox.width / aspectRatio
// //               newBox.x = prev.x + (prev.width - newBox.width)
// //             } else {
// //               newBox.x = Math.max(0, Math.min(prev.x + dx, prev.x + prev.width - 50))
// //               newBox.width = prev.width - (newBox.x - prev.x)
// //               newBox.height = Math.max(50, Math.min(prev.height + dy, image.height - prev.y))
// //             }
// //             break
            
// //           case "bottom-right":
// //             if (aspectRatio) {
// //               newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
// //               newBox.height = newBox.width / aspectRatio
// //             } else {
// //               newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
// //               newBox.height = Math.max(50, Math.min(prev.height + dy, image.height - prev.y))
// //             }
// //             break
// //         }

// //         // Ensure crop box stays within image bounds
// //         newBox.x = Math.max(0, Math.min(newBox.x, image.width - newBox.width))
// //         newBox.y = Math.max(0, Math.min(newBox.y, image.height - newBox.height))
        
// //         if (newBox.x + newBox.width > image.width) newBox.width = image.width - newBox.x
// //         if (newBox.y + newBox.height > image.height) newBox.height = image.height - newBox.y

// //         return newBox
// //       })
// //     } else if (isDraggingBox) {
// //       // Move crop box
// //       setCropBox((prev) => {
// //         const newX = Math.max(0, Math.min(prev.x + dx, image.width - prev.width))
// //         const newY = Math.max(0, Math.min(prev.y + dy, image.height - prev.height))
// //         return { ...prev, x: newX, y: newY }
// //       })
// //     }

// //     setDragStart({ x: e.clientX, y: e.clientY })
// //   }

// //   const handleMouseUp = () => {
// //     setIsDraggingBox(false)
// //     setResizingHandle(null)
// //   }

// //   const getCursor = (e: React.MouseEvent<HTMLCanvasElement>): string => {
// //     if (isDraggingBox || resizingHandle) return "grabbing"

// //     const canvas = canvasRef.current
// //     if (!canvas) return "default"

// //     const rect = canvas.getBoundingClientRect()
// //     const x = e.clientX - rect.left
// //     const y = e.clientY - rect.top

// //     const handle = getHandleAtPosition(x, y)
// //     if (handle) {
// //       if (handle === "top-left" || handle === "bottom-right") return "nwse-resize"
// //       if (handle === "top-right" || handle === "bottom-left") return "nesw-resize"
// //     }

// //     if (isInsideCropBox(x, y)) return "grab"
// //     return "default"
// //   }

// //   const setAspectRatio = (mode: "original" | "9:16" | "free") => {
// //     if (!image) return

// //     setAspectRatioMode(mode)

// //     if (mode === "original") {
// //       const originalRatio = image.width / image.height
// //       // Maintain the center point while changing aspect ratio
// //       const centerX = cropBox.x + cropBox.width / 2
// //       const centerY = cropBox.y + cropBox.height / 2
      
// //       // Adjust width or height to maintain ratio
// //       const newWidth = cropBox.width
// //       const newHeight = newWidth / originalRatio
      
// //       // If new height exceeds image bounds, adjust width instead
// //       const finalHeight = Math.min(newHeight, image.height)
// //       const finalWidth = finalHeight * originalRatio
      
// //       // Calculate new position to maintain center
// //       const newX = Math.max(0, Math.min(centerX - finalWidth / 2, image.width - finalWidth))
// //       const newY = Math.max(0, Math.min(centerY - finalHeight / 2, image.height - finalHeight))
      
// //       setCropBox({
// //         x: newX,
// //         y: newY,
// //         width: finalWidth,
// //         height: finalHeight,
// //       })
// //     } else if (mode === "9:16") {
// //       const ratio = 9 / 16
// //       // Maintain the center point while changing aspect ratio
// //       const centerX = cropBox.x + cropBox.width / 2
// //       const centerY = cropBox.y + cropBox.height / 2
      
// //       // Try to maintain current width, adjust height to match 9:16
// //       const newWidth = cropBox.width
// //       const newHeight = newWidth / ratio
      
// //       // If new height exceeds image bounds, adjust width instead
// //       const finalHeight = Math.min(newHeight, image.height)
// //       const finalWidth = finalHeight * ratio
      
// //       // Calculate new position to maintain center
// //       const newX = Math.max(0, Math.min(centerX - finalWidth / 2, image.width - finalWidth))
// //       const newY = Math.max(0, Math.min(centerY - finalHeight / 2, image.height - finalHeight))
      
// //       setCropBox({
// //         x: newX,
// //         y: newY,
// //         width: finalWidth,
// //         height: finalHeight,
// //       })
// //     }
// //     // For "free" mode, we don't need to do anything - just set the mode
// //   }

// //   const handleSave = () => {
// //     if (!image) return

// //     const finalCanvas = document.createElement("canvas")
// //     finalCanvas.width = cropBox.width
// //     finalCanvas.height = cropBox.height
// //     const ctx = finalCanvas.getContext("2d")
// //     if (!ctx) return

// //     ctx.drawImage(image, cropBox.x, cropBox.y, cropBox.width, cropBox.height, 0, 0, cropBox.width, cropBox.height)

// //     finalCanvas.toBlob(
// //       (blob) => {
// //         if (blob) {
// //           const file = new File([blob], "edited-image.jpg", { type: "image/jpeg" })
// //           onSave(file)
// //         }
// //       },
// //       "image/jpeg",
// //       0.95,
// //     )
// //   }

// //   return (
// //     <Dialog open={isOpen} onOpenChange={onClose}>
// //       <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
// //         <DialogHeader>
// //           <DialogTitle>Edit Image - Drag corners to resize, drag center to move</DialogTitle>
// //         </DialogHeader>

// //         <div className="space-y-4">
// //           {/* Aspect Ratio Buttons */}
// //           <div className="flex gap-2 justify-center">
// //             <Button
// //               variant={aspectRatioMode === "original" ? "default" : "outline"}
// //               onClick={() => setAspectRatio("original")}
// //               size="sm"
// //             >
// //               Original
// //             </Button>
// //             <Button
// //               variant={aspectRatioMode === "9:16" ? "default" : "outline"}
// //               onClick={() => setAspectRatio("9:16")}
// //               size="sm"
// //             >
// //               9:16 (Vertical)
// //             </Button>
// //             <Button
// //               variant={aspectRatioMode === "free" ? "default" : "outline"}
// //               onClick={() => setAspectRatio("free")}
// //               size="sm"
// //             >
// //               Free
// //             </Button>
// //           </div>

// //           {/* Canvas with crop overlay */}
// //           <div ref={containerRef} className="flex justify-center bg-muted p-4 rounded-lg overflow-auto max-h-[600px]">
// //             <canvas
// //               ref={canvasRef}
// //               className="border"
// //               onMouseDown={(e) => {
// //                 handleMouseDown(e)
// //                 ;(e.currentTarget as HTMLCanvasElement).style.cursor = getCursor(e)
// //               }}
// //               onMouseMove={(e) => {
// //                 handleMouseMove(e)
// //                 ;(e.currentTarget as HTMLCanvasElement).style.cursor = getCursor(e)
// //               }}
// //               onMouseUp={handleMouseUp}
// //               onMouseLeave={handleMouseUp}
// //             />
// //           </div>

// //           {/* Crop info */}
// //           <div className="text-center text-sm text-muted-foreground">
// //             Crop: {Math.round(cropBox.width)} × {Math.round(cropBox.height)} px
// //           </div>
// //         </div>

// //         <DialogFooter>
// //           <Button variant="outline" onClick={onClose}>
// //             Cancel
// //           </Button>
// //           <Button onClick={handleSave}>Save Changes</Button>
// //         </DialogFooter>
// //       </DialogContent>
// //     </Dialog>
// //   )
// // }












// "use client"

// import type React from "react"
// import { useState, useRef, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

// interface ImageEditorProps {
//   imageUrl: string
//   isOpen: boolean
//   onClose: () => void
//   onSave: (portrait: File, square: File) => void
// }

// type ResizeHandle = "top-left" | "top-right" | "bottom-left" | "bottom-right" | null

// export default function ImageEditor({ imageUrl, isOpen, onClose, onSave }: ImageEditorProps) {
//   const canvasRef1 = useRef<HTMLCanvasElement>(null)
//   const canvasRef2 = useRef<HTMLCanvasElement>(null)
//   const [image, setImage] = useState<HTMLImageElement | null>(null)
  
//   // Two independent crop boxes for Portrait and Square
//   const [cropBox1, setCropBox1] = useState({ x: 0, y: 0, width: 100, height: 100 })
//   const [cropBox2, setCropBox2] = useState({ x: 0, y: 0, width: 100, height: 100 })
  
//   const [activeCanvas, setActiveCanvas] = useState<1 | 2 | null>(null)
//   const [isDraggingBox, setIsDraggingBox] = useState(false)
//   const [resizingHandle, setResizingHandle] = useState<ResizeHandle>(null)
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
//   const [displayScale, setDisplayScale] = useState(1)

//   useEffect(() => {
//     if (imageUrl && isOpen) {
//       const img = new Image()
//       img.crossOrigin = "anonymous"
//       img.onload = () => {
//         setImage(img)
        
//         // Initialize Portrait (9:16)
//         const pHeight = img.height
//         const pWidth = pHeight * (9 / 16)
//         setCropBox1({ x: (img.width - pWidth) / 2, y: 0, width: pWidth, height: pHeight })
        
//         // Initialize Square (1:1)
//         const sSize = Math.min(img.width, img.height)
//         setCropBox2({ x: (img.width - sSize) / 2, y: (img.height - sSize) / 2, width: sSize, height: sSize })

//         // Display scale to fit two canvases side by side
//         const maxWidth = 500 
//         const scale = Math.min(maxWidth / img.width, 400 / img.height, 1)
//         setDisplayScale(scale)
//       }
//       img.src = imageUrl
//     }
//   }, [imageUrl, isOpen])

//   const drawCanvas = (canvas: HTMLCanvasElement | null, cropBox: typeof cropBox1) => {
//     if (!canvas || !image) return
//     const ctx = canvas.getContext("2d")
//     if (!ctx) return

//     canvas.width = image.width * displayScale
//     canvas.height = image.height * displayScale
//     ctx.clearRect(0, 0, canvas.width, canvas.height)
//     ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

//     // Overlay
//     ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
//     ctx.fillRect(0, 0, canvas.width, cropBox.y * displayScale)
//     ctx.fillRect(0, (cropBox.y + cropBox.height) * displayScale, canvas.width, canvas.height)
//     ctx.fillRect(0, cropBox.y * displayScale, cropBox.x * displayScale, cropBox.height * displayScale)
//     ctx.fillRect((cropBox.x + cropBox.width) * displayScale, cropBox.y * displayScale, canvas.width, cropBox.height * displayScale)

//     // Border
//     ctx.strokeStyle = "#fff"
//     ctx.lineWidth = 2
//     ctx.strokeRect(cropBox.x * displayScale, cropBox.y * displayScale, cropBox.width * displayScale, cropBox.height * displayScale)

//     // Handles
//     const handleSize = 15
//     const handles = [
//       { x: cropBox.x, y: cropBox.y },
//       { x: cropBox.x + cropBox.width, y: cropBox.y },
//       { x: cropBox.x, y: cropBox.y + cropBox.height },
//       { x: cropBox.x + cropBox.width, y: cropBox.y + cropBox.height },
//     ]
//     ctx.fillStyle = "#fff"
//     handles.forEach((h) => ctx.fillRect(h.x * displayScale - handleSize / 2, h.y * displayScale - handleSize / 2, handleSize, handleSize))
//   }

//   useEffect(() => {
//     drawCanvas(canvasRef1.current, cropBox1)
//     drawCanvas(canvasRef2.current, cropBox2)
//   }, [image, cropBox1, cropBox2, displayScale])

//   const handleMouseDown = (e: React.MouseEvent, canvasNum: 1 | 2) => {
//     const canvas = canvasNum === 1 ? canvasRef1.current : canvasRef2.current
//     if (!canvas) return
    
//     setActiveCanvas(canvasNum)
//     const rect = canvas.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const y = e.clientY - rect.top
//     const currentBox = canvasNum === 1 ? cropBox1 : cropBox2
    
//     const threshold = 20
//     const checkHandle = (bx: number, by: number) => Math.abs(x - bx * displayScale) < threshold && Math.abs(y - by * displayScale) < threshold

//     if (checkHandle(currentBox.x, currentBox.y)) setResizingHandle("top-left")
//     else if (checkHandle(currentBox.x + currentBox.width, currentBox.y)) setResizingHandle("top-right")
//     else if (checkHandle(currentBox.x, currentBox.y + currentBox.height)) setResizingHandle("bottom-left")
//     else if (checkHandle(currentBox.x + currentBox.width, currentBox.y + currentBox.height)) setResizingHandle("bottom-right")
//     else if (x / displayScale >= currentBox.x && x / displayScale <= currentBox.x + currentBox.width && y / displayScale >= currentBox.y && y / displayScale <= currentBox.y + currentBox.height) {
//       setIsDraggingBox(true)
//     }
//     setDragStart({ x: e.clientX, y: e.clientY })
//   }

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!activeCanvas || !image) return
//     const dx = (e.clientX - dragStart.x) / displayScale
//     const dy = (e.clientY - dragStart.y) / displayScale
//     const ratio = activeCanvas === 1 ? 9 / 16 : 1 / 1

//     const updateBox = (prev: typeof cropBox1) => {
//       let newBox = { ...prev }
//       if (resizingHandle) {
//         if (resizingHandle === "bottom-right") {
//             newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
//             newBox.height = newBox.width / ratio
//         } else if (resizingHandle === "top-left") {
//             newBox.width = Math.max(50, prev.width - dx)
//             newBox.height = newBox.width / ratio
//             newBox.x = prev.x + (prev.width - newBox.width)
//             newBox.y = prev.y + (prev.height - newBox.height)
//         }
//       } else if (isDraggingBox) {
//         newBox.x = Math.max(0, Math.min(prev.x + dx, image.width - prev.width))
//         newBox.y = Math.max(0, Math.min(prev.y + dy, image.height - prev.height))
//       }
//       return newBox
//     }

//     if (activeCanvas === 1) setCropBox1(updateBox)
//     else setCropBox2(updateBox)
//     setDragStart({ x: e.clientX, y: e.clientY })
//   }

//   const handleSave = async () => {
//     if (!image) return
//     const processCrop = (box: typeof cropBox1): Promise<File> => {
//       return new Promise((resolve) => {
//         const canvas = document.createElement("canvas")
//         canvas.width = box.width
//         canvas.height = box.height
//         canvas.getContext("2d")?.drawImage(image, box.x, box.y, box.width, box.height, 0, 0, box.width, box.height)
//         canvas.toBlob((blob) => resolve(new File([blob!], "crop.jpg", { type: "image/jpeg" })), "image/jpeg", 0.95)
//       })
//     }

//     const portraitFile = await processCrop(cropBox1)
//     const squareFile = await processCrop(cropBox2)
//     onSave(portraitFile, squareFile)
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onClose}>
//       <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Crop Thumbnails (Left: 9:16 Portrait | Right: 1:1 Square)</DialogTitle>
//         </DialogHeader>

//         <div className="space-y-4" 
//              onMouseMove={handleMouseMove} 
//              onMouseUp={() => { setIsDraggingBox(false); setResizingHandle(null); setActiveCanvas(null); }}>
          
//           <div className="flex flex-row gap-8 justify-center bg-muted p-4 rounded-lg overflow-x-auto">
//             <div className="flex flex-col items-center gap-2">
//               <span className="text-xs font-bold uppercase">9:16 Portrait</span>
//               <canvas ref={canvasRef1} className="border shadow-md" onMouseDown={(e) => handleMouseDown(e, 1)} />
//             </div>

//             <div className="flex flex-col items-center gap-2">
//               <span className="text-xs font-bold uppercase">1:1 Square</span>
//               <canvas ref={canvasRef2} className="border shadow-md" onMouseDown={(e) => handleMouseDown(e, 2)} />
//             </div>
//           </div>

//           <div className="text-center text-sm text-muted-foreground">
//             Portrait: {Math.round(cropBox1.width)}x{Math.round(cropBox1.height)}px | 
//             Square: {Math.round(cropBox2.width)}x{Math.round(cropBox2.height)}px
//           </div>
//         </div>

//         <DialogFooter>
//           <Button variant="outline" onClick={onClose}>Cancel</Button>
//           <Button onClick={handleSave}>Save Both Crops</Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   )
// }


"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface ImageEditorProps {
  imageUrl: string // This can be an image URL or Video URL
  isOpen: boolean
  onClose: () => void
  onSave: (portrait: File, square: File) => void
  isVideo?: boolean // New prop to toggle video mode
}

type ResizeHandle = "top-left" | "top-right" | "bottom-left" | "bottom-right" | null

export default function ImageEditor({ imageUrl, isOpen, onClose, onSave, isVideo = false }: ImageEditorProps) {
  const canvasRef1 = useRef<HTMLCanvasElement>(null)
  const canvasRef2 = useRef<HTMLCanvasElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [hasCapturedFrame, setHasCapturedFrame] = useState(!isVideo)
  
  const [cropBox1, setCropBox1] = useState({ x: 0, y: 0, width: 100, height: 100 })
  const [cropBox2, setCropBox2] = useState({ x: 0, y: 0, width: 100, height: 100 })
  
  const [activeCanvas, setActiveCanvas] = useState<1 | 2 | null>(null)
  const [isDraggingBox, setIsDraggingBox] = useState(false)
  const [resizingHandle, setResizingHandle] = useState<ResizeHandle>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [displayScale, setDisplayScale] = useState(1)

  // Initialize Image or Video
  useEffect(() => {
    if (imageUrl && isOpen && !isVideo) {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => initCrops(img)
      img.src = imageUrl
    }
  }, [imageUrl, isOpen, isVideo])

  const initCrops = (img: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement) => {
    const width = img instanceof HTMLVideoElement ? img.videoWidth : img.width
    const height = img instanceof HTMLVideoElement ? img.videoHeight : img.height

    const pHeight = height
    const pWidth = pHeight * (9 / 16)
    setCropBox1({ x: (width - pWidth) / 2, y: 0, width: pWidth, height: pHeight })
    
    const sSize = Math.min(width, height)
    setCropBox2({ x: (width - sSize) / 2, y: (height - sSize) / 2, width: sSize, height: sSize })

    const maxWidth = 500 
    const scale = Math.min(maxWidth / width, 400 / height, 1)
    setDisplayScale(scale)
    
    if (!(img instanceof HTMLVideoElement)) {
        setImage(img as HTMLImageElement)
    }
  }

  const handleCaptureFrame = () => {
    if (!videoRef.current) return
    const video = videoRef.current
    const canvas = document.createElement("canvas")
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext("2d")?.drawImage(video, 0, 0)
    
    const img = new Image()
    img.src = canvas.toDataURL("image/jpeg")
    img.onload = () => {
        setImage(img)
        initCrops(img)
        setHasCapturedFrame(true)
    }
  }

  const drawCanvas = (canvas: HTMLCanvasElement | null, cropBox: typeof cropBox1) => {
    if (!canvas || !image) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = image.width * displayScale
    canvas.height = image.height * displayScale
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

    ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
    ctx.fillRect(0, 0, canvas.width, cropBox.y * displayScale)
    ctx.fillRect(0, (cropBox.y + cropBox.height) * displayScale, canvas.width, canvas.height)
    ctx.fillRect(0, cropBox.y * displayScale, cropBox.x * displayScale, cropBox.height * displayScale)
    ctx.fillRect((cropBox.x + cropBox.width) * displayScale, cropBox.y * displayScale, canvas.width, cropBox.height * displayScale)

    ctx.strokeStyle = "#fff"
    ctx.lineWidth = 2
    ctx.strokeRect(cropBox.x * displayScale, cropBox.y * displayScale, cropBox.width * displayScale, cropBox.height * displayScale)

    const handleSize = 15
    const handles = [{ x: cropBox.x, y: cropBox.y }, { x: cropBox.x + cropBox.width, y: cropBox.y }, { x: cropBox.x, y: cropBox.y + cropBox.height }, { x: cropBox.x + cropBox.width, y: cropBox.y + cropBox.height }]
    ctx.fillStyle = "#fff"
    handles.forEach((h) => ctx.fillRect(h.x * displayScale - handleSize / 2, h.y * displayScale - handleSize / 2, handleSize, handleSize))
  }

  useEffect(() => {
    if (hasCapturedFrame) {
        drawCanvas(canvasRef1.current, cropBox1)
        drawCanvas(canvasRef2.current, cropBox2)
    }
  }, [image, cropBox1, cropBox2, displayScale, hasCapturedFrame])

  const handleMouseDown = (e: React.MouseEvent, canvasNum: 1 | 2) => {
    const canvas = canvasNum === 1 ? canvasRef1.current : canvasRef2.current
    if (!canvas) return
    setActiveCanvas(canvasNum)
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const currentBox = canvasNum === 1 ? cropBox1 : cropBox2
    const threshold = 20
    const checkHandle = (bx: number, by: number) => Math.abs(x - bx * displayScale) < threshold && Math.abs(y - by * displayScale) < threshold

    if (checkHandle(currentBox.x, currentBox.y)) setResizingHandle("top-left")
    else if (checkHandle(currentBox.x + currentBox.width, currentBox.y)) setResizingHandle("top-right")
    else if (checkHandle(currentBox.x, currentBox.y + currentBox.height)) setResizingHandle("bottom-left")
    else if (checkHandle(currentBox.x + currentBox.width, currentBox.y + currentBox.height)) setResizingHandle("bottom-right")
    else if (x / displayScale >= currentBox.x && x / displayScale <= currentBox.x + currentBox.width && y / displayScale >= currentBox.y && y / displayScale <= currentBox.y + currentBox.height) setIsDraggingBox(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!activeCanvas || !image) return
    const dx = (e.clientX - dragStart.x) / displayScale
    const dy = (e.clientY - dragStart.y) / displayScale
    const ratio = activeCanvas === 1 ? 9 / 16 : 1 / 1

    const updateBox = (prev: typeof cropBox1) => {
      let newBox = { ...prev }
      if (resizingHandle) {
        if (resizingHandle === "bottom-right") {
            newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
            newBox.height = newBox.width / ratio
        } else if (resizingHandle === "top-left") {
            newBox.width = Math.max(50, prev.width - dx)
            newBox.height = newBox.width / ratio
            newBox.x = prev.x + (prev.width - newBox.width)
            newBox.y = prev.y + (prev.height - newBox.height)
        }
      } else if (isDraggingBox) {
        newBox.x = Math.max(0, Math.min(prev.x + dx, image.width - prev.width))
        newBox.y = Math.max(0, Math.min(prev.y + dy, image.height - prev.height))
      }
      return newBox
    }

    if (activeCanvas === 1) setCropBox1(updateBox)
    else setCropBox2(updateBox)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleSave = async () => {
    if (!image) return
    const processCrop = (box: typeof cropBox1): Promise<File> => {
      return new Promise((resolve) => {
        const canvas = document.createElement("canvas")
        canvas.width = box.width
        canvas.height = box.height
        canvas.getContext("2d")?.drawImage(image, box.x, box.y, box.width, box.height, 0, 0, box.width, box.height)
        canvas.toBlob((blob) => resolve(new File([blob!], "crop.jpg", { type: "image/jpeg" })), "image/jpeg", 0.95)
      })
    }
    const portraitFile = await processCrop(cropBox1)
    const squareFile = await processCrop(cropBox2)
    onSave(portraitFile, squareFile)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* <DialogContent  className="max-w-7xl max-h-[95vh] overflow-y-auto"> */}
       <DialogContent  fullscreen >
        <DialogHeader>
          <DialogTitle>
            {isVideo && !hasCapturedFrame ? "Step 1: Pause Video & Capture Frame" : "Step 2: Adjust Thumbnails"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4" onMouseMove={handleMouseMove} onMouseUp={() => { setIsDraggingBox(false); setResizingHandle(null); setActiveCanvas(null); }}>
          
          {isVideo && !hasCapturedFrame && (
            <div className="flex flex-col items-center gap-4 bg-black p-4 rounded-lg">
                <video ref={videoRef} src={imageUrl} controls className="max-h-[400px] w-full" />
                <Button onClick={handleCaptureFrame} className="bg-red-600 hover:bg-red-700">Capture Frame to Crop</Button>
            </div>
          )}

          {hasCapturedFrame && (
            <>
                <div className="flex flex-row gap-8 justify-center bg-muted p-4 rounded-lg overflow-x-auto">
                    <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-bold uppercase">9:16 Portrait</span>
                    <canvas ref={canvasRef1} className="border shadow-md" onMouseDown={(e) => handleMouseDown(e, 1)} />
                    </div>

                    <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-bold uppercase">1:1 Square</span>
                    <canvas ref={canvasRef2} className="border shadow-md" onMouseDown={(e) => handleMouseDown(e, 2)} />
                    </div>
                </div>
                {isVideo && (
                    <div className="flex justify-center">
                        <Button variant="outline" size="sm" onClick={() => setHasCapturedFrame(false)}>Retake Video Frame</Button>
                    </div>
                )}
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!hasCapturedFrame}>Save Both Crops</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}