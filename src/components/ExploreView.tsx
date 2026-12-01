import React from 'react';
import { EXPLORE_MOOD_CHIPS, PALETTE_MOODS } from '../data/wallpapers';
import { MoodChipId, PaletteId, WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface ExploreViewProps {
  userName?: string;
  wallpapers: WallpaperItem[];
  heroWallpaper: WallpaperItem;
  appliedWallpaper: WallpaperItem;
  favorites: string[];
  searchQuery: string;
  activeMood: MoodChipId;
  activePalette: PaletteId;
  liveOnly: boolean;
  onSearchChange: (q: string) => void;
  onSelectMood: (mood: MoodChipId) => void;
  onSelectPalette: (palette: PaletteId) => void;
  onOpenFilter: () => void;
  onVoicePrompt: () => void;
  onToggleFavorite: (id: string) => void;
  onPreviewWallpaper: (wallpaper: WallpaperItem) => void;
  onQuickApply: (wallpaper: WallpaperItem) => void;
  onDownloadWallpaper: (wallpaper: WallpaperItem) => void;
  onOpenGallery: () => void;
  onResetFilters: () => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  userName = 'Ayla',
  wallpapers,
  heroWallpaper,
  appliedWallpaper,
  favorites,
  searchQuery,
  activeMood,
  activePalette,
  liveOnly,
  onSearchChange,
  onSelectMood,
  onSelectPalette,
  onOpenFilter,
  onVoicePrompt,
  onToggleFavorite,
  onPreviewWallpaper,
  onQuickApply,
  onDownloadWallpaper,
  onOpenGallery,
  onResetFilters,
}) => {
  const isFiltered =
    searchQuery.trim().length > 0 ||
    activeMood !== 'daily' ||
    activePalette !== 'all' ||
    liveOnly;

  const trendingWallpapers = wallpapers.filter((w) => w.isTrending);
  const freshWallpapers = isFiltered
    ? wallpapers
    : wallpapers.filter((w) => w.isFreshDrop);

  const badgeColorMap: Record<WallpaperItem['badgeVariant'], string> = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
  };

  const quickApplyBgMap: Record<WallpaperItem['badgeVariant'], string> = {
    primary: 'bg-primary-fixed/60 text-on-primary-fixed hover:bg-primary-fixed',
    secondary:
      'bg-secondary-fixed/60 text-on-secondary-fixed hover:bg-secondary-fixed',
    tertiary:
      'bg-tertiary-fixed/60 text-on-tertiary-fixed hover:bg-tertiary-fixed',
  };

  return (
    <div className="flex flex-col w-full gap-5 pb-6">
      {/* Greeting & Mood Introduction */}
      <section className="flex flex-col gap-1 pt-1">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <h1 className="font-quicksand text-[22px] sm:text-[26px] leading-[28px] sm:leading-[34px] font-semibold text-on-surface truncate">
              Sweet Day, {userName}!
            </h1>
            <span
              className="inline-block text-primary text-lg shrink-0"
              aria-hidden="true"
            >
              ✨
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-tertiary-container/30 text-on-tertiary-container px-2.5 py-1 rounded-full shadow-xs shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
            <span className="font-quicksand text-[10px] leading-[14px] tracking-[0.04em] font-bold">
              Active 8 PM
            </span>
          </div>
        </div>
        <p className="font-nunito text-[14px] leading-[20px] font-medium text-on-surface-variant">
          Pick a dreamy vibe for your screen today~ 🌸
        </p>
      </section>

      {/* Search & Quick Filter Capsule */}
      <section className="flex flex-col gap-2.5">
        <div className="relative flex items-center w-full bg-surface-container-lowest/90 backdrop-blur-md rounded-full shadow-[0_4px_16px_rgba(220,195,205,0.25)] p-1.5">
          <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0 ml-0.5">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cute wallpapers, vibes, colors..."
            aria-label="Search wallpapers"
            className="w-full bg-transparent border-0 outline-none px-3 font-nunito text-[14px] font-medium text-on-surface placeholder:text-on-surface-variant/60 min-w-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
          <div className="flex items-center gap-1 pr-1 shrink-0">
            <button
              type="button"
              onClick={onVoicePrompt}
              aria-label="Try a cozy search vibe"
              title="Surprise search vibe"
              className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-90 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[19px]">mic</span>
            </button>
            <button
              type="button"
              onClick={onOpenFilter}
              aria-label="Filter and sort wallpapers"
              className={`w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-transform cursor-pointer ${
                liveOnly
                  ? 'bg-primary text-on-primary'
                  : 'bg-secondary-fixed/50 text-on-secondary-container hover:bg-secondary-fixed'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
            </button>
          </div>
        </div>

        {/* Mood Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-5 px-5 sm:mx-0 sm:px-0">
          {EXPLORE_MOOD_CHIPS.map((chip) => {
            const isActive = activeMood === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onSelectMood(chip.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full font-quicksand text-[12px] leading-[16px] tracking-[0.03em] font-bold active:scale-95 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-[0_2px_8px_rgba(255,158,175,0.35)]'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-primary shadow-sm'
                }`}
              >
                <span className="text-sm">{chip.emoji}</span>
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Hero Spotlight & Color Palette Mood Bar (2-column balanced split on desktop) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Today's Sweet Pick (Hero Spotlight) */}
        <div className="lg:col-span-7 flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[20px]">
                hotel_class
              </span>
              <h2 className="font-quicksand text-[18px] leading-[24px] font-semibold text-on-surface">
                Today&apos;s Sweet Pick
              </h2>
            </div>
            <span className="font-quicksand text-[10px] leading-[14px] tracking-[0.04em] text-primary font-bold bg-primary-fixed/50 px-2.5 py-1 rounded-full">
              Curated Daily
            </span>
          </div>

          <div
            onClick={() => onPreviewWallpaper(heroWallpaper)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPreviewWallpaper(heroWallpaper);
              }
            }}
            className="relative w-full rounded-3xl overflow-hidden shadow-[0_12px_32px_rgba(220,195,205,0.4)] aspect-[16/11] lg:aspect-auto lg:min-h-[300px] lg:flex-1 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <WallpaperImage
              src={heroWallpaper.image}
              alt={heroWallpaper.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/20 to-transparent" />

            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenGallery();
                }}
                className="flex items-center gap-1.5 bg-surface-container-lowest/85 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-primary hover:bg-surface-container-lowest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">
                  auto_awesome
                </span>
                <span className="font-quicksand text-[10px] font-bold">
                  Wall of the Day
                </span>
              </button>
              <button
                type="button"
                aria-label={
                  favorites.includes(heroWallpaper.id)
                    ? 'Remove Today Pick from Loves'
                    : 'Add Today Pick to Loves'
                }
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(heroWallpaper.id);
                }}
                className="w-10 h-10 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center text-primary shadow-sm active:scale-90 transition-transform cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={
                    favorites.includes(heroWallpaper.id)
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  favorite
                </span>
              </button>
            </div>

            <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-2">
              <div className="flex flex-col text-inverse-on-surface min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-quicksand text-[10px] font-bold text-primary-fixed bg-on-primary-fixed/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {heroWallpaper.creator}
                  </span>
                  <span className="font-quicksand text-[10px] font-bold text-primary-fixed flex items-center tabular-nums">
                    <span
                      className="material-symbols-outlined text-[14px] text-primary-fixed mr-0.5"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    {heroWallpaper.rating.toFixed(1)}
                  </span>
                </div>
                <h3 className="font-quicksand text-[18px] leading-[24px] text-surface font-bold drop-shadow-sm truncate">
                  {heroWallpaper.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onPreviewWallpaper(heroWallpaper);
                }}
                className="shrink-0 flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2 rounded-full font-quicksand text-[12px] font-bold shadow-[0_4px_14px_rgba(147,70,86,0.4)] active:scale-95 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  visibility
                </span>
                <span>Preview</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Color Palette Mood Bar + Active Screen Card on desktop */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:pt-8">
          <div className="flex flex-col gap-3 bg-surface-container-low p-4 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  palette
                </span>
                <span className="font-quicksand text-[14px] font-bold text-on-surface">
                  Filter by Palette Vibe
                </span>
              </div>
              {activePalette !== 'all' ? (
                <button
                  type="button"
                  onClick={() => onSelectPalette('all')}
                  className="font-quicksand text-[11px] font-bold text-primary hover:underline cursor-pointer"
                >
                  Clear mood
                </button>
              ) : (
                <span className="font-quicksand text-[10px] font-bold text-on-surface-variant">
                  Tap a color mood
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 px-1">
              {PALETTE_MOODS.map((mood) => {
                const isSelected = activePalette === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    aria-label={`${mood.name} mood`}
                    aria-pressed={isSelected}
                    onClick={() =>
                      onSelectPalette(isSelected ? 'all' : mood.id)
                    }
                    className="flex flex-col items-center gap-1 group active:scale-90 transition-transform cursor-pointer"
                  >
                    <span
                      className={`w-11 h-11 rounded-full shadow-inner flex items-center justify-center ${mood.textClass} transition-transform ${
                        isSelected
                          ? 'ring-3 ring-primary ring-offset-2 ring-offset-surface-container-low scale-105'
                          : 'group-hover:scale-105'
                      }`}
                      style={{ backgroundColor: mood.swatchHex }}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] transition-opacity ${
                          isSelected
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        check
                      </span>
                    </span>
                    <span
                      className={`font-quicksand text-[10px] font-bold ${
                        isSelected ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {mood.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Currently Active Wallpaper mini-studio card (visible on desktop to balance the hero split) */}
          <div className="hidden lg:flex items-center gap-3.5 bg-surface-container-lowest p-4 rounded-3xl shadow-[0_8px_24px_-4px_rgba(220,195,205,0.28)]">
            <div className="w-16 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm">
              <WallpaperImage
                src={appliedWallpaper.image}
                alt={appliedWallpaper.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-quicksand text-[10px] font-bold text-tertiary bg-tertiary-fixed/60 px-2 py-0.5 rounded-full">
                Active on Your Screen
              </span>
              <h3 className="font-quicksand text-[16px] font-bold text-on-surface truncate mt-1.5">
                {appliedWallpaper.title}
              </h3>
              <p className="font-nunito text-[12px] text-on-surface-variant truncate">
                {appliedWallpaper.creator} · {appliedWallpaper.resolution}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPreviewWallpaper(appliedWallpaper)}
              className="px-3.5 py-2 rounded-full bg-primary-fixed text-on-primary-fixed font-quicksand text-[12px] font-bold hover:bg-primary-container/60 transition-colors shrink-0 cursor-pointer"
            >
              View
            </button>
          </div>
        </div>
      </section>

      {/* Trending Cuties Carousel */}
      {!isFiltered && (
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-quicksand text-[18px] leading-[24px] font-semibold text-on-surface">
              Trending Cuties 💖
            </h2>
            <button
              type="button"
              onClick={onOpenGallery}
              className="font-quicksand text-[12px] font-bold text-primary hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <span>See all (148)</span>
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
            </button>
          </div>

          <div className="flex items-stretch gap-3.5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 py-1">
            {trendingWallpapers.map((item) => {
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
                  className="shrink-0 w-44 sm:w-48 rounded-2xl overflow-hidden bg-surface-container-low shadow-[0_8px_20px_rgba(220,195,205,0.3)] flex flex-col group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="relative w-full aspect-[9/13] overflow-hidden">
                    <WallpaperImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-surface-container-lowest/85 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 max-w-[118px]">
                      <span
                        className={`font-quicksand text-[10px] font-bold truncate ${badgeColorMap[item.badgeVariant]}`}
                      >
                        {item.categoryEmoji} {item.categoryLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={
                        isFav
                          ? `Remove ${item.title} from Loves`
                          : `Favorite ${item.title}`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className="w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center text-primary active:scale-90 transition-transform absolute top-2 right-2 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={
                          isFav
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        favorite
                      </span>
                    </button>
                    <div className="absolute bottom-2 right-2 bg-on-surface/55 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-0.5 text-surface tabular-nums">
                      <span
                        className="material-symbols-outlined text-[12px] text-amber-300"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-quicksand text-[10px] font-bold">
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 flex flex-col justify-between flex-1 gap-1">
                    <span className="font-quicksand text-[12px] text-on-surface truncate font-bold">
                      {item.title}
                    </span>
                    <div className="flex items-center justify-between text-on-surface-variant">
                      <span className="font-nunito text-[12px] flex items-center gap-0.5 tabular-nums">
                        <span
                          className="material-symbols-outlined text-[13px] text-primary"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          favorite
                        </span>
                        {item.likes}
                      </span>
                      <button
                        type="button"
                        aria-label={`Quick apply ${item.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickApply(item);
                        }}
                        className={`p-1.5 rounded-full active:scale-90 transition-all cursor-pointer ${quickApplyBgMap[item.badgeVariant]}`}
                      >
                        <span className="material-symbols-outlined text-[15px]">
                          done_all
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Fresh From Dreamland Staggered Showcase / Filtered Results */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <h2 className="font-quicksand text-[18px] leading-[24px] font-semibold text-on-surface">
              {isFiltered
                ? `Matching Vibes (${freshWallpapers.length})`
                : 'Fresh From Dreamland ☁️'}
            </h2>
          </div>
          {isFiltered ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="font-quicksand text-[12px] font-bold text-primary hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          ) : (
            <div className="flex items-center gap-1 text-on-surface-variant font-quicksand text-[10px] font-bold">
              <span className="material-symbols-outlined text-[16px] text-tertiary">
                history
              </span>
              <span>Updated 20m ago</span>
            </div>
          )}
        </div>

        {freshWallpapers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 px-4 rounded-3xl bg-surface-container-low text-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[40px]">
              cloud_off
            </span>
            <p className="font-quicksand text-[18px] font-semibold text-on-surface">
              No cozy matches found
            </p>
            <p className="font-nunito text-[13px] text-on-surface-variant">
              Try another pastel vibe or clear your search!
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-2 px-5 py-2 rounded-full bg-primary-container text-on-primary-container font-quicksand text-[12px] font-bold active:scale-95 transition-transform cursor-pointer"
            >
              Show All Wallpapers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {freshWallpapers.map((item) => (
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
                className="flex flex-col rounded-3xl overflow-hidden bg-surface-container-low shadow-[0_8px_24px_rgba(220,195,205,0.25)] relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="relative w-full aspect-[9/15] overflow-hidden">
                  <WallpaperImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5 right-11 bg-surface-container-lowest/85 backdrop-blur-md px-2.5 py-0.5 rounded-full inline-flex items-center w-fit max-w-[calc(100%-3rem)]">
                    <span className="font-quicksand text-[10px] text-on-surface font-bold truncate">
                      {item.shortTitle}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-surface">
                    <span className="font-quicksand text-[10px] font-bold bg-on-surface/45 backdrop-blur-sm px-2 py-0.5 rounded-full tabular-nums">
                      {item.downloads} DLs
                    </span>
                    <button
                      type="button"
                      aria-label={`Download ${item.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDownloadWallpaper(item);
                      }}
                      className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center active:scale-90 transition-transform shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        download
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Discover More Wallpapers Button */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onOpenGallery}
            className="flex items-center justify-center gap-2 w-full sm:w-auto sm:px-8 py-3.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-quicksand text-[16px] font-semibold shadow-[0_4px_16px_rgba(220,195,205,0.3)] hover:bg-surface-container-lowest active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              bubble_chart
            </span>
            <span>+ Discover More Wallpapers</span>
          </button>
        </div>
      </section>
    </div>
  );
};
