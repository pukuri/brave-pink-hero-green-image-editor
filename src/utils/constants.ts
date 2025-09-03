import type { DuotoneColors } from '../types';

export const DUOTONE_COLORS: DuotoneColors = {
  highlight: '#F784C5', // Pink
  shadow: '#1B602F'     // Dark Green
} as const;

export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg', 
  'image/png',
  'image/webp'
] as const;

export const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB
