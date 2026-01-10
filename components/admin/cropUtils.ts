// cropUtils.ts

export async function getCroppedImage(imageSrc: string, cropPixels: any, options: any = {}) {
  const { maxWidth = null, maxHeight = null, quality = 0.95, output = "image/jpeg" } = options;
  
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
  });
  

  const canvas = document.createElement("canvas");
  canvas.width = cropPixels.width;
  canvas.height = cropPixels.height;
  const ctx = canvas.getContext("2d")!;

  ctx.drawImage(
    image,
    cropPixels.x, cropPixels.y, cropPixels.width, cropPixels.height,
    0, 0, cropPixels.width, cropPixels.height
  );

  let finalCanvas = canvas;
  if (maxWidth || maxHeight) {
    const scale = Math.min(maxWidth ? maxWidth / canvas.width : 1, maxHeight ? maxHeight / canvas.height : 1);
    const w = Math.round(canvas.width * scale);
    const h = Math.round(canvas.height * scale);
    const resized = document.createElement("canvas");
    resized.width = w; resized.height = h;
    resized.getContext("2d")!.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
    finalCanvas = resized;
  }

  return new Promise((resolve) => {
    finalCanvas.toBlob((blob) => {
      if (!blob) return;
      resolve({
        blob,
        url: URL.createObjectURL(blob),
        file: new File([blob], `image_${Date.now()}.jpg`, { type: output })
      });
    }, output, quality);
  });
}