import { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ImageProcessor } from './components/ImageProcessor';
import type { ImageFile } from './types';
import './App.css';

function App() {
  const [uploadedImage, setUploadedImage] = useState<ImageFile | null>(null);

  const handleImageUpload = (imageFile: ImageFile) => {
    setUploadedImage(imageFile);
  };

  const handleReset = () => {
    setUploadedImage(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Brave Pink Hero Green Image Editor</h1>
        <p>Transform your images with a brave pink and hero green duotone effect</p>
      </header>

      <main className="app-main">
        {!uploadedImage ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <ImageProcessor 
            imageFile={uploadedImage} 
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Upload an image, apply the duotone effect, and download the result as JPG</p>
      </footer>
    </div>
  );
}

export default App;
