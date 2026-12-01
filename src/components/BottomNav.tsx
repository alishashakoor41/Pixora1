import React from 'react';
import { ExploreSubView, NavTab } from '../types/wallpaper';

interface BottomNavProps {
  activeTab: NavTab;
  exploreSubView: ExploreSubView;
  favoritesCount: number;
  onSelectTab: (tab: NavTab) => void;
  onReturnExplore: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  exploreSubView,
  favoritesCount,
  onSelectTab,
  onReturnExplore,
}) => {
  const items: { id: NavTab; icon: string; label: string }[] = [
    {
      id: 'explore',
      icon: activeTab === 'explore' && exploreSubView === 'gallery' ? 'arrow_back_ios_new' : 'explore',
      label: 'Explore',
    },
    { id: 'moods', icon: 'palette', label: 'Moods' },
    { id: 'auto-changer', icon: 'magic_button', label: 'Shuffle' },
    { id: 'favorites', icon: 'favorite', label: 'Loves' },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pointer-events-none pb-safe">
      <div className="px-5 mb-3.5">
        <nav
          aria-label="Bottom Navigation"
          className="pointer-events-auto mx-auto max-w-md bg-surface-container-lowest/90 backdrop-blur-2xl rounded-full shadow-[0_12px_28px_rgba(184,169,227,0.22),0_4px_12px_rgba(255,158,175,0.18)] p-1.5 flex items-center justify-around"
        >
          {items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-path={item.id}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  if (item.id === 'explore') {
                    onReturnExplore();
                  } else {
                    onSelectTab(item.id);
                  }
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 h-12 w-16 rounded-full transition-all duration-200 active:scale-95 cursor-pointer ${
                  isActive
                    ? 'bg-primary-container/30 text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[22px]"
                  style={
                    isActive
                      ? { fontVariationSettings: "'FILL' 1, 'wght' 600" }
                      : undefined
                  }
                >
                  {item.icon}
                </span>
                <span className="font-quicksand text-[10px] leading-[14px] tracking-[0.04em] font-bold">
                  {item.label}
                </span>
                {item.id === 'favorites' && favoritesCount > 0 && (
                  <span className="sr-only">({favoritesCount} saved)</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
