import React from 'react';
import { BRAND_ASSETS } from '../data/wallpapers';
import { NavTab, WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface ProfileModalProps {
  isOpen: boolean;
  isAuthenticated: boolean;
  userName: string;
  userEmail?: string | null;
  userAvatar?: string | null;
  appliedWallpaper: WallpaperItem;
  favoritesCount: number;
  downloadsCount: number;
  eveningReminder: boolean;
  onToggleEveningReminder: () => void;
  onClose: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onPreviewApplied: () => void;
  onSignOut: () => void;
  onOpenLogin: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  isAuthenticated,
  userName,
  userEmail,
  userAvatar,
  appliedWallpaper,
  favoritesCount,
  downloadsCount,
  eveningReminder,
  onToggleEveningReminder,
  onClose,
  onNavigateTab,
  onPreviewApplied,
  onSignOut,
  onOpenLogin,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/40 backdrop-blur-sm p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${userName}'s Profile`}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-surface rounded-t-[2rem] sm:rounded-[2rem] p-5 shadow-[0_24px_60px_rgba(30,27,24,0.22)] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={userAvatar || BRAND_ASSETS.avatar}
              alt={userName}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <h3 className="font-quicksand text-[18px] font-bold text-on-surface truncate">
                {userName}&apos;s Cozy Studio
              </h3>
              <p className="font-nunito text-[12px] text-on-surface-variant truncate">
                {isAuthenticated && userEmail
                  ? userEmail
                  : 'Guest Session · Local Preview'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 tabular-nums">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateTab('favorites');
            }}
            className="bg-surface-container-low rounded-2xl p-3.5 text-left hover:bg-primary-fixed/30 transition-colors cursor-pointer"
          >
            <p className="font-quicksand text-[22px] font-bold text-primary">
              {favoritesCount}
            </p>
            <p className="font-nunito text-[12px] text-on-surface-variant">
              Saved Loves
            </p>
          </button>
          <div className="bg-surface-container-low rounded-2xl p-3.5">
            <p className="font-quicksand text-[22px] font-bold text-secondary">
              {downloadsCount}
            </p>
            <p className="font-nunito text-[12px] text-on-surface-variant">
              Downloads
            </p>
          </div>
        </div>

        {/* Currently Applied Wallpaper */}
        <div className="bg-surface-container-lowest rounded-3xl p-3 shadow-sm flex items-center gap-3">
          <div className="w-14 h-20 rounded-2xl overflow-hidden shrink-0">
            <WallpaperImage
              src={appliedWallpaper.image}
              alt={appliedWallpaper.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-quicksand text-[10px] font-bold uppercase tracking-wider text-tertiary">
              Active Screen Wallpaper
            </span>
            <h4 className="font-quicksand text-[15px] font-bold text-on-surface truncate">
              {appliedWallpaper.title}
            </h4>
            <p className="font-nunito text-[12px] text-on-surface-variant">
              {appliedWallpaper.creator} · {appliedWallpaper.resolution}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onPreviewApplied();
            }}
            className="px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-quicksand text-[12px] font-bold shrink-0 cursor-pointer"
          >
            Preview
          </button>
        </div>

        {/* 8 PM Evening Drop Toggle */}
        <div className="bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div>
            <p className="font-quicksand text-[14px] font-bold text-on-surface">
              8 PM Daily Sweet Pick
            </p>
            <p className="font-nunito text-[12px] text-on-surface-variant">
              Gentle evening drop &amp; auto-shuffle cue
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={eveningReminder}
            onClick={onToggleEveningReminder}
            className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
              eveningReminder ? 'bg-tertiary' : 'bg-outline-variant'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                eveningReminder ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Auth Action */}
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="w-full py-2.5 px-4 rounded-full bg-surface-container text-on-surface-variant hover:text-error hover:bg-error-container/40 font-quicksand text-[13px] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Sign Out</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLogin();
            }}
            className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary font-quicksand text-[13px] font-bold shadow-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">login</span>
            <span>Sign In to Sync Account</span>
          </button>
        )}
      </div>
    </div>
  );
};
