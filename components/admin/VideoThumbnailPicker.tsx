"use client"

import React, { useRef, useState, useEffect } from "react";
import DualCropper from "./DualCropper";

interface VideoThumbnailPickerProps {
  open: boolean
  videoUrl: string | null
  onClose: () => void
  // Pass back full objects including File and pixelCrop for compression logic
  onDone: (results: {
    vertical: { url: string, file: File, pixelCrop: any },
    horizontal: { url: string, file: File, pixelCrop: any }
  }) => void
}

interface ThumbnailItem {
  id: string
  vertical: { url: string, file: File, pixelCrop: any }
  horizontal: { url: string, file: File, pixelCrop: any }
}

export default function VideoThumbnailPicker({ open, videoUrl, onClose, onDone }: VideoThumbnailPickerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [thumbnails, setThumbnails] = useState<ThumbnailItem[]>([]);
  const [showCrop, setShowCrop] = useState(false);
  const [cropImage, setCropImage] = useState<string | null>(null);
  const [selectedThumbnail, setSelectedThumbnail] = useState<ThumbnailItem | null>(null);

  // Blob URL for CORS bypass
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  // Check if we need to load video as blob or use directly
  useEffect(() => {
    if (!open || !videoUrl) {
      setLocalVideoUrl(null);
      return;
    }

    // If it's already a blob URL (local file), use it directly
    if (videoUrl.startsWith('blob:')) {
      setLocalVideoUrl(videoUrl);
      setVideoLoading(false);
      return;
    }

    setVideoLoading(true);
    setVideoError(null);

    // Fetch the video as a blob to bypass CORS restrictions
    fetch(videoUrl)
      .then(response => {
        if (!response.ok) throw new Error('Failed to load video');
        return response.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        setLocalVideoUrl(blobUrl);
        setVideoLoading(false);
      })
      .catch(err => {
        console.error('Error loading video as blob:', err);
        // Fallback to original URL if blob fetch fails
        setLocalVideoUrl(videoUrl);
        setVideoLoading(false);
        setVideoError('Video loaded with limited features. Frame capture may not work.');
      });

    // Cleanup blob URL on unmount or url change
    return () => {
      // Only revoke if we created it (it's a blob url but NOT the original videoUrl which might have been a blob url passed in)
      // Actually simpler: if localVideoUrl exists and starts with blob: and it's NOT the same string as videoUrl (if videoUrl was blob)
      if (localVideoUrl && localVideoUrl.startsWith('blob:') && localVideoUrl !== videoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [open, videoUrl]);

  // Reset when component opens/closes
  useEffect(() => {
    if (open) {
      setThumbnails([]);
      setSelectedThumbnail(null);
      setShowCrop(false);
    }
  }, [open]);

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  const captureFrame = () => {
    const v = videoRef.current;
    if (!v) {
      alert("Video element not found");
      return;
    }

    // Check if video is ready
    if (v.readyState < 2) {
      alert("Please wait for the video to load, then try again");
      return;
    }

    // Check if video has valid dimensions
    if (!v.videoWidth || !v.videoHeight) {
      alert("Could not get video dimensions. Please try again.");
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      canvas.width = v.videoWidth;
      canvas.height = v.videoHeight;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");

        // Check if we got a valid image (not just a blank canvas due to CORS)
        if (dataUrl && dataUrl.length > 100) {
          startCropping(dataUrl);
        } else {
          alert("Failed to capture frame. The image may be blank.");
        }
      }
    } catch (error) {
      console.error("Error capturing frame:", error);
      // If CORS error, suggest using custom image upload instead
      alert("Cannot capture from this video due to security restrictions. Please use 'Upload Custom Image' instead.");
    }
  };

  const selectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        startCropping(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const startCropping = (img: string) => {
    setCropImage(img);
    setShowCrop(true);
  };

  // Renamed to handleFinalizeSelection to avoid block-scoped declaration error
  const handleFinalizeSelection = () => {
    if (!selectedThumbnail) {
      alert("Select/crop a thumbnail first!");
      return;
    }

    // Pass everything back to NewsForm so it can generate the 10x10 tiny version
    onDone({
      vertical: selectedThumbnail.vertical,
      horizontal: selectedThumbnail.horizontal
    });

    setThumbnails([]);
    setSelectedThumbnail(null);
    onClose();
  };

  const handleCropDone = (results: any) => {
    // Results contains { vertical, horizontal } with url, file, and pixelCrop
    const newThumbnail = {
      id: generateId(),
      ...results
    };

    setThumbnails([newThumbnail]);
    setSelectedThumbnail(newThumbnail);
    setShowCrop(false);
  };

  const selectThumbnail = (thumbnail: ThumbnailItem) => {
    setSelectedThumbnail(thumbnail);
  };

  if (!open) return null;

  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={S.modal} onClick={e => e.stopPropagation()}>

        <div style={S.header}>
          <h2 style={{ margin: 0 }}>Video Thumbnail Picker</h2>
        </div>

        <div style={S.content}>

          {/* Video Loading State */}
          {videoLoading && (
            <div style={S.loadingContainer}>
              <div style={S.spinner}></div>
              <p>Loading video for frame capture...</p>
            </div>
          )}

          {/* Video Error - only show if not loading */}
          {videoError && !videoLoading && (
            <div style={S.errorBox}>
              ⚠️ {videoError}
            </div>
          )}

          {localVideoUrl && !videoLoading && (
            <video
              ref={videoRef}
              src={localVideoUrl}
              controls
              style={S.video}
            />
          )}

          <div style={S.buttonGroup}>
            {localVideoUrl && !videoLoading && (
              <button type="button" style={S.actionBtn} onClick={captureFrame}>
                Capture From Video
              </button>
            )}

            <label style={S.uploadBtn}>
              <input
                type="file"
                accept="image/*"
                onChange={selectImage}
                style={{ display: 'none' }}
              />
              Upload Custom Image
            </label>
          </div>

          {thumbnails.length > 0 && (
            <div style={S.thumbSection}>
              <h3 style={{ margin: 0, marginBottom: 10 }}>Preview</h3>

              <div style={S.thumbGrid}>
                {thumbnails.map((thumb) => (
                  <div
                    key={thumb.id}
                    style={{
                      ...S.thumbItem,
                      border: selectedThumbnail?.id === thumb.id ? '2px solid #1e88e5' : '2px solid #ddd'
                    }}
                    onClick={() => selectThumbnail(thumb)}
                  >
                    <div style={S.thumbPreview}>
                      <div style={S.thumbV}>
                        <span style={S.label}>Vertical 9:16</span>
                        <img
                          src={thumb.vertical.url}
                          style={S.thumbImage}
                          alt="Vertical thumbnail"
                        />
                      </div>
                      <div style={S.thumbH}>
                        <span style={S.label}>Horizontal 16:9</span>
                        <img
                          src={thumb.horizontal.url}
                          style={S.thumbImage}
                          alt="Horizontal thumbnail"
                        />
                      </div>
                    </div>
                    <div style={{
                      ...S.selectIndicator,
                      background: selectedThumbnail?.id === thumb.id ? '#1e88e5' : '#ddd'
                    }}>
                      {selectedThumbnail?.id === thumb.id ? '✓ Selected' : 'Click to select'}
                    </div>
                  </div>
                ))}
              </div>

              {thumbnails.length > 0 && (
                <div style={S.editSection}>
                  <button
                    type="button"
                    style={S.editBtn}
                    onClick={() => startCropping(thumbnails[0].vertical.url)}
                  >
                    Edit Thumbnail
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div style={S.footer}>
          <button type="button" style={S.cancelBtn} onClick={onClose}>Cancel</button>
          <button
            type="button"
            style={selectedThumbnail ? S.finalBtn : S.finalBtnDisabled}
            disabled={!selectedThumbnail}
            // Use the renamed function
            onClick={handleFinalizeSelection}
          >
            Use Selected Thumbnail
          </button>
        </div>

        <DualCropper
          open={showCrop}
          image={cropImage || ""}
          onClose={() => setShowCrop(false)}
          onDone={handleCropDone}
        />

        {/* CSS animation for spinner */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}

const S = {
  overlay: { position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 6000, padding: "10px" },
  modal: { background: "#fff", width: "95%", maxWidth: "750px", height: "90vh", borderRadius: "12px", display: "flex", flexDirection: "column" as const, overflow: "hidden", boxShadow: "0 0 20px rgba(0,0,0,0.3)" },
  header: { padding: "18px", borderBottom: "1px solid #ddd", background: "#f8f8f8" },
  content: { padding: "15px", overflowY: "auto" as const, flex: 1 },
  buttonGroup: { display: "flex", gap: "10px", margin: "15px 0", flexWrap: "wrap" as const },
  video: { width: "100%", maxHeight: "45vh", borderRadius: 8, background: "#000" },
  actionBtn: { padding: "10px 14px", background: "#1e88e5", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "500" },
  uploadBtn: { padding: "10px 14px", background: "#28a745", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "500", display: "inline-block" },
  thumbSection: { marginTop: 20, paddingTop: 20, borderTop: "1px solid #eee" },
  thumbGrid: { display: "flex", gap: "15px", marginTop: "10px", flexWrap: "wrap" as const, justifyContent: "center" },
  thumbItem: { textAlign: "center" as const, width: "320px", padding: "10px", borderRadius: "8px", cursor: "pointer", transition: "all 0.2s" },
  thumbPreview: { display: "flex", gap: "10px", marginBottom: "10px" },
  thumbV: { flex: 1, textAlign: "center" as const },
  thumbH: { flex: 1, textAlign: "center" as const },
  label: { display: "block", marginBottom: 6, fontSize: "12px", fontWeight: "600", color: "#666" },
  thumbImage: { width: "100%", height: "auto", maxHeight: "120px", borderRadius: "6px", objectFit: "cover" as const },
  selectIndicator: { padding: "6px", borderRadius: "4px", fontSize: "12px", fontWeight: "500", color: "#fff", marginTop: "5px" },
  editSection: { marginTop: "15px", textAlign: "center" as const },
  editBtn: { padding: "8px 16px", background: "#ff9800", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  footer: { display: "flex", justifyContent: "space-between", padding: "12px", borderTop: "1px solid #ddd", background: "#fafafa", position: "sticky" as const, bottom: 0 },
  cancelBtn: { padding: "10px 18px", background: "#999", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  finalBtn: { padding: "10px 18px", background: "#28a745", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "14px" },
  finalBtnDisabled: { padding: "10px 18px", background: "#8acd9a", color: "#fff", border: "none", borderRadius: "6px", cursor: "not-allowed", opacity: 0.6, fontSize: "14px" },
  // Loading and Error styles
  loadingContainer: { display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", padding: "40px", background: "#f8f8f8", borderRadius: "8px", marginBottom: "15px" },
  spinner: { width: "40px", height: "40px", border: "4px solid #ddd", borderTopColor: "#1e88e5", borderRadius: "50%", animation: "spin 1s linear infinite", marginBottom: "10px" },
  errorBox: { background: "#fff3cd", border: "1px solid #ffc107", color: "#856404", padding: "10px 15px", borderRadius: "6px", marginBottom: "10px", fontSize: "14px" }
};