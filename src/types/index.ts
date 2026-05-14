export enum ArchType {
  LOW = '평발 (Low)',
  MEDIUM = '정상 (Neutral)',
  HIGH = '요족 (High)'
}

export enum LandingStyle {
  HEEL = '뒤꿈치 착지 (Heel Strike)',
  MIDFOOT = '중간 발바닥 착지 (Midfoot)',
  FOREFOOT = '앞꿈치 착지 (Forefoot)'
}

export enum SurfaceType {
  ROAD = '아스팔트/로드 (Road)',
  TRAIL = '비포장도로/트레일 (Trail)',
  TRACK = '트랙 (Track)'
}

export interface FootData {
  lengthCm: number;
  widthCm: number;
  archType: ArchType;
}

export interface RunningStyle {
  weeklyDistanceKm: number;
  paceMinKm: number;
  landingStyle: LandingStyle;
  surface: SurfaceType;
}

export interface ShoeRecommendation {
  brand: string;
  model: string;
  imageUrl?: string;
  matchScore: number;
  reason: string;
  pros: string[];
  tips: string[];
  officialLink: string;
}
