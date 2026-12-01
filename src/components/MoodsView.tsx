import React, { useState } from 'react';
import { PALETTE_MOODS } from '../data/wallpapers';
import { PaletteId, WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface MoodsViewProps {
  wallpapers: WallpaperItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onPreviewWallpaper: (wallpaper: WallpaperItem) => void;
  onApplyWallpaper: (wallpaper: WallpaperItem) => void;
  onShowToast: (msg: string) => void;
}

export const MoodsView: React.FC<MoodsViewProps> = ({
  wallpapers,
  favorites,
  onToggleFavorite,
  onPreviewWallpaper,
  onApplyWallpaper,
  onShowToast,
}) => {
  const [selectedPalette, setSelectedPalette] = useState<PaletteId>('all');

  const activeMoodMeta = PALETTE_MOODS.find((m) => m.id === selectedPalette);
  const filteredWallpapers =
    selectedPalette === 'all'
      ? wallpapers
      : wallpapers.filter((w) => w.palette === selectedPalette);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      onShowToast(`Copied ${hex} to clipboard`);
    } catch {
      onShowToast(`Palette swatch ${hex}`);
    }
  };

  return (
    <div className="flex flex-col w-full gap-5 pb-6">
      <section className="flex flex-col gap-1 pt-1">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-quicksand text-[22px] sm:text-[26px] font-semibold text-on-surface">
            Mood Palettes 🎨
          </h1>
          <span className="font-quicksand text-[11px] font-bold px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed">
            5 Pastel Worlds
          </span>
        </div>
        <p className="font-nunito text-[14px] text-on-surface-variant">
          Explore curated color stories and aesthetic vibes for your screen
        </p>
      </section>

      {/* Mood Palette Selector Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          type="button"
          onClick={() => setSelectedPalette('all')}
          className={`p-3.5 rounded-3xl text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
            selectedPalette === 'all'
              ? 'bg-primary text-on-primary shadow-[0_8px_20px_rgba(147,70,86,0.28)]'
              : 'bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-low'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-container via-secondary-container to-tertiary-fixed shadow-inner" />
            <span className="material-symbols-outlined text-[18px]">
              auto_awesome
            </span>
          </div>
          <div>
            <p className="font-quicksand text-[14px] font-bold">All Moods</p>
            <p
              className={`font-nunito text-[11px] ${
                selectedPalette === 'all'
                  ? 'text-on-primary/80'
                  : 'text-on-surface-variant'
              }`}
            >
              {wallpapers.length} wallpapers
            </p>
          </div>
        </button>

        {PALETTE_MOODS.map((mood) => {
          const isSelected = selectedPalette === mood.id;
          const count = wallpapers.filter((w) => w.palette === mood.id).length;
          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => setSelectedPalette(mood.id)}
              className={`p-3.5 rounded-3xl text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'bg-surface-container-lowest ring-2 ring-primary shadow-[0_8px_20px_rgba(220,195,205,0.4)]'
                  : 'bg-surface-container-lowest shadow-sm hover:bg-surface-container-low'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="w-8 h-8 rounded-full shadow-inner"
                  style={{ backgroundColor: mood.swatchHex }}
                />
                {isSelected && (
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    check_circle
                  </span>
                )}
              </div>
              <div>
                <p className="font-quicksand text-[14px] font-bold text-on-surface">
                  {mood.name}
                </p>
                <p className="font-nunito text-[11px] text-on-surface-variant truncate">
                  {count} {count === 1 ? 'wallpaper' : 'wallpapers'}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Active Mood Banner */}
      {activeMoodMeta && (
        <section
          className={`rounded-3xl p-4 sm:p-5 ${activeMoodMeta.bgTintClass} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
        >
          <div>
            <h2 className="font-quicksand text-[18px] font-bold text-on-surface">
              {activeMoodMeta.name} Vibe
            </h2>
            <p className="font-nunito text-[13px] text-on-surface-variant">
              {activeMoodMeta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyHex(activeMoodMeta.swatchHex)}
            className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-container-lowest shadow-sm font-mono text-[12px] text-on-surface cursor-pointer active:scale-95 transition-transform"
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: activeMoodMeta.swatchHex }}
            />
            <span>{activeMoodMeta.swatchHex}</span>
          </button>
        </section>
      )}

      {/* Filtered Mood Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredWallpapers.map((item) => {
          const isFav = favorites.includes(item.id);
          return (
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
                  aria-label={isFav ? 'Remove from Loves' : 'Save to Loves'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(item.id);
                  }}
                  className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center shadow-sm cursor-pointer ${
                    isFav ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={
                      isFav ? { fontVariationSettings: "'FILL' 1" } : undefined
                    }
                  >
                    favorite
                  </span>
                </button>
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-surface-container-lowest/85 backdrop-blur-md px-2 py-1 rounded-full">
                  {item.paletteColors.slice(0, 3).map((hex) => (
                    <span
                      key={hex}
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-3 flex flex-col gap-2">
                <h3 className="font-quicksand text-[14px] font-bold text-on-surface truncate">
                  {item.title}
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
                    className="px-3 py-1 rounded-full bg-primary text-on-primary font-quicksand text-[11px] font-bold shadow-xs active:scale-95 transition-transform cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
