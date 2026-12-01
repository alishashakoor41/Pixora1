import React from 'react';
import { WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface LovesViewProps {
  wallpapers: WallpaperItem[];
  favorites: string[];
  appliedWallpaper: WallpaperItem;
  onToggleFavorite: (id: string) => void;
  onPreviewWallpaper: (wallpaper: WallpaperItem) => void;
  onApplyWallpaper: (wallpaper: WallpaperItem) => void;
  onDownloadWallpaper: (wallpaper: WallpaperItem) => void;
  onGoExplore: () => void;
}

export const LovesView: React.FC<LovesViewProps> = ({
  wallpapers,
  favorites,
  appliedWallpaper,
  onToggleFavorite,
  onPreviewWallpaper,
  onApplyWallpaper,
  onDownloadWallpaper,
  onGoExplore,
}) => {
  const lovedWallpapers = wallpapers.filter((w) => favorites.includes(w.id));

  return (
    <div className="flex flex-col w-full gap-5 pb-6">
      <section className="flex flex-col gap-1 pt-1">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-quicksand text-[22px] sm:text-[26px] font-semibold text-on-surface">
            Your Loved Vibes 💖
          </h1>
          <span className="font-quicksand text-[11px] font-bold px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed tabular-nums">
            {lovedWallpapers.length} Saved
          </span>
        </div>
        <p className="font-nunito text-[14px] text-on-surface-variant">
          Your saved pastel favorites and current screen wallpaper
        </p>
      </section>

      {/* Currently Applied Banner */}
      <section className="bg-surface-container-low rounded-3xl p-4 flex items-center gap-4 shadow-sm">
        <div className="w-16 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm">
          <WallpaperImage
            src={appliedWallpaper.image}
            alt={appliedWallpaper.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="font-quicksand text-[10px] font-bold text-tertiary bg-tertiary-fixed/70 px-2.5 py-0.5 rounded-full">
            Active Now
          </span>
          <h2 className="font-quicksand text-[16px] font-bold text-on-surface truncate mt-1.5">
            {appliedWallpaper.title}
          </h2>
          <p className="font-nunito text-[12px] text-on-surface-variant truncate">
            {appliedWallpaper.creator} · {appliedWallpaper.resolution}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onPreviewWallpaper(appliedWallpaper)}
          className="px-4 py-2 rounded-full bg-primary text-on-primary font-quicksand text-[12px] font-bold shadow-sm active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          Preview
        </button>
      </section>

      {/* Loved Wallpapers Grid */}
      {lovedWallpapers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 rounded-3xl bg-surface-container-low text-center gap-2.5">
          <span className="material-symbols-outlined text-primary-container text-[44px]">
            favorite_border
          </span>
          <h2 className="font-quicksand text-[18px] font-semibold text-on-surface">
            No saved loves yet
          </h2>
          <p className="font-nunito text-[13px] text-on-surface-variant max-w-xs">
            Tap the heart on any wallpaper you adore to collect your cozy favorites here!
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="mt-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-quicksand text-[13px] font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            Discover Wallpapers
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {lovedWallpapers.map((item) => (
            <article
              key={item.id}
              onClick={() => onPreviewWallpaper(item)}
              className="flex flex-col rounded-3xl bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(220,195,205,0.28)] overflow-hidden group cursor-pointer"
            >
              <div className="relative w-full aspect-[9/13] overflow-hidden">
                <WallpaperImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  type="button"
                  aria-label={`Remove ${item.title} from Loves`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(item.id);
                  }}
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center text-primary shadow-sm active:scale-75 transition-transform cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Download ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDownloadWallpaper(item);
                  }}
                  className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center text-on-surface shadow-sm active:scale-90 transition-transform cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    download
                  </span>
                </button>
              </div>
              <div className="p-3 flex flex-col gap-2">
                <h3 className="font-quicksand text-[14px] font-bold text-on-surface truncate">
                  {item.shortTitle}
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-nunito text-[12px] text-on-surface-variant truncate">
                    {item.creator}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onApplyWallpaper(item);
                    }}
                    className="px-3.5 py-1 rounded-full bg-primary text-on-primary font-quicksand text-[11px] font-bold shadow-xs active:scale-95 transition-transform cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
