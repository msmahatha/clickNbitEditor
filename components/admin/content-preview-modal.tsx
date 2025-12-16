"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import Image from "next/image"
import React from 'react';

// ---------------- TYPES ----------------

interface NewsPreviewData {
  type: "news"
  title: string
  short_description: string
  content_url: string
  content_type: string
  category: string[]
  is_breaking: boolean
  is_featured: boolean
  fullscreen?: boolean
}

interface AdPreviewData {
  type: "ad"
  title: string
  description: string
  content_url: string
  redirect_url: string
}

interface ContentPreviewModalProps {
  open: boolean
  onClose: () => void
  data: NewsPreviewData | AdPreviewData
}

// ---------------- MAIN MODAL ----------------

/**
 * Renders a content preview modal for either a News item or an Advertisement.
 * The styling is designed to mimic a social feed vertical video/story view (ambient background, overlay text).
 */
export default function ContentPreviewModal({ open, onClose, data }: ContentPreviewModalProps) {
  // Dummy data for social metrics (as defined in original code, for visual preview)
  const dummyLikes = 2300
  const dummyComments = 150
  const dummyShares = 520

  return (
    <Dialog open={open} onOpenChange={onClose}>
      {/* max-w-md provides the narrower width requested previously */}
      <DialogContent className="max-w-md p-0"> 
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>
            Preview - {data.type === "news" ? "News" : "Advertisement"}
          </DialogTitle>
        </DialogHeader>

        <div className="px-6 pb-6">
          <Card className="overflow-hidden bg-card">
            {data.type === "news" ? (
              <NewsPreview
                data={data as NewsPreviewData}
                likes={dummyLikes}
                comments={dummyComments}
                shares={dummyShares}
              />
            ) : (
              <AdPreview
                data={data as AdPreviewData}
                likes={dummyLikes}
                comments={dummyComments}
                shares={dummyShares}
              />
            )}
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ---------------- AMBIENT MODE MEDIA WRAPPER ----------------

/**
 * Wrapper for media content (image/video) with an ambient blurred background 
 * and a dark gradient overlay for text readability.
 */
function MediaWrapper({
  url,
  type,
  badge,
}: {
  url: string
  type: "image" | "video"
  badge?: React.ReactNode
}) {
  return (
    <div className="relative w-full h-[60vh] max-h-[70vh] bg-black overflow-hidden rounded-xl">

      {/* 🔥 Ambient Blurred Background */}
      {/* This image is blurred and scaled up to create an ambient effect behind the main content */}
      <Image
        src={url}
        alt="ambient"
        fill
        unoptimized
        className="object-cover blur-2xl opacity-60 scale-110"
      />

      {/* 🎯 Main Center Media (NO CROP, FULL FIT) */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        {type === "image" && (
          <Image
            src={url}
            alt="preview"
            fill
            unoptimized
            // object-contain is key to showing the image with its original W/H ratio
            className="object-contain" 
          />
        )}

        {type === "video" && (
          <video
            src={url}
            autoPlay
            loop
            muted
            controls
            playsInline
            className="w-full h-full object-contain"
          />
        )}
      </div>

      {/* Bottom Black Gradient (for text readability) */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/60 to-transparent z-20" />

      {/* CATEGORY / FEATURED / SPONSORED BADGES */}
      <div className="absolute top-4 left-4 right-4 z-30">
        {badge}
      </div>
    </div>
  )
}

// ---------------- NEWS PREVIEW ----------------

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
  const isVideo = data.content_url?.match(/\.(mp4|webm|ogg|mov)$/i)
  const mediaType = isVideo ? "video" : "image"

  return (
    <div className="flex flex-col bg-black">

      <MediaWrapper
        url={data.content_url}
        type={mediaType}
        badge={
          <div className="flex justify-between items-center px-2">
            {/* Left Badges */}
            <div className="flex gap-2">
              {data.is_breaking && (
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                  BREAKING
                </span>
              )}
              {data.is_featured && (
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
                  FEATURED
                </span>
              )}
              {data.fullscreen && (
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                  FULLSCREEN
                </span>
              )}
            </div>

            {/* Category Badge */}
            <span className="bg-black/70 px-3 py-1 rounded-full text-xs text-white">
              {Array.isArray(data.category) ? data.category.join(", ") : data.category}
            </span>
          </div>
        }
      />

      {/* TEXT + ACTIONS */}
      <div className="p-6 -mt-10 relative z-30 space-y-4">
        <h3 className="text-xl font-bold text-white">{data.title}</h3>
        <p className="text-sm text-gray-300">{data.short_description}</p>

        <Actions likes={likes} comments={comments} shares={shares} />
      </div>
    </div>
  )
}

// ---------------- AD PREVIEW ----------------

function AdPreview({
  data,
  likes,
  comments,
  shares,
}: {
  data: AdPreviewData
  likes: number
  comments: number
  shares: number
}) {
  const isVideo = data.content_url?.match(/\.(mp4|webm|ogg|mov)$/i)
  const mediaType = isVideo ? "video" : "image"

  return (
    <div className="flex flex-col bg-black">

      <MediaWrapper
        url={data.content_url}
        type={mediaType}
        badge={
          <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
            SPONSORED
          </span>
        }
      />

      <div className="p-6 -mt-10 relative z-30 space-y-4">
        <h3 className="text-xl font-bold text-white">{data.title}</h3>
        <p className="text-sm text-gray-300">{data.description}</p>

        <Actions likes={likes} comments={comments} shares={shares} />
      </div>
    </div>
  )
}

// ---------------- ACTION BUTTONS ----------------

function Actions({ likes, comments, shares }: { likes: number, comments: number, shares: number }) {
  return (
    <div className="flex gap-4 items-center mt-3">
      <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-red-500">
        <Heart className="w-5 h-5" />
        {/* Formatting likes to K (e.g., 2.3K) */}
        {(likes / 1000).toFixed(1)}K 
      </Button>

      <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-blue-500">
        <MessageCircle className="w-5 h-5" />
        {comments}
      </Button>

      <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-green-500">
        <Share2 className="w-5 h-5" />
        {shares}
      </Button>
    </div>
  )
}