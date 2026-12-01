export type NavTab = 'explore' | 'moods' | 'auto-changer' | 'favorites';

export type ExploreSubView = 'explore' | 'gallery';

export type PaletteId = 'all' | 'blush' | 'lavender' | 'peach' | 'matcha' | 'sky';

export type MoodChipId =
  | 'daily'
  | 'kawaii'
  | 'dreamy-sky'
  | 'cozy'
  | '3d-clay'
  | 'pastel-pink';

export type GalleryCategoryId =
  | 'all'
  | 'pastel-pink'
  | 'lavender'
  | 'kawaii'
  | 'cozy'
  | '3d-clay'
  | 'dreamy-sky';

export type SortOption = 'trending' | 'downloads' | 'rating';

export interface WallpaperItem {
  id: string;
  title: string;
  shortTitle: string;
  creator: string;
  image: string;
  categoryLabel: string;
  categoryEmoji: string;
  badgeVariant: 'primary' | 'secondary' | 'tertiary';
  moods: MoodChipId[];
  galleryCategories: GalleryCategoryId[];
  palette: Exclude<PaletteId, 'all'>;
  paletteColors: string[];
  rating: number;
  ratingCount: string;
  downloads: string;
  downloadsNum: number;
  likes: string;
  resolution: string;
  isLive: boolean;
  isTrending: boolean;
  isFreshDrop: boolean;
  isHeroPick?: boolean;
  description: string;
  tags: string[];
}

export interface PaletteMood {
  id: Exclude<PaletteId, 'all'>;
  name: string;
  subtitle: string;
  swatchHex: string;
  textClass: string;
  bgTintClass: string;
}
