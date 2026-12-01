import React from 'react';
import { GALLERY_CATEGORIES } from '../data/wallpapers';
import { GalleryCategoryId, WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface GalleryViewProps {
  wallpapers: WallpaperItem[];
  allWallpapers: WallpaperItem[];
  favorites: string[];
  searchQuery: string;
  activeCategory: GalleryCategoryId;
  liveOnly: boolean;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: GalleryCategoryId) => void;
  onOpenFilter: () => void;
  onVoicePrompt: () => void;
  onToggleFavorite: (id: string) => void;
  onPreviewWallpaper: (wallpaper: WallpaperItem) => void;
  onApplyWallpaper: (wallpaper: WallpaperItem) => void;
  onResetFilters: () => void;
  onBackToExplore: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  wallpapers,
  allWallpapers,
  favorites,
  searchQuery,
  activeCategory,
  liveOnly,
  onSearchChange,
  onSelectCategory,
  onOpenFilter,
  onVoicePrompt,
  onToggleFavorite,
  onPreviewWallpaper,
  onApplyWallpaper,
  onResetFilters,
  onBackToExplore,
}) => {
  const trendingCarousel = allWallpapers.filter((w) => w.isTrending);

  const badgeToneMap: Record<WallpaperItem['badgeVariant'], string> = {
    primary: 'bg-primary-fixed/90 text-on-primary-fixed',
    secondary: 'bg-secondary-fixed/90 text-on-secondary-fixed',
    tertiary: 'bg-tertiary-fixed/90 text-on-tertiary-fixed',
  };

  return (
    <div className="flex flex-col w-full gap-5 pb-6">
      {/* Top Greeting & Cute Status Pill (matches Pixora_-_Home.html) */}
      <section className="flex items-center justify-between gap-3 pt-1">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToExplore}
              aria-label="Back to Explore"
              className="w-8 h-8 rounded-full bg-surface-container-lowest shadow-xs flex items-center justify-center text-primary hover:bg-primary-fixed/40 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                arrow_back_ios_new
              </span>
            </button>
            <h1 className="font-quicksand text-[24px] sm:text-[26px] leading-[34px] font-bold text-on-surface tracking-tight">
              Sweet Day! ✨
            </h1>
          </div>
          <p className="font-nunito text-[12px] text-on-surface-variant mt-0.5">
            Curated cozy vibes for your screen
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed shadow-sm shrink-0">
          <span className="w-2 h-2 rounded-full bg-tertiary" />
          <span className="font-quicksand text-[12px] font-bold">
            12 Fresh Drops
          </span>
        </div>
      </section>

      {/* Rounded Pill Search Bar */}
      <section className="w-full">
        <div className="flex items-center gap-2 bg-surface-container-lowest/90 backdrop-blur-md rounded-full px-4 py-2 shadow-[0_8px_24px_-4px_rgba(220,195,205,0.28)]">
          <span className="material-symbols-outlined text-primary text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cute wallpapers, vibes, colors..."
            aria-label="Search gallery wallpapers"
            className="w-full bg-transparent font-nunito text-[14px] font-medium text-on-surface placeholder:text-outline focus:outline-none min-w-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="p-1 rounded-full text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
          <button
            type="button"
            onClick={onVoicePrompt}
            aria-label="Voice Search"
            className="p-2 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant hover:bg-primary-fixed transition-transform active:scale-90 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">mic</span>
          </button>
          <button
            type="button"
            onClick={onOpenFilter}
            aria-label="Filter"
            className={`p-2 rounded-full transition-transform active:scale-90 cursor-pointer ${
              liveOnly
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-fixed/70 text-on-secondary-fixed-variant hover:bg-secondary-fixed'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>
      </section>

      {/* Horizontal Scrollable Category Chips */}
      <section className="w-full -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 pb-1 w-max">
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-quicksand text-[12px] font-bold transition-all duration-200 active:scale-95 flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-md'
                    : 'bg-surface-container-lowest text-on-surface-variant shadow-sm hover:text-primary'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trending Wallpapers Horizontal Carousel */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-quicksand text-[18px] leading-[24px] font-semibold text-on-surface">
            Trending Wallpapers
          </h2>
          <button
            type="button"
            onClick={onResetFilters}
            className="font-quicksand text-[12px] font-bold text-primary hover:underline cursor-pointer"
          >
            See all
          </button>
        </div>
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div className="flex gap-4 pb-2 w-max">
            {trendingCarousel.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => onPreviewWallpaper(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onPreviewWallpaper(item);
                    }
                  }}
                  className="relative w-56 h-72 rounded-[2rem] overflow-hidden shadow-[0_12px_28px_rgba(184,169,227,0.22)] bg-surface-container-low shrink-0 group cursor-pointer"
                >
                  <WallpaperImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-transparent to-transparent" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                    <span
                      className={`px-2.5 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md font-quicksand text-[10px] font-bold shadow-sm ${
                        item.isLive ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {item.isLive ? '4K • Live' : item.categoryLabel}
                    </span>
                    <button
                      type="button"
                      aria-label={
                        isFav ? 'Remove from Loves' : 'Save to Loves'
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className={`w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center shadow-sm transition-transform active:scale-75 cursor-pointer ${
                        isFav ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={
                          isFav
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        favorite
                      </span>
                    </button>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 flex flex-col gap-1">
                    <div className="flex items-center gap-1 tabular-nums">
                      <span
                        className="material-symbols-outlined text-primary-container text-[14px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-quicksand text-[10px] font-bold text-inverse-on-surface">
                        {item.rating.toFixed(1)} ({item.ratingCount})
                      </span>
                    </div>
                    <h3 className="font-quicksand text-[18px] leading-[24px] font-semibold text-inverse-on-surface truncate">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="font-nunito text-[12px] text-inverse-on-surface/80">
                        {item.creator}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPreviewWallpaper(item);
                        }}
                        className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-quicksand text-[10px] font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wallpaper Gallery Grid */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-quicksand text-[18px] leading-[24px] font-semibold text-on-surface">
            Wallpaper Gallery
          </h2>
          <span className="font-quicksand text-[12px] font-bold text-on-surface-variant tabular-nums">
            {wallpapers.length} {wallpapers.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {wallpapers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 px-4 rounded-3xl bg-surface-container-low text-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[40px]">
              cloud_off
            </span>
            <p className="font-quicksand text-[18px] font-semibold text-on-surface">
              No cozy matches found
            </p>
            <p className="font-nunito text-[12px] text-on-surface-variant">
              Try another pastel vibe or clear your search!
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-2 px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-quicksand text-[12px] font-bold active:scale-95 transition-transform cursor-pointer"
            >
              Show All Wallpapers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {wallpapers.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <article
                  key={item.id}
                  onClick={() => onPreviewWallpaper(item)}
                  className="flex flex-col rounded-[2rem] bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(220,195,205,0.28)] overflow-hidden group cursor-pointer"
                >
                  <div className="relative w-full h-48 sm:h-56 overflow-hidden">
                    <WallpaperImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      type="button"
                      aria-label={
                        isFav
                          ? `Remove ${item.title} from Loves`
                          : `Save ${item.title} to Loves`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center shadow-sm transition-transform active:scale-75 cursor-pointer ${
                        isFav ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={
                          isFav
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        favorite
                      </span>
                    </button>
                    <span
                      className={`absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full font-quicksand text-[10px] font-bold ${badgeToneMap[item.badgeVariant]}`}
                    >
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="p-3 flex flex-col gap-2">
                    <h3 className="font-quicksand text-[14px] font-bold text-on-surface truncate">
                      {item.shortTitle}
                    </h3>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-nunito text-[12px] text-on-surface-variant flex items-center gap-1 tabular-nums">
                        <span className="material-symbols-outlined text-[14px]">
                          download
                        </span>
                        {item.downloads}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyWallpaper(item);
                        }}
                        className="px-3.5 py-1 rounded-full bg-primary text-on-primary font-quicksand text-[11px] font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
