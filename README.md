# Duotone Image Editor

A React TypeScript application that transforms images with a pink and green duotone effect. Upload images, apply the duotone filter, and download the processed results as JPG files.

## Features

- **Drag & Drop Upload**: Support for JPG, PNG, and WebP formats (up to 25MB)
- **Duotone Effect**: Hardcoded pink (#F784C5) and green (#1B602F) color scheme
- **Client-side Processing**: All image processing happens in the browser using Canvas API
- **JPG Download**: Download processed images as high-quality JPG files
- **Responsive Design**: Works on desktop and mobile devices

## Development

### Prerequisites
- Node.js 18 or higher
- npm

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The application will be available at `http://localhost:5173`

## Docker Deployment

### Quick Start with Docker Compose
```bash
# Build and run the application
docker-compose up -d

# Stop the application
docker-compose down
```

The application will be available at `http://localhost:3000`

### Manual Docker Commands

#### Build the Docker image
```bash
docker build -t duotone-image-editor .
```

#### Run the container
```bash
# Run on port 3000
docker run -d -p 3000:3000 --name duotone-app duotone-image-editor

# Run on a different port (e.g., 8080)
docker run -d -p 8080:3000 --name duotone-app duotone-image-editor
```

#### Stop and remove the container
```bash
docker stop duotone-app
docker rm duotone-app
```

### Docker Image Details

- **Base Image**: `node:18-alpine`
- **Exposed Port**: 3000
- **Static File Server**: Uses `serve` package to serve built files
- **Build Process**: Multi-step build that compiles TypeScript and bundles assets

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Image Processing**: HTML5 Canvas API
- **Styling**: CSS3 with responsive design
- **File Handling**: File API for drag-and-drop functionality

## Usage

1. **Upload Image**: Drag and drop an image file or click to browse
2. **Apply Effect**: Click "Apply Duotone Effect" to process the image
3. **Download**: Click "Download JPG" to save the processed image
4. **New Image**: Click "Upload New Image" to start over

## Browser Support

- Chrome/Chromium 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## File Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── ImageUploader.tsx
│   │   └── ImageProcessor.tsx
│   ├── utils/              # Utility functions
│   │   ├── constants.ts    # Hardcoded colors and settings
│   │   └── imageProcessing.ts # Canvas-based duotone algorithm
│   ├── types/              # TypeScript type definitions
│   └── App.tsx             # Main application component
├── Dockerfile              # Docker build configuration
├── docker-compose.yml      # Docker Compose setup
└── .dockerignore           # Docker ignore patterns
```

## License

This project is open source and available under the MIT License.
