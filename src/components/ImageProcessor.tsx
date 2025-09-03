import React, { useState, useRef } from 'react';
import { applyDuotoneEffect, downloadImage } from '../utils/imageProcessing';
import type { ImageFile, ProcessedImage } from '../types';

interface ImageProcessorProps {
  imageFile: ImageFile;
  onReset: () => void;
}

export const ImageProcessor: React.FC<ImageProcessorProps> = ({ imageFile, onReset }) => {
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleApplyDuotone = async () => {
    if (!imageRef.current) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Wait for image to load if it hasn't already
      if (!imageRef.current.complete) {
        await new Promise((resolve, reject) => {
          if (!imageRef.current) return reject(new Error('Image ref not available'));
          
          imageRef.current.onload = resolve;
          imageRef.current.onerror = reject;
        });
      }

      const result = applyDuotoneEffect(imageRef.current);
      setProcessedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (processedImage) {
      const filename = `duotone-${imageFile.file.name.replace(/\.[^/.]+$/, '')}.jpg`;
      downloadImage(processedImage.canvas, filename);
    }
  };

  const handleNewImage = () => {
    if (processedImage) {
      URL.revokeObjectURL(processedImage.dataUrl);
    }
    URL.revokeObjectURL(imageFile.url);
    setProcessedImage(null);
    setError(null);
    onReset();
  };

  return (
    <div className="image-processor">
      <div className="image-container">
        <div className="original-image">
          <h3>Original Image</h3>
          <img
            ref={imageRef}
            src={imageFile.url}
            alt="Original"
            crossOrigin="anonymous"
          />
        </div>

        {processedImage && (
          <div className="processed-image">
            <h3>Duotone Effect</h3>
            <img
              src={processedImage.dataUrl}
              alt="Processed with duotone effect"
            />
          </div>
        )}
      </div>

      <div className="controls">
        {!processedImage ? (
          <button
            onClick={handleApplyDuotone}
            disabled={isProcessing}
            className="apply-button"
          >
            {isProcessing ? 'Processing...' : 'Apply Duotone Effect'}
          </button>
        ) : (
          <div className="action-buttons">
            <button onClick={handleDownload} className="download-button">
              Download JPG
            </button>
            <button onClick={handleNewImage} className="new-image-button">
              Upload New Image
            </button>
          </div>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};
