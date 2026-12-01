import React from 'react';
import { BRAND_ASSETS } from '../data/wallpapers';
import { ExploreSubView, NavTab } from '../types/wallpaper';

interface HeaderProps {
  activeTab: NavTab;
  exploreSubView: ExploreSubView;
  userAvatar?: string | null;
  userName?: string;
  isAuthenticated: boolean;
  onSelectTab: (tab: NavTab) => void;
  onReturnExplore: () => void;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
  hasNotification?: boolean;
}

const TAB_TITLES: Record<NavTab, string> = {
  explore: 'Explore',
  moods: 'Moods',
  'auto-changer': 'Shuffle',
  favorites: 'Loves',
};

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  exploreSubView,
  userAvatar,
  userName = 'Ayla',
  isAuthenticated,
  onSelectTab,
  onReturnExplore,
  onOpenProfile,
  onOpenLogin,
  hasNotification = true,
}) => {
  const contextLabel =
    activeTab === 'explore' && exploreSubView === 'gallery'
      ? 'Gallery'
      : TAB_TITLES[activeTab];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-surface/85 backdrop-blur-xl pt-safe shadow-[0_8px_24px_-4px_rgba(220,195,205,0.25)]">
      <div className="max-w-6xl mx-auto h-16 px-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onReturnExplore}
          className="flex items-center gap-2 rounded-2xl py-1 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform shrink-0 cursor-pointer"
          aria-label="Pixora Home"
        >
          <img
            alt="Pixora Logo"
            src={BRAND_ASSETS.logo}
            className="h-8 w-8 rounded-xl object-cover shadow-xs"
            referrerPolicy="no-referrer"
          />
          <div className="flex items-center gap-1">
            <span className="font-quicksand text-[18px] leading-6 text-primary font-bold tracking-tight whitespace-nowrap">
              Pixora
            </span>
            <span
              className="material-symbols-outlined text-primary-container text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              auto_awesome
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {(['explore', 'moods', 'auto-changer', 'favorites'] as NavTab[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  if (tab === 'explore') {
                    onReturnExplore();
                  } else {
                    onSelectTab(tab);
                  }
                }}
                className={`font-quicksand text-[14px] font-bold px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary-fixed/60 text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {TAB_TITLES[tab]}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-quicksand text-[12px] font-bold tracking-[0.03em] text-on-surface-variant hidden sm:inline">
            {contextLabel}
          </span>
          {!isAuthenticated && (
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-quicksand text-[12px] font-bold shadow-xs hover:opacity-95 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              Sign in
            </button>
          )}
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Open ${userName}'s Profile`}
            className="relative flex items-center justify-center p-0.5 rounded-full ring-2 ring-primary-container/40 hover:ring-primary focus-visible:outline-none focus-visible:ring-primary transition-all active:scale-95 cursor-pointer min-w-[40px] min-h-[40px]"
          >
            <img
              alt={`${userName} Profile`}
              src={userAvatar || BRAND_ASSETS.avatar}
              className="w-8 h-8 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            {hasNotification && (
              <span className="absolute top-0 right-0 w-3 h-3 bg-primary rounded-full ring-2 ring-surface flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-surface-container-lowest rounded-full" />
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
