import React, { useState } from 'react';
import { WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface WallpaperPreviewModalProps {
  wallpaper: WallpaperItem | null;
  isFavorite: boolean;
  isApplied: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onApply: (wallpaper: WallpaperItem) => void;
  onDownload: (wallpaper: WallpaperItem) => void;
  onShowToast: (msg: string) => void;
}

type MockupMode = 'lock' | 'home' | 'clean';

export const WallpaperPreviewModal: React.FC<WallpaperPreviewModalProps> = ({
  wallpaper,
  isFavorite,
  isApplied,
  onClose,
  onToggleFavorite,
  onApply,
  onDownload,
  onShowToast,
}) => {
  const [mockupMode, setMockupMode] = useState<MockupMode>('lock');

  if (!wallpaper) return null;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      onShowToast(`Copied palette color ${hex}`);
    } catch {
      onShowToast(`Palette color ${hex}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/50 backdrop-blur-sm p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-wallpaper-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl bg-surface rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_24px_60px_rgba(30,27,24,0.28)] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle & Top bar */}
        <div className="px-5 pt-3 pb-2 flex items-center justify-between border-b border-outline-variant/20 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg">{wallpaper.categoryEmoji}</span>
            <h2
              id="preview-wallpaper-title"
              className="font-quicksand text-[18px] font-bold text-on-surface truncate"
            >
              {wallpaper.title}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(wallpaper.id)}
              aria-label={isFavorite ? 'Remove from Loves' : 'Save to Loves'}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
                isFavorite
                  ? 'bg-primary-fixed text-primary'
                  : 'bg-surface-container text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={
                  isFavorite
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                favorite
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          {/* Interactive Phone Frame */}
          <div className="sm:col-span-6 flex flex-col items-center gap-3">
            <div className="relative w-56 sm:w-60 aspect-[9/16] rounded-[2.2rem] p-2 bg-inverse-surface shadow-[0_18px_40px_rgba(99,86,139,0.28)]">
              <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden bg-surface-container-low">
                <WallpaperImage
                  src={wallpaper.image}
                  alt={wallpaper.title}
                  className="w-full h-full object-cover"
                />

                {/* Top Dynamic Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-inverse-surface/90 z-10" />

                {/* Lock Screen Overlay */}
                {mockupMode === 'lock' && (
                  <div className="absolute inset-0 bg-gradient-to-b from-on-surface/25 via-transparent to-on-surface/35 flex flex-col justify-between p-4 text-white">
                    <div className="pt-6 text-center">
                      <p className="font-quicksand text-[11px] font-bold tracking-wide opacity-90 drop-shadow-sm">
                        Tuesday, Dec 1
                      </p>
                      <p className="font-quicksand text-[44px] leading-none font-bold tracking-tight drop-shadow-md mt-0.5 tabular-nums">
                        8:00
                      </p>
                    </div>
                    <div className="flex items-center justify-between px-1 pb-1">
                      <span className="w-8 h-8 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center">
                        <span className="material-symbols-outlined text-[16px]">
                          flashlight_on
                        </span>
                      </span>
                      <div className="w-16 h-1 rounded-full bg-white/80" />
                      <span className="w-8 h-8 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center">
                        <span className="material-symbols-outlined text-[16px]">
                          photo_camera
                        </span>
                      </span>
                    </div>
                  </div>
                )}

                {/* Home Screen Overlay */}
                {mockupMode === 'home' && (
                  <div className="absolute inset-0 bg-on-surface/10 flex flex-col justify-between p-3.5 pt-9">
                    <div className="bg-surface-container-lowest/75 backdrop-blur-md rounded-2xl p-2.5 shadow-sm">
                      <p className="font-quicksand text-[10px] font-bold text-primary">
                        Pixora Mood Widget
                      </p>
                      <p className="font-nunito text-[11px] text-on-surface font-semibold mt-0.5 truncate">
                        {wallpaper.shortTitle}
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 my-auto pt-3">
                      {[
                        { icon: 'music_note', bg: 'bg-primary-fixed text-primary' },
                        { icon: 'calendar_today', bg: 'bg-secondary-fixed text-secondary' },
                        { icon: 'local_cafe', bg: 'bg-tertiary-fixed text-tertiary' },
                        { icon: 'photo_library', bg: 'bg-[#ffe8d6] text-on-surface-variant' },
                        { icon: 'auto_stories', bg: 'bg-secondary-fixed text-secondary' },
                        { icon: 'palette', bg: 'bg-primary-fixed text-primary' },
                        { icon: 'wb_sunny', bg: 'bg-[#e3f0ff] text-on-surface-variant' },
                        { icon: 'favorite', bg: 'bg-primary-container text-on-primary-container' },
                      ].map((app, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded-xl ${app.bg} shadow-sm flex items-center justify-center`}
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {app.icon}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-surface-container-lowest/75 backdrop-blur-md rounded-2xl p-2 flex items-center justify-around">
                      {['call', 'chat_bubble', 'explore', 'camera_alt'].map((ic) => (
                        <div
                          key={ic}
                          className="w-7 h-7 rounded-lg bg-primary-fixed/80 text-primary flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            {ic}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mockup Mode Segmented Switch */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-surface-container">
              {(
                [
                  { id: 'lock', label: 'Lock Screen' },
                  { id: 'home', label: 'Home Screen' },
                  { id: 'clean', label: 'Artwork' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMockupMode(tab.id)}
                  className={`px-3 py-1.5 rounded-full font-quicksand text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    mockupMode === tab.id
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Wallpaper Metadata & Actions */}
          <div className="sm:col-span-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed/70 text-on-primary-fixed font-quicksand text-[11px] font-bold">
                  {wallpaper.resolution}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/70 text-on-secondary-fixed font-quicksand text-[11px] font-bold">
                  {wallpaper.categoryLabel}
                </span>
              </div>
              <p className="font-nunito text-[14px] leading-relaxed text-on-surface-variant mt-1">
                {wallpaper.description}
              </p>
            </div>

            {/* Creator & Metrics */}
            <div className="bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="font-quicksand text-[11px] font-bold text-on-surface-variant">
                  Creator
                </p>
                <p className="font-quicksand text-[14px] font-bold text-primary">
                  {wallpaper.creator}
                </p>
              </div>
              <div className="text-right tabular-nums">
                <p className="font-quicksand text-[11px] font-bold text-on-surface-variant">
                  Rating · Downloads
                </p>
                <p className="font-quicksand text-[14px] font-bold text-on-surface">
                  ★ {wallpaper.rating.toFixed(1)} · {wallpaper.downloads}
                </p>
              </div>
            </div>

            {/* Palette Swatches */}
            <div className="flex flex-col gap-2">
              <span className="font-quicksand text-[12px] font-bold text-on-surface-variant">
                Color Palette (tap to copy hex)
              </span>
              <div className="flex items-center gap-2.5">
                {wallpaper.paletteColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopyHex(hex)}
                    className="group flex flex-col items-center gap-1 cursor-pointer"
                    title={`Copy ${hex}`}
                  >
                    <span
                      className="w-9 h-9 rounded-full shadow-inner ring-2 ring-surface-container-lowest group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="font-mono text-[10px] text-on-surface-variant">
                      {hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onApply(wallpaper)}
                className="w-full py-3 px-5 rounded-full bg-primary text-on-primary font-quicksand text-[14px] font-bold shadow-[0_6px_18px_rgba(147,70,86,0.32)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isApplied ? 'check_circle' : 'wallpaper'}
                </span>
                <span>{isApplied ? 'Applied to Screen' : 'Apply Wallpaper'}</span>
              </button>
              <button
                type="button"
                onClick={() => onDownload(wallpaper)}
                className="w-full py-2.5 px-5 rounded-full bg-surface-container-lowest text-primary font-quicksand text-[13px] font-bold shadow-sm hover:bg-primary-fixed/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Download Full 4K Image</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
