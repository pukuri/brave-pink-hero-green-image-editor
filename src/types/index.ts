export interface DuotoneColors {
  highlight: string;
  shadow: string;
}

export interface ImageFile {
  file: File;
  url: string;
}

export interface ProcessedImage {
  canvas: HTMLCanvasElement;
  dataUrl: string;
}
