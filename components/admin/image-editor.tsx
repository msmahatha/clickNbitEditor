"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

interface ImageEditorProps {
  imageUrl: string
  isOpen: boolean
  onClose: () => void
  onSave: (editedImage: File) => void
}

export default function ImageEditor({ imageUrl, isOpen, onClose, onSave }: ImageEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 100, height: 100 })
  const [zoom, setZoom] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [resizeWidth, setResizeWidth] = useState(800)
  const [resizeHeight, setResizeHeight] = useState(600)
  const [maintainAspect, setMaintainAspect] = useState(true)
  const [aspectRatio, setAspectRatio] = useState(1)

  useEffect(() => {
    if (imageUrl && isOpen) {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        setImage(img)
        const imgAspectRatio = img.width / img.height
        setCrop({ x: 0, y: 0, width: img.width, height: img.height })
        setResizeWidth(img.width)
        setResizeHeight(img.height)
        setAspectRatio(imgAspectRatio)
        setMaintainAspect(true) // Keep aspect ratio locked by default
        drawCanvas(img, { x: 0, y: 0, width: img.width, height: img.height }, img.width, img.height)
      }
      img.src = imageUrl
    }
  }, [imageUrl, isOpen])

  const drawCanvas = (
    img: HTMLImageElement,
    cropArea: { x: number; y: number; width: number; height: number },
    outputWidth: number,
    outputHeight: number,
  ) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = outputWidth
    canvas.height = outputHeight

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, cropArea.x, cropArea.y, cropArea.width, cropArea.height, 0, 0, outputWidth, outputHeight)
  }

  useEffect(() => {
    if (image) {
      drawCanvas(image, crop, resizeWidth, resizeHeight)
    }
  }, [crop, image, resizeWidth, resizeHeight])

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !image) return

    const dx = (e.clientX - dragStart.x) / zoom
    const dy = (e.clientY - dragStart.y) / zoom

    setCrop((prev) => ({
      ...prev,
      x: Math.max(0, Math.min(prev.x - dx, image.width - prev.width)),
      y: Math.max(0, Math.min(prev.y - dy, image.height - prev.height)),
    }))

    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleCropWidthChange = (value: number) => {
    if (!image) return
    const newWidth = Math.min(value, image.width - crop.x)
    setCrop((prev) => ({
      ...prev,
      width: newWidth,
      height: maintainAspect ? newWidth / aspectRatio : prev.height,
    }))

    if (maintainAspect) {
      setResizeWidth(newWidth)
      setResizeHeight(Math.round(newWidth / aspectRatio))
    }
  }

  const handleCropHeightChange = (value: number) => {
    if (!image) return
    const newHeight = Math.min(value, image.height - crop.y)
    setCrop((prev) => ({
      ...prev,
      height: newHeight,
      width: maintainAspect ? newHeight * aspectRatio : prev.width,
    }))

    if (maintainAspect) {
      setResizeHeight(newHeight)
      setResizeWidth(Math.round(newHeight * aspectRatio))
    }
  }

  const handleResizeWidthChange = (value: number) => {
    setResizeWidth(value)
    if (maintainAspect) {
      setResizeHeight(Math.round(value / aspectRatio))
    }
  }

  const handleResizeHeightChange = (value: number) => {
    setResizeHeight(value)
    if (maintainAspect) {
      setResizeWidth(Math.round(value * aspectRatio))
    }
  }

  const handleSave = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const finalCanvas = document.createElement("canvas")
    finalCanvas.width = resizeWidth
    finalCanvas.height = resizeHeight
    const ctx = finalCanvas.getContext("2d")
    if (!ctx || !image) return

    ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, resizeWidth, resizeHeight)

    finalCanvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], "edited-image.jpg", { type: "image/jpeg" })
          onSave(file)
        }
      },
      "image/jpeg",
      0.9,
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex justify-center bg-muted p-4 rounded-lg overflow-auto max-h-[600px]">
            <canvas
              ref={canvasRef}
              className="border cursor-move"
              style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
          </div>

          <div className="space-y-3 border-t pt-4">
            <h3 className="font-medium">Crop</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Width: {Math.round(crop.width)}px</Label>
                <Slider
                  value={[crop.width]}
                  onValueChange={([value]) => handleCropWidthChange(value)}
                  min={50}
                  max={image?.width || 1000}
                  step={1}
                />
              </div>

              <div className="space-y-2">
                <Label>Height: {Math.round(crop.height)}px</Label>
                <Slider
                  value={[crop.height]}
                  onValueChange={([value]) => handleCropHeightChange(value)}
                  min={50}
                  max={image?.height || 1000}
                  step={1}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t pt-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Resize</h3>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={maintainAspect}
                  onChange={(e) => setMaintainAspect(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Maintain aspect ratio</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Width: {resizeWidth}px</Label>
                <Slider
                  value={[resizeWidth]}
                  onValueChange={([value]) => handleResizeWidthChange(value)}
                  min={100}
                  max={2000}
                  step={10}
                />
              </div>

              <div className="space-y-2">
                <Label>Height: {resizeHeight}px</Label>
                <Slider
                  value={[resizeHeight]}
                  onValueChange={([value]) => handleResizeHeightChange(value)}
                  min={100}
                  max={2000}
                  step={10}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t pt-4">
            <Label>Zoom: {zoom.toFixed(1)}x</Label>
            <Slider value={[zoom]} onValueChange={([value]) => setZoom(value)} min={0.5} max={3} step={0.1} />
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
