export function compressImage(
  dataUrl: string,
  maxWidth = 800,
  maxHeight = 800,
  quality = 0.65
): Promise<string> {
  return new Promise((resolve) => {
    if (!dataUrl || !dataUrl.startsWith('data:image')) {
      resolve(dataUrl);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxWidth || height > maxHeight) {
        if (width / height > maxWidth / maxHeight) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      let compressedDataUrl = canvas.toDataURL('image/jpeg', quality);

      // Ensure base64 string is strictly under 1MB limit (approx 1,200,000 characters)
      if (compressedDataUrl.length > 1000000) {
        compressedDataUrl = canvas.toDataURL('image/jpeg', 0.45);
      }
      if (compressedDataUrl.length > 1000000) {
        const smallCanvas = document.createElement('canvas');
        smallCanvas.width = Math.round(width * 0.7);
        smallCanvas.height = Math.round(height * 0.7);
        const sCtx = smallCanvas.getContext('2d');
        if (sCtx) {
          sCtx.fillStyle = '#FFFFFF';
          sCtx.fillRect(0, 0, smallCanvas.width, smallCanvas.height);
          sCtx.drawImage(img, 0, 0, smallCanvas.width, smallCanvas.height);
          compressedDataUrl = smallCanvas.toDataURL('image/jpeg', 0.45);
        }
      }

      resolve(compressedDataUrl);
    };
    img.onerror = () => {
      resolve(dataUrl);
    };
    img.src = dataUrl;
  });
}


