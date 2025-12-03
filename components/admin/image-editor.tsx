"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface ImageEditorProps {
  imageUrl: string
  isOpen: boolean
  onClose: () => void
  onSave: (editedImage: File) => void
}

type ResizeHandle = "top-left" | "top-right" | "bottom-left" | "bottom-right" | null

export default function ImageEditor({ imageUrl, isOpen, onClose, onSave }: ImageEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [cropBox, setCropBox] = useState({ x: 0, y: 0, width: 100, height: 100 })
  const [isDraggingBox, setIsDraggingBox] = useState(false)
  const [resizingHandle, setResizingHandle] = useState<ResizeHandle>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [aspectRatioMode, setAspectRatioMode] = useState<"original" | "9:16" | "free">("original")
  const [displayScale, setDisplayScale] = useState(1)

  useEffect(() => {
    if (imageUrl && isOpen) {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        setImage(img)
        // Initialize crop box to full image size
        setCropBox({ x: 0, y: 0, width: img.width, height: img.height })

        // Calculate display scale to fit in container
        const maxWidth = 800
        const maxHeight = 600
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1)
        setDisplayScale(scale)
      }
      img.src = imageUrl
    }
  }, [imageUrl, isOpen])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !image) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size to image size scaled for display
    canvas.width = image.width * displayScale
    canvas.height = image.height * displayScale

    // Draw full image
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

    // Draw semi-transparent overlay outside crop area
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)"

    // Top
    ctx.fillRect(0, 0, canvas.width, cropBox.y * displayScale)
    // Bottom
    ctx.fillRect(0, (cropBox.y + cropBox.height) * displayScale, canvas.width, canvas.height)
    // Left
    ctx.fillRect(0, cropBox.y * displayScale, cropBox.x * displayScale, cropBox.height * displayScale)
    // Right
    ctx.fillRect(
      (cropBox.x + cropBox.width) * displayScale,
      cropBox.y * displayScale,
      canvas.width,
      cropBox.height * displayScale,
    )

    // Draw crop box border
    ctx.strokeStyle = "#fff"
    ctx.lineWidth = 2
    ctx.strokeRect(
      cropBox.x * displayScale,
      cropBox.y * displayScale,
      cropBox.width * displayScale,
      cropBox.height * displayScale,
    )

    // Draw corner handles
    const handleSize = 20
    const handles = [
      { x: cropBox.x, y: cropBox.y }, // top-left
      { x: cropBox.x + cropBox.width, y: cropBox.y }, // top-right
      { x: cropBox.x, y: cropBox.y + cropBox.height }, // bottom-left
      { x: cropBox.x + cropBox.width, y: cropBox.y + cropBox.height }, // bottom-right
    ]

    ctx.fillStyle = "#fff"
    handles.forEach((handle) => {
      ctx.fillRect(
        handle.x * displayScale - handleSize / 2,
        handle.y * displayScale - handleSize / 2,
        handleSize,
        handleSize,
      )
    })
  }, [image, cropBox, displayScale])

  const getHandleAtPosition = (x: number, y: number): ResizeHandle => {
    const handleSize = 20
    const threshold = handleSize

    const handles: { handle: ResizeHandle; x: number; y: number }[] = [
      { handle: "top-left", x: cropBox.x * displayScale, y: cropBox.y * displayScale },
      { handle: "top-right", x: (cropBox.x + cropBox.width) * displayScale, y: cropBox.y * displayScale },
      { handle: "bottom-left", x: cropBox.x * displayScale, y: (cropBox.y + cropBox.height) * displayScale },
      {
        handle: "bottom-right",
        x: (cropBox.x + cropBox.width) * displayScale,
        y: (cropBox.y + cropBox.height) * displayScale,
      },
    ]

    for (const h of handles) {
      if (Math.abs(x - h.x) < threshold && Math.abs(y - h.y) < threshold) {
        return h.handle
      }
    }
    return null
  }

  const isInsideCropBox = (x: number, y: number): boolean => {
    const scaledX = x / displayScale
    const scaledY = y / displayScale
    return (
      scaledX >= cropBox.x &&
      scaledX <= cropBox.x + cropBox.width &&
      scaledY >= cropBox.y &&
      scaledY <= cropBox.y + cropBox.height
    )
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const handle = getHandleAtPosition(x, y)

    if (handle) {
      setResizingHandle(handle)
    } else if (isInsideCropBox(x, y)) {
      setIsDraggingBox(true)
    }

    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!image) return

    const dx = (e.clientX - dragStart.x) / displayScale
    const dy = (e.clientY - dragStart.y) / displayScale

    if (resizingHandle) {
      setCropBox((prev) => {
        let aspectRatio: number | null = null
        if (aspectRatioMode === "9:16") {
          aspectRatio = 9 / 16
        } else if (aspectRatioMode === "original" && image) {
          aspectRatio = image.width / image.height
        }

        const newBox = { ...prev }

        // Calculate based on which handle is being dragged
        switch (resizingHandle) {
          case "top-left":
            if (aspectRatio) {
              // For fixed aspect ratio, adjust both dimensions proportionally
              const ratioChange = Math.min(dx, dy)
              
              newBox.width = Math.max(50, Math.min(prev.width - ratioChange, prev.x + prev.width))
              newBox.height = newBox.width / aspectRatio
              newBox.x = prev.x + (prev.width - newBox.width)
              newBox.y = prev.y + (prev.height - newBox.height)
            } else {
              newBox.x = Math.max(0, Math.min(prev.x + dx, prev.x + prev.width - 50))
              newBox.y = Math.max(0, Math.min(prev.y + dy, prev.y + prev.height - 50))
              newBox.width = prev.width - (newBox.x - prev.x)
              newBox.height = prev.height - (newBox.y - prev.y)
            }
            break
            
          case "top-right":
            if (aspectRatio) {
              newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
              newBox.height = newBox.width / aspectRatio
              newBox.y = prev.y + (prev.height - newBox.height)
            } else {
              newBox.y = Math.max(0, Math.min(prev.y + dy, prev.y + prev.height - 50))
              newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
              newBox.height = prev.height - (newBox.y - prev.y)
            }
            break
            
          case "bottom-left":
            if (aspectRatio) {
              newBox.width = Math.max(50, Math.min(prev.width - dx, prev.x + prev.width))
              newBox.height = newBox.width / aspectRatio
              newBox.x = prev.x + (prev.width - newBox.width)
            } else {
              newBox.x = Math.max(0, Math.min(prev.x + dx, prev.x + prev.width - 50))
              newBox.width = prev.width - (newBox.x - prev.x)
              newBox.height = Math.max(50, Math.min(prev.height + dy, image.height - prev.y))
            }
            break
            
          case "bottom-right":
            if (aspectRatio) {
              newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
              newBox.height = newBox.width / aspectRatio
            } else {
              newBox.width = Math.max(50, Math.min(prev.width + dx, image.width - prev.x))
              newBox.height = Math.max(50, Math.min(prev.height + dy, image.height - prev.y))
            }
            break
        }

        // Ensure crop box stays within image bounds
        newBox.x = Math.max(0, Math.min(newBox.x, image.width - newBox.width))
        newBox.y = Math.max(0, Math.min(newBox.y, image.height - newBox.height))
        
        if (newBox.x + newBox.width > image.width) newBox.width = image.width - newBox.x
        if (newBox.y + newBox.height > image.height) newBox.height = image.height - newBox.y

        return newBox
      })
    } else if (isDraggingBox) {
      // Move crop box
      setCropBox((prev) => {
        const newX = Math.max(0, Math.min(prev.x + dx, image.width - prev.width))
        const newY = Math.max(0, Math.min(prev.y + dy, image.height - prev.height))
        return { ...prev, x: newX, y: newY }
      })
    }

    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDraggingBox(false)
    setResizingHandle(null)
  }

  const getCursor = (e: React.MouseEvent<HTMLCanvasElement>): string => {
    if (isDraggingBox || resizingHandle) return "grabbing"

    const canvas = canvasRef.current
    if (!canvas) return "default"

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const handle = getHandleAtPosition(x, y)
    if (handle) {
      if (handle === "top-left" || handle === "bottom-right") return "nwse-resize"
      if (handle === "top-right" || handle === "bottom-left") return "nesw-resize"
    }

    if (isInsideCropBox(x, y)) return "grab"
    return "default"
  }

  const setAspectRatio = (mode: "original" | "9:16" | "free") => {
    if (!image) return

    setAspectRatioMode(mode)

    if (mode === "original") {
      const originalRatio = image.width / image.height
      // Maintain the center point while changing aspect ratio
      const centerX = cropBox.x + cropBox.width / 2
      const centerY = cropBox.y + cropBox.height / 2
      
      // Adjust width or height to maintain ratio
      const newWidth = cropBox.width
      const newHeight = newWidth / originalRatio
      
      // If new height exceeds image bounds, adjust width instead
      const finalHeight = Math.min(newHeight, image.height)
      const finalWidth = finalHeight * originalRatio
      
      // Calculate new position to maintain center
      const newX = Math.max(0, Math.min(centerX - finalWidth / 2, image.width - finalWidth))
      const newY = Math.max(0, Math.min(centerY - finalHeight / 2, image.height - finalHeight))
      
      setCropBox({
        x: newX,
        y: newY,
        width: finalWidth,
        height: finalHeight,
      })
    } else if (mode === "9:16") {
      const ratio = 9 / 16
      // Maintain the center point while changing aspect ratio
      const centerX = cropBox.x + cropBox.width / 2
      const centerY = cropBox.y + cropBox.height / 2
      
      // Try to maintain current width, adjust height to match 9:16
      const newWidth = cropBox.width
      const newHeight = newWidth / ratio
      
      // If new height exceeds image bounds, adjust width instead
      const finalHeight = Math.min(newHeight, image.height)
      const finalWidth = finalHeight * ratio
      
      // Calculate new position to maintain center
      const newX = Math.max(0, Math.min(centerX - finalWidth / 2, image.width - finalWidth))
      const newY = Math.max(0, Math.min(centerY - finalHeight / 2, image.height - finalHeight))
      
      setCropBox({
        x: newX,
        y: newY,
        width: finalWidth,
        height: finalHeight,
      })
    }
    // For "free" mode, we don't need to do anything - just set the mode
  }

  const handleSave = () => {
    if (!image) return

    const finalCanvas = document.createElement("canvas")
    finalCanvas.width = cropBox.width
    finalCanvas.height = cropBox.height
    const ctx = finalCanvas.getContext("2d")
    if (!ctx) return

    ctx.drawImage(image, cropBox.x, cropBox.y, cropBox.width, cropBox.height, 0, 0, cropBox.width, cropBox.height)

    finalCanvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], "edited-image.jpg", { type: "image/jpeg" })
          onSave(file)
        }
      },
      "image/jpeg",
      0.95,
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Image - Drag corners to resize, drag center to move</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Aspect Ratio Buttons */}
          <div className="flex gap-2 justify-center">
            <Button
              variant={aspectRatioMode === "original" ? "default" : "outline"}
              onClick={() => setAspectRatio("original")}
              size="sm"
            >
              Original
            </Button>
            <Button
              variant={aspectRatioMode === "9:16" ? "default" : "outline"}
              onClick={() => setAspectRatio("9:16")}
              size="sm"
            >
              9:16 (Vertical)
            </Button>
            <Button
              variant={aspectRatioMode === "free" ? "default" : "outline"}
              onClick={() => setAspectRatio("free")}
              size="sm"
            >
              Free
            </Button>
          </div>

          {/* Canvas with crop overlay */}
          <div ref={containerRef} className="flex justify-center bg-muted p-4 rounded-lg overflow-auto max-h-[600px]">
            <canvas
              ref={canvasRef}
              className="border"
              onMouseDown={(e) => {
                handleMouseDown(e)
                ;(e.currentTarget as HTMLCanvasElement).style.cursor = getCursor(e)
              }}
              onMouseMove={(e) => {
                handleMouseMove(e)
                ;(e.currentTarget as HTMLCanvasElement).style.cursor = getCursor(e)
              }}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
          </div>

          {/* Crop info */}
          <div className="text-center text-sm text-muted-foreground">
            Crop: {Math.round(cropBox.width)} × {Math.round(cropBox.height)} px
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
