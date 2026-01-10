// "use client"

// import React, { useState } from "react";
// import Cropper from "react-easy-crop";
// import { getCroppedImage } from "./cropUtils";

// interface DualCropperProps {
//   open: boolean
//   image: string
//   onClose: () => void
//   onDone: (results: { 
//     vertical: { url: string, file: File, pixelCrop: CropArea }, 
//     horizontal: { url: string, file: File, pixelCrop: CropArea } 
//   }) => void
// }

// interface CropArea {
//   x: number
//   y: number
//   width: number
//   height: number
// }

// interface CroppedResult {
//   blob: Blob
//   url: string
//   file: File
// }

// export default function DualCropper({ open, image, onClose, onDone }: DualCropperProps) {
//   if (!open || !image) return null;

//   const [cropV, setCropV] = useState({ x: 0, y: 0 });
//   const [zoomV, setZoomV] = useState(1);
//   const [pixV, setPixV] = useState<CropArea | null>(null);

//   const [cropS, setCropS] = useState({ x: 0, y: 0 });
//   const [zoomS, setZoomS] = useState(1);
//   const [pixS, setPixS] = useState<CropArea | null>(null);

//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleSave = async () => {
//     if (!pixV || !pixS) {
//       alert("Please adjust both crop areas before saving");
//       return;
//     }

//     setIsProcessing(true);
//     setError(null);

//     try {
//       console.log("Starting crop process...");

//       // 1. Get cropped results
//       const verticalResult = await getCroppedImage(image, pixV, { 
//         maxWidth: 1080, 
//         maxHeight: 1920, 
//         quality: 0.8 
//       }) as CroppedResult;

//       console.log("Vertical crop completed:", verticalResult);

//       const horizontalResult = await getCroppedImage(image, pixS, { 
//         maxWidth: 1920, 
//         maxHeight: 1080, 
//         quality: 0.8 
//       }) as CroppedResult;

//       console.log("Horizontal crop completed:", horizontalResult);

//       // 2. Pass back URLs, Files, AND the PixelCrop data for compression logic
//       onDone({ 
//         vertical: { 
//           url: verticalResult.url, 
//           file: verticalResult.file,
//           pixelCrop: pixV // Essential for generating 10x10 compressed version
//         },
//         horizontal: { 
//           url: horizontalResult.url, 
//           file: horizontalResult.file,
//           pixelCrop: pixS
//         }
//       });
//       onClose();
//     } catch (error) {
//       console.error("Error cropping images:", error);

//       // Log the specific error
//       if (error instanceof Error) {
//         console.error("Error message:", error.message);
//         console.error("Error stack:", error.stack);
//         setError(`Crop failed: ${error.message}`);
//       } else {
//         setError("Failed to crop images. Please try again.");
//       }

//       alert("Failed to crop images. Please check the console for details and try again.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   return (
//     <div style={st.overlay as React.CSSProperties} onClick={onClose}>
//       <div style={st.modal as React.CSSProperties} onClick={e => e.stopPropagation()}>
//         <div style={st.header as React.CSSProperties}>
//           <h2 style={st.title as React.CSSProperties}>Crop Thumbnails</h2>
//           <p style={st.subtitle as React.CSSProperties}>
//             Adjust both crop areas for vertical (9:16) and horizontal (16:9) thumbnails
//           </p>
//         </div>

//         {error && (
//           <div style={st.error as React.CSSProperties}>
//             ⚠️ {error}
//           </div>
//         )}

//         <div style={st.boxWrap as React.CSSProperties}>
//           <div style={st.cropBox as React.CSSProperties}>
//             <Cropper 
//               image={image} 
//               crop={cropV} 
//               zoom={zoomV} 
//               aspect={9 / 16} 
//               onCropChange={setCropV} 
//               onZoomChange={setZoomV} 
//               onCropComplete={(_: any, p: CropArea) => setPixV(p)} 
//               restrictPosition={false}
//               style={{
//                 containerStyle: { 
//                   width: '100%', 
//                   height: '100%', 
//                   backgroundColor: '#000', 
//                   borderRadius: '8px' 
//                 } as React.CSSProperties,
//                 cropAreaStyle: { 
//                   border: '2px solid #3b82f6', 
//                   boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)' 
//                 } as React.CSSProperties
//               }}
//             />
//             <span style={st.label as React.CSSProperties}>
//               9:16 Vertical
//               {pixV && <span style={st.dimensions as React.CSSProperties}>
//                 {Math.round(pixV.width)}×{Math.round(pixV.height)}
//               </span>}
//             </span>
//           </div>

//           <div style={st.cropBox as React.CSSProperties}>
//             <Cropper 
//               image={image} 
//               crop={cropS} 
//               zoom={zoomS} 
//               aspect={16 / 9}
//               onCropChange={setCropS} 
//               onZoomChange={setZoomS} 
//               onCropComplete={(_: any, p: CropArea) => setPixS(p)}
//               style={{
//                 containerStyle: { 
//                   width: '100%', 
//                   height: '100%', 
//                   backgroundColor: '#000', 
//                   borderRadius: '8px' 
//                 } as React.CSSProperties,
//                 cropAreaStyle: { 
//                   border: '2px solid #10b981', 
//                   boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)' 
//                 } as React.CSSProperties
//               }}
//             />
//             <span style={{
//               ...st.label as React.CSSProperties, 
//               background: 'rgba(16, 185, 129, 0.7)'
//             }}>
//               16:9 Horizontal
//               {pixS && <span style={st.dimensions as React.CSSProperties}>
//                 {Math.round(pixS.width)}×{Math.round(pixS.height)}
//               </span>}
//             </span>
//           </div>
//         </div>

//         <div style={st.controls as React.CSSProperties}>
//           <div style={st.controlGroup as React.CSSProperties}>
//             <div style={st.controlLabel as React.CSSProperties}>
//               <span style={{color: '#3b82f6'}}>●</span> Vertical Zoom: {zoomV.toFixed(1)}
//             </div>
//             <input 
//               type="range" 
//               min="1" 
//               max="3" 
//               step="0.1" 
//               value={zoomV} 
//               onChange={(e) => setZoomV(parseFloat(e.target.value))} 
//               style={st.slider as React.CSSProperties}
//             />
//           </div>
//           <div style={st.controlGroup as React.CSSProperties}>
//             <div style={st.controlLabel as React.CSSProperties}>
//               <span style={{color: '#10b981'}}>●</span> Horizontal Zoom: {zoomS.toFixed(1)}
//             </div>
//             <input 
//               type="range" 
//               min="1" 
//               max="3" 
//               step="0.1" 
//               value={zoomS} 
//               onChange={(e) => setZoomS(parseFloat(e.target.value))} 
//               style={st.slider as React.CSSProperties}
//             />
//           </div>
//         </div>

//         <div style={st.btnRow as React.CSSProperties}>
//           <button type="button" 
//             style={{
//               ...st.save as React.CSSProperties,
//               opacity: isProcessing || !pixV || !pixS ? 0.6 : 1,
//               cursor: isProcessing || !pixV || !pixS ? 'not-allowed' : 'pointer'
//             }} 
//             onClick={handleSave} 
//             disabled={isProcessing || !pixV || !pixS}
//           >
//             {isProcessing ? (
//               <>
//                 <div style={st.spinner as React.CSSProperties}></div>
//                 Processing...
//               </>
//             ) : 'Save & Upload Both'}
//           </button>
//           <button type="button" 
//             style={{
//               ...st.cancel as React.CSSProperties,
//               opacity: isProcessing ? 0.6 : 1,
//               cursor: isProcessing ? 'not-allowed' : 'pointer'
//             }} 
//             onClick={onClose} 
//             disabled={isProcessing}
//           >
//             Cancel
//           </button>
//         </div>

//         <style>{`
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }
//         `}</style>
//       </div>
//     </div>
//   );
// }

// const st = {
//   overlay: { 
//     position: "fixed" as const, 
//     inset: 0, 
//     background: "rgba(0,0,0,0.85)", 
//     display: "flex", 
//     alignItems: "center", 
//     justifyContent: "center", 
//     zIndex: 9999, 
//     padding: "20px", 
//     backdropFilter: "blur(4px)" 
//   },
//   modal: { 
//     background: "#fff", 
//     padding: "32px", 
//     borderRadius: "16px", 
//     width: "95%", 
//     maxWidth: "1100px",
//     maxHeight: "90vh",
//     overflowY: "auto" as const,
//     boxShadow: "0 20px 60px rgba(0,0,0,0.4)" 
//   },
//   header: { 
//     marginBottom: "24px", 
//     textAlign: "center" as const 
//   },
//   title: { 
//     margin: 0, 
//     fontSize: "1.75rem", 
//     fontWeight: 700,
//     color: "#1f2937", 
//     marginBottom: "8px" 
//   },
//   subtitle: { 
//     color: "#6b7280", 
//     fontSize: "0.95rem", 
//     margin: 0, 
//     lineHeight: 1.5 
//   },
//   error: {
//     backgroundColor: "#fef2f2",
//     border: "1px solid #fecaca",
//     color: "#dc2626",
//     padding: "12px 16px",
//     borderRadius: "8px",
//     marginBottom: "16px",
//     fontSize: "0.9rem",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px"
//   },
//   boxWrap: { 
//     display: "flex", 
//     gap: "32px", 
//     height: "420px",
//     marginBottom: "24px" 
//   },
//   cropBox: { 
//     flex: 1, 
//     position: "relative" as const, 
//     borderRadius: "12px", 
//     overflow: "hidden" as const, 
//     background: "#000",
//     border: "3px solid #f3f4f6" 
//   },
//   label: { 
//     position: "absolute" as const, 
//     bottom: "16px", 
//     left: "50%", 
//     transform: "translateX(-50%)", 
//     color: "#fff", 
//     background: "rgba(59, 130, 246, 0.7)", 
//     padding: "8px 16px", 
//     borderRadius: "8px", 
//     fontSize: "14px",
//     fontWeight: 600,
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     whiteSpace: "nowrap" as const
//   },
//   dimensions: { 
//     fontSize: "12px", 
//     opacity: 0.9 
//   },
//   controls: { 
//     display: "flex", 
//     gap: "32px", 
//     marginBottom: "24px" 
//   },
//   controlGroup: { 
//     flex: 1 
//   },
//   controlLabel: { 
//     marginBottom: "12px", 
//     fontSize: "0.95rem", 
//     fontWeight: 600, 
//     color: "#374151",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px"
//   },
//   slider: { 
//     width: "100%", 
//     cursor: "pointer",
//     height: "6px",
//     borderRadius: "3px",
//     backgroundColor: "#e5e7eb",
//     appearance: "none" as const,
//     outline: "none"
//   },
//   btnRow: { 
//     display: "flex", 
//     justifyContent: "center", 
//     gap: "16px" 
//   },
//   save: { 
//     background: "#3b82f6", 
//     color: "#fff", 
//     padding: "14px 32px", 
//     borderRadius: "10px", 
//     border: "none", 
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: 600,
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: "8px",
//     minWidth: "200px"
//   },
//   cancel: { 
//     background: "#6b7280", 
//     color: "#fff", 
//     padding: "14px 32px", 
//     borderRadius: "10px", 
//     border: "none", 
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: 600,
//     minWidth: "120px"
//   },
//   spinner: {
//     width: "16px",
//     height: "16px",
//     border: "2px solid rgba(255, 255, 255, 0.3)",
//     borderTopColor: "#fff",
//     borderRadius: "50%",
//     animation: "spin 1s linear infinite"
//   }
// };

"use client"

import React, { useState } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImage } from "./cropUtils";

interface DualCropperProps {
  open: boolean
  image: string
  onClose: () => void
  onDone: (results: {
    vertical: { url: string, file: File, pixelCrop: CropArea },
    horizontal: { url: string, file: File, pixelCrop: CropArea }
  }) => void
}

interface CropArea {
  x: number
  y: number
  width: number
  height: number
}

interface CroppedResult {
  blob: Blob
  url: string
  file: File
}

export default function DualCropper({ open, image, onClose, onDone }: DualCropperProps) {
  if (!open || !image) return null;

  const [cropV, setCropV] = useState({ x: 0, y: 0 });
  const [zoomV, setZoomV] = useState(1);
  const [pixV, setPixV] = useState<CropArea | null>(null);

  const [cropS, setCropS] = useState({ x: 0, y: 0 });
  const [zoomS, setZoomS] = useState(1);
  const [pixS, setPixS] = useState<CropArea | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!pixV || !pixS) {
      alert("Please adjust both crop areas before saving");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      console.log("Starting crop process...");

      // 1. Get cropped results
      const verticalResult = await getCroppedImage(image, pixV, {
        maxWidth: 1080,
        maxHeight: 1920,
        quality: 0.8
      }) as CroppedResult;

      console.log("Vertical crop completed:", verticalResult);

      const horizontalResult = await getCroppedImage(image, pixS, {
        maxWidth: 1920,
        maxHeight: 1080,
        quality: 0.8
      }) as CroppedResult;

      console.log("Horizontal crop completed:", horizontalResult);

      // 2. Pass back URLs, Files, AND the PixelCrop data for compression logic
      onDone({
        vertical: {
          url: verticalResult.url,
          file: verticalResult.file,
          pixelCrop: pixV // Essential for generating 10x10 compressed version
        },
        horizontal: {
          url: horizontalResult.url,
          file: horizontalResult.file,
          pixelCrop: pixS
        }
      });
      onClose();
    } catch (error) {
      console.error("Error cropping images:", error);

      // Log the specific error
      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
        setError(`Crop failed: ${error.message}`);
      } else {
        setError("Failed to crop images. Please try again.");
      }

      alert("Failed to crop images. Please check the console for details and try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div style={st.overlay as React.CSSProperties} onClick={onClose}>
      <div style={st.modal as React.CSSProperties} onClick={e => e.stopPropagation()}>
        <div style={st.header as React.CSSProperties}>
          <h2 style={st.title as React.CSSProperties}>Crop Thumbnails</h2>
          <p style={st.subtitle as React.CSSProperties}>
            Adjust both crop areas for vertical (9:16) and horizontal (5:4) thumbnails
          </p>
        </div>

        {error && (
          <div style={st.error as React.CSSProperties}>
            ⚠️ {error}
          </div>
        )}

        <div style={st.boxWrap as React.CSSProperties}>
          <div style={st.cropBox as React.CSSProperties}>
            <Cropper
              image={image}
              crop={cropV}
              zoom={zoomV}
              aspect={9 / 16}
              onCropChange={setCropV}
              onZoomChange={setZoomV}
              onCropComplete={(_: any, p: CropArea) => setPixV(p)}
              restrictPosition={false}
              style={{
                containerStyle: {
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#000',
                  borderRadius: '8px'
                } as React.CSSProperties,
                cropAreaStyle: {
                  border: '2px solid #3b82f6',
                  boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)'
                } as React.CSSProperties
              }}
            />
            <span style={st.label as React.CSSProperties}>
              9:16 Vertical
              {pixV && <span style={st.dimensions as React.CSSProperties}>
                {Math.round(pixV.width)}×{Math.round(pixV.height)}
              </span>}
            </span>
          </div>

          <div style={st.cropBox as React.CSSProperties}>
            <Cropper
              image={image}
              crop={cropS}
              zoom={zoomS}
              aspect={5 / 4}
              onCropChange={setCropS}
              onZoomChange={setZoomS}
              onCropComplete={(_: any, p: CropArea) => setPixS(p)}
              style={{
                containerStyle: {
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#000',
                  borderRadius: '8px'
                } as React.CSSProperties,
                cropAreaStyle: {
                  border: '2px solid #10b981',
                  boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)'
                } as React.CSSProperties
              }}
            />
            <span style={{
              ...st.label as React.CSSProperties,
              background: 'rgba(16, 185, 129, 0.7)'
            }}>
              5:4 Horizontal
              {pixS && <span style={st.dimensions as React.CSSProperties}>
                {Math.round(pixS.width)}×{Math.round(pixS.height)}
              </span>}
            </span>
          </div>
        </div>

        <div style={st.controls as React.CSSProperties}>
          <div style={st.controlGroup as React.CSSProperties}>
            <div style={st.controlLabel as React.CSSProperties}>
              <span style={{ color: '#3b82f6' }}>●</span> Vertical Zoom: {zoomV.toFixed(1)}
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoomV}
              onChange={(e) => setZoomV(parseFloat(e.target.value))}
              style={st.slider as React.CSSProperties}
            />
          </div>
          <div style={st.controlGroup as React.CSSProperties}>
            <div style={st.controlLabel as React.CSSProperties}>
              <span style={{ color: '#10b981' }}>●</span> Horizontal Zoom: {zoomS.toFixed(1)}
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoomS}
              onChange={(e) => setZoomS(parseFloat(e.target.value))}
              style={st.slider as React.CSSProperties}
            />
          </div>
        </div>

        <div style={st.btnRow as React.CSSProperties}>
          <button type="button"
            style={{
              ...st.save as React.CSSProperties,
              opacity: isProcessing || !pixV || !pixS ? 0.6 : 1,
              cursor: isProcessing || !pixV || !pixS ? 'not-allowed' : 'pointer'
            }}
            onClick={handleSave}
            disabled={isProcessing || !pixV || !pixS}
          >
            {isProcessing ? (
              <>
                <div style={st.spinner as React.CSSProperties}></div>
                Processing...
              </>
            ) : 'Save & Upload Both'}
          </button>
          <button type="button"
            style={{
              ...st.cancel as React.CSSProperties,
              opacity: isProcessing ? 0.6 : 1,
              cursor: isProcessing ? 'not-allowed' : 'pointer'
            }}
            onClick={onClose}
            disabled={isProcessing}
          >
            Cancel
          </button>
        </div>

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

const st = {
  overlay: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0,0,0,0.85)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    padding: "20px",
    backdropFilter: "blur(4px)"
  },
  modal: {
    background: "#fff",
    padding: "32px",
    borderRadius: "16px",
    width: "95%",
    maxWidth: "1100px",
    maxHeight: "90vh",
    overflowY: "auto" as const,
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)"
  },
  header: {
    marginBottom: "24px",
    textAlign: "center" as const
  },
  title: {
    margin: 0,
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#1f2937",
    marginBottom: "8px"
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "0.95rem",
    margin: 0,
    lineHeight: 1.5
  },
  error: {
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#dc2626",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "16px",
    fontSize: "0.9rem",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  boxWrap: {
    display: "flex",
    gap: "32px",
    height: "420px",
    marginBottom: "24px"
  },
  cropBox: {
    flex: 1,
    position: "relative" as const,
    borderRadius: "12px",
    overflow: "hidden" as const,
    background: "#000",
    border: "3px solid #f3f4f6"
  },
  label: {
    position: "absolute" as const,
    bottom: "16px",
    left: "50%",
    transform: "translateX(-50%)",
    color: "#fff",
    background: "rgba(59, 130, 246, 0.7)",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    whiteSpace: "nowrap" as const
  },
  dimensions: {
    fontSize: "12px",
    opacity: 0.9
  },
  controls: {
    display: "flex",
    gap: "32px",
    marginBottom: "24px"
  },
  controlGroup: {
    flex: 1
  },
  controlLabel: {
    marginBottom: "12px",
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#374151",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  slider: {
    width: "100%",
    cursor: "pointer",
    height: "6px",
    borderRadius: "3px",
    backgroundColor: "#e5e7eb",
    appearance: "none" as const,
    outline: "none"
  },
  btnRow: {
    display: "flex",
    justifyContent: "center",
    gap: "16px"
  },
  save: {
    background: "#3b82f6",
    color: "#fff",
    padding: "14px 32px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minWidth: "200px"
  },
  cancel: {
    background: "#6b7280",
    color: "#fff",
    padding: "14px 32px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    minWidth: "120px"
  },
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderTopColor: "#fff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  }
};