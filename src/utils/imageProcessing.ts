import { DUOTONE_COLORS } from './constants';
import type { ProcessedImage } from '../types';

export const applyDuotoneEffect = (imageElement: HTMLImageElement): ProcessedImage => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  // Set canvas dimensions to match image
  canvas.width = imageElement.naturalWidth;
  canvas.height = imageElement.naturalHeight;

  // Draw the original image onto canvas
  ctx.drawImage(imageElement, 0, 0);

  // Get image data
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Convert hex colors to RGB
  const highlightRGB = hexToRgb(DUOTONE_COLORS.highlight);
  const shadowRGB = hexToRgb(DUOTONE_COLORS.shadow);

  // Apply duotone effect
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Calculate luminance (grayscale value)
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    
    // Normalize luminance to 0-1 range
    const normalizedLuminance = luminance / 255;

    // Interpolate between shadow and highlight colors based on luminance
    data[i] = Math.round(shadowRGB.r + (highlightRGB.r - shadowRGB.r) * normalizedLuminance);     // Red
    data[i + 1] = Math.round(shadowRGB.g + (highlightRGB.g - shadowRGB.g) * normalizedLuminance); // Green
    data[i + 2] = Math.round(shadowRGB.b + (highlightRGB.b - shadowRGB.b) * normalizedLuminance); // Blue
    // Alpha channel (i + 3) remains unchanged
  }

  // Put the modified image data back to canvas
  ctx.putImageData(imageData, 0, 0);

  return {
    canvas,
    dataUrl: canvas.toDataURL('image/jpeg', 0.9)
  };
};

const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  };
};

export const downloadImage = (canvas: HTMLCanvasElement, filename: string = 'duotone-image.jpg') => {
  canvas.toBlob((blob) => {
    if (!blob) return;
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/jpeg', 0.9);
};
