"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import Image from "next/image"

interface NewsPreviewData {
  type: "news"
  title: string
  short_description: string
  content_url: string
  content_type: string
  category: string
  is_breaking: boolean
  is_featured: boolean
}

interface ContentPreviewModalProps {
  open: boolean
  onClose: () => void
  data: NewsPreviewData
}

export default function ContentPreviewModal({ open, onClose, data }: ContentPreviewModalProps) {
  const dummyLikes = 2300
  const dummyComments = 150
  const dummyShares = 520

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>Preview - News</DialogTitle>
        </DialogHeader>

        <div className="px-6 pb-6">
          <Card className="overflow-hidden bg-card">
            <NewsPreview data={data} likes={dummyLikes} comments={dummyComments} shares={dummyShares} />
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function NewsPreview({
  data,
  likes,
  comments,
  shares,
}: {
  data: NewsPreviewData
  likes: number
  comments: number
  shares: number
}) {
  const isVideo = data.content_type === "video" || data.content_url?.match(/\.(mp4|webm|ogg|mov)$/i)
  const isImage =
    data.content_type === "image" ||
    (data.content_url && !isVideo && data.content_url.match(/\.(jpg|jpeg|png|gif|webp)$/i))
  const isText = data.content_type === "text" || (!data.content_url && !data.content_type)

  return (
    <div className="flex flex-col h-[600px] bg-gradient-to-b from-black/50 to-black/80">
      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {isImage && data.content_url && (
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={data.content_url || "/placeholder.svg"}
              alt={data.title}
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

        {isVideo && data.content_url && (
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            <video
              src={data.content_url}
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
            <h2 className="text-4xl font-bold text-white leading-tight">{data.title}</h2>
            <p className="text-lg text-gray-200">{data.short_description}</p>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {data.is_breaking && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">BREAKING</span>
          )}
          {data.is_featured && (
            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">FEATURED</span>
          )}
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 right-4">
          <span className="bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
            {data.category}
          </span>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-6 bg-black/90 space-y-4 border-t border-white/10">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{data.title}</h3>
          <p className="text-sm text-gray-300 line-clamp-2">{data.short_description}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-between">
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-red-500">
            <Heart className="w-5 h-5" />
            <span className="text-xs">{(likes / 1000).toFixed(1)}K</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-blue-500">
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs">{comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-green-500">
            <Share2 className="w-5 h-5" />
            <span className="text-xs">{shares}</span>
          </Button>
          <Button size="sm" className="ml-auto">
            Read More
          </Button>
        </div>
      </div>
    </div>
  )
}
