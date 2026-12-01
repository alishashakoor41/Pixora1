import React from 'react';
import { SortOption } from '../types/wallpaper';

interface FilterModalProps {
  isOpen: boolean;
  liveOnly: boolean;
  sortBy: SortOption;
  onChangeLiveOnly: (val: boolean) => void;
  onChangeSort: (val: SortOption) => void;
  onReset: () => void;
  onClose: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  liveOnly,
  sortBy,
  onChangeLiveOnly,
  onChangeSort,
  onReset,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/40 backdrop-blur-sm p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Filter Wallpapers"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-surface rounded-t-[2rem] sm:rounded-[2rem] p-5 shadow-[0_24px_60px_rgba(30,27,24,0.22)] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[22px]">
              tune
            </span>
            <h3 className="font-quicksand text-[18px] font-bold text-on-surface">
              Filter &amp; Sort Vibes
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Format Toggle */}
        <div className="flex flex-col gap-2">
          <span className="font-quicksand text-[13px] font-bold text-on-surface-variant">
            Wallpaper Format
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onChangeLiveOnly(false)}
              className={`py-2.5 px-3 rounded-2xl font-quicksand text-[13px] font-bold transition-all cursor-pointer ${
                !liveOnly
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant'
              }`}
            >
              All Wallpapers
            </button>
            <button
              type="button"
              onClick={() => onChangeLiveOnly(true)}
              className={`py-2.5 px-3 rounded-2xl font-quicksand text-[13px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                liveOnly
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                motion_photos_on
              </span>
              <span>4K Live Only</span>
            </button>
          </div>
        </div>

        {/* Sort Order */}
        <div className="flex flex-col gap-2">
          <span className="font-quicksand text-[13px] font-bold text-on-surface-variant">
            Sort By
          </span>
          <div className="flex flex-col gap-2">
            {(
              [
                { id: 'trending', label: 'Trending & Curated', icon: 'auto_awesome' },
                { id: 'downloads', label: 'Most Downloaded', icon: 'download' },
                { id: 'rating', label: 'Highest Rated', icon: 'star' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeSort(opt.id)}
                className={`w-full py-2.5 px-4 rounded-2xl flex items-center justify-between font-quicksand text-[13px] font-bold transition-all cursor-pointer ${
                  sortBy === opt.id
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">
                    {opt.icon}
                  </span>
                  {opt.label}
                </span>
                {sortBy === opt.id && (
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onReset}
            className="flex-1 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-quicksand text-[13px] font-bold cursor-pointer"
          >
            Reset All
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full bg-primary text-on-primary font-quicksand text-[13px] font-bold shadow-sm cursor-pointer"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
