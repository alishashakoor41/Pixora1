import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { BottomNav } from './components/BottomNav';
import { ExploreView } from './components/ExploreView';
import { FilterModal } from './components/FilterModal';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { LoginPage } from './components/LoginPage';
import { LovesView } from './components/LovesView';
import { MoodsView } from './components/MoodsView';
import { ProfileModal } from './components/ProfileModal';
import { ShuffleView } from './components/ShuffleView';
import { WallpaperPreviewModal } from './components/WallpaperPreviewModal';
import { BRAND_ASSETS, WALLPAPERS } from './data/wallpapers';
import { OperationType, auth, db, handleFirestoreError } from './lib/firebase';
import {
  ExploreSubView,
  GalleryCategoryId,
  MoodChipId,
  NavTab,
  PaletteId,
  SortOption,
  WallpaperItem,
} from './types/wallpaper';

const VOICE_VIBES = ['bunny', 'lavender', 'matcha', 'rainbow', 'kitten', 'lofi'];
const DEFAULT_FAVORITES = [
  'lavender-starlight-haven',
  'strawberry-bunny-nap',
  'matcha-sunset-desk',
];
const VALID_SCHEDULES = new Set(['hourly', 'sunrise-sunset', 'daily-8pm']);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Firebase Auth & Guest mode state
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [exploreSubView, setExploreSubView] =
    useState<ExploreSubView>('explore');

  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>('pixora_favorites', DEFAULT_FAVORITES)
  );
  const [appliedId, setAppliedId] = useState<string>(() =>
    readStorage<string>('pixora_applied_id', 'lavender-starlight-haven')
  );
  const [downloadsCount, setDownloadsCount] = useState<number>(() =>
    readStorage<number>('pixora_downloads_count', 12)
  );
  const [autoShuffleEnabled, setAutoShuffleEnabled] = useState<boolean>(() =>
    readStorage<boolean>('pixora_auto_shuffle', true)
  );
  const [shuffleSchedule, setShuffleSchedule] = useState<string>(() =>
    readStorage<string>('pixora_shuffle_schedule', 'daily-8pm')
  );
  const [eveningReminder, setEveningReminder] = useState<boolean>(() =>
    readStorage<boolean>('pixora_evening_reminder', true)
  );

  // Filtering & search state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMood, setActiveMood] = useState<MoodChipId>('daily');
  const [activePalette, setActivePalette] = useState<PaletteId>('all');
  const [galleryCategory, setGalleryCategory] =
    useState<GalleryCategoryId>('all');
  const [liveOnly, setLiveOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('trending');

  // Modals & toast
  const [previewWallpaper, setPreviewWallpaper] =
    useState<WallpaperItem | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const voiceIdxRef = useRef(0);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  // Listen to Firebase Authentication state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setIsGuest(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Sync user preferences with Firestore when authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      return;
    }

    const docPath = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);
    let initializedDoc = false;

    const unsubscribe = onSnapshot(
      userRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (Array.isArray(data.favorites)) {
            setFavorites(
              data.favorites
                .filter((x): x is string => typeof x === 'string')
                .slice(0, 50)
            );
          }
          if (typeof data.appliedWallpaperId === 'string') {
            setAppliedId(data.appliedWallpaperId);
          }
          if (typeof data.downloadsCount === 'number') {
            setDownloadsCount(data.downloadsCount);
          }
          if (typeof data.autoShuffleEnabled === 'boolean') {
            setAutoShuffleEnabled(data.autoShuffleEnabled);
          }
          if (
            typeof data.shuffleSchedule === 'string' &&
            VALID_SCHEDULES.has(data.shuffleSchedule)
          ) {
            setShuffleSchedule(data.shuffleSchedule);
          }
          if (typeof data.eveningReminder === 'boolean') {
            setEveningReminder(data.eveningReminder);
          }
        } else if (!initializedDoc) {
          initializedDoc = true;
          const safeName = (user.displayName || 'Ayla').trim().slice(0, 100) || 'Ayla';
          const payload: Record<string, unknown> = {
            uid: user.uid,
            displayName: safeName,
            favorites: DEFAULT_FAVORITES.slice(0, 50),
            appliedWallpaperId: 'lavender-starlight-haven',
            downloadsCount: 12,
            autoShuffleEnabled: true,
            shuffleSchedule: 'daily-8pm',
            eveningReminder: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (user.photoURL && user.photoURL.length <= 500) {
            payload.photoURL = user.photoURL;
          }
          setDoc(userRef, payload).catch((error) => {
            handleFirestoreError(error, OperationType.CREATE, docPath);
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, docPath);
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  // Persist local preferences for guest / quick fallback
  useEffect(() => {
    try {
      localStorage.setItem('pixora_favorites', JSON.stringify(favorites));
      localStorage.setItem('pixora_applied_id', JSON.stringify(appliedId));
      localStorage.setItem(
        'pixora_downloads_count',
        JSON.stringify(downloadsCount)
      );
      localStorage.setItem(
        'pixora_auto_shuffle',
        JSON.stringify(autoShuffleEnabled)
      );
      localStorage.setItem(
        'pixora_shuffle_schedule',
        JSON.stringify(shuffleSchedule)
      );
      localStorage.setItem(
        'pixora_evening_reminder',
        JSON.stringify(eveningReminder)
      );
    } catch {
      // ignore storage errors
    }
  }, [
    favorites,
    appliedId,
    downloadsCount,
    autoShuffleEnabled,
    shuffleSchedule,
    eveningReminder,
  ]);

  const persistUserPrefs = useCallback(
    async (patch: Record<string, unknown>) => {
      if (!user || !user.emailVerified) return;
      const docPath = `users/${user.uid}`;
      const userRef = doc(db, 'users', user.uid);
      try {
        await updateDoc(userRef, {
          ...patch,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, docPath);
      }
    },
    [user]
  );

  const appliedWallpaper = useMemo(
    () => WALLPAPERS.find((w) => w.id === appliedId) ?? WALLPAPERS[0],
    [appliedId]
  );

  const heroWallpaper = useMemo(
    () => WALLPAPERS.find((w) => w.isHeroPick) ?? WALLPAPERS[0],
    []
  );

  const sortWallpapers = useCallback(
    (list: WallpaperItem[]) => {
      const copy = [...list];
      if (sortBy === 'downloads') {
        return copy.sort((a, b) => b.downloadsNum - a.downloadsNum);
      }
      if (sortBy === 'rating') {
        return copy.sort((a, b) => b.rating - a.rating);
      }
      return copy;
    },
    [sortBy]
  );

  const exploreFilteredWallpapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = WALLPAPERS.filter((item) => {
      const matchesMood =
        activeMood === 'daily' || item.moods.includes(activeMood);
      const matchesPalette =
        activePalette === 'all' || item.palette === activePalette;
      const matchesLive = !liveOnly || item.isLive;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.palette.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesMood && matchesPalette && matchesLive && matchesQuery;
    });
    return sortWallpapers(list);
  }, [searchQuery, activeMood, activePalette, liveOnly, sortWallpapers]);

  const galleryFilteredWallpapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = WALLPAPERS.filter((item) => {
      const matchesCategory =
        galleryCategory === 'all' ||
        item.galleryCategories.includes(galleryCategory);
      const matchesLive = !liveOnly || item.isLive;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.palette.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesLive && matchesQuery;
    });
    return sortWallpapers(list);
  }, [searchQuery, galleryCategory, liveOnly, sortWallpapers]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists
          ? prev.filter((item) => item !== id)
          : [...prev, id].slice(0, 50);
        showToast(exists ? 'Removed from Loves' : '💖 Saved to Loves');
        void persistUserPrefs({ favorites: next });
        return next;
      });
    },
    [persistUserPrefs, showToast]
  );

  const handleApplyWallpaper = useCallback(
    (wallpaper: WallpaperItem) => {
      setAppliedId(wallpaper.id);
      showToast(`✨ Applied "${wallpaper.title}"`);
      void persistUserPrefs({ appliedWallpaperId: wallpaper.id });
    },
    [persistUserPrefs, showToast]
  );

  const handleDownloadWallpaper = useCallback(
    (wallpaper: WallpaperItem) => {
      const link = document.createElement('a');
      link.href = wallpaper.image;
      link.download = `${wallpaper.id}-pixora.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadsCount((c) => {
        const next = c + 1;
        void persistUserPrefs({ downloadsCount: next });
        return next;
      });
      showToast(`Saved "${wallpaper.shortTitle}" to downloads`);
    },
    [persistUserPrefs, showToast]
  );

  const handleVoicePrompt = useCallback(() => {
    const vibe = VOICE_VIBES[voiceIdxRef.current % VOICE_VIBES.length];
    voiceIdxRef.current += 1;
    setSearchQuery(vibe);
    showToast(`Showing "${vibe}" cozy vibes`);
  }, [showToast]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveMood('daily');
    setActivePalette('all');
    setGalleryCategory('all');
    setLiveOnly(false);
    setSortBy('trending');
  }, []);

  const handleReturnExplore = useCallback(() => {
    setActiveTab('explore');
    setExploreSubView('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTab = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await signOut(auth);
      setIsGuest(false);
      showToast('Signed out of Pixora');
    } catch {
      showToast('Unable to sign out right now');
    }
  }, [showToast]);

  const displayName = user?.displayName?.trim() || 'Ayla';
  const firstName = displayName.split(' ')[0] || 'Ayla';

  if (!authReady) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-3 p-6">
        <img
          src={BRAND_ASSETS.logo}
          alt="Pixora"
          className="w-14 h-14 rounded-2xl object-cover shadow-md animate-pulse"
          referrerPolicy="no-referrer"
        />
        <p className="font-quicksand text-[16px] font-bold text-primary">
          Loading Pixora...
        </p>
      </div>
    );
  }

  if (!user && !isGuest) {
    return (
      <LoginPage
        onContinueAsGuest={() => {
          setIsGuest(true);
          showToast('Browsing as Guest');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeTab={activeTab}
        exploreSubView={exploreSubView}
        userAvatar={user?.photoURL}
        userName={firstName}
        isAuthenticated={Boolean(user)}
        onSelectTab={handleSelectTab}
        onReturnExplore={handleReturnExplore}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLogin={() => setIsGuest(false)}
        hasNotification={eveningReminder}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto pt-20 pb-28 px-5">
        {activeTab === 'explore' && exploreSubView === 'explore' && (
          <ExploreView
            userName={firstName}
            wallpapers={exploreFilteredWallpapers}
            heroWallpaper={heroWallpaper}
            appliedWallpaper={appliedWallpaper}
            favorites={favorites}
            searchQuery={searchQuery}
            activeMood={activeMood}
            activePalette={activePalette}
            liveOnly={liveOnly}
            onSearchChange={setSearchQuery}
            onSelectMood={setActiveMood}
            onSelectPalette={setActivePalette}
            onOpenFilter={() => setIsFilterOpen(true)}
            onVoicePrompt={handleVoicePrompt}
            onToggleFavorite={handleToggleFavorite}
            onPreviewWallpaper={setPreviewWallpaper}
            onQuickApply={handleApplyWallpaper}
            onDownloadWallpaper={handleDownloadWallpaper}
            onOpenGallery={() => {
              setExploreSubView('gallery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetFilters={handleResetFilters}
          />
        )}

        {activeTab === 'explore' && exploreSubView === 'gallery' && (
          <GalleryView
            wallpapers={galleryFilteredWallpapers}
            allWallpapers={WALLPAPERS}
            favorites={favorites}
            searchQuery={searchQuery}
            activeCategory={galleryCategory}
            liveOnly={liveOnly}
            onSearchChange={setSearchQuery}
            onSelectCategory={setGalleryCategory}
            onOpenFilter={() => setIsFilterOpen(true)}
            onVoicePrompt={handleVoicePrompt}
            onToggleFavorite={handleToggleFavorite}
            onPreviewWallpaper={setPreviewWallpaper}
            onApplyWallpaper={handleApplyWallpaper}
            onResetFilters={handleResetFilters}
            onBackToExplore={handleReturnExplore}
          />
        )}

        {activeTab === 'moods' && (
          <MoodsView
            wallpapers={WALLPAPERS}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onPreviewWallpaper={setPreviewWallpaper}
            onApplyWallpaper={handleApplyWallpaper}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'auto-changer' && (
          <ShuffleView
            wallpapers={WALLPAPERS}
            appliedWallpaper={appliedWallpaper}
            autoShuffleEnabled={autoShuffleEnabled}
            shuffleSchedule={shuffleSchedule}
            onToggleAutoShuffle={() => {
              setAutoShuffleEnabled((v) => {
                const next = !v;
                showToast(
                  next ? 'Auto-shuffle enabled' : 'Auto-shuffle paused'
                );
                void persistUserPrefs({ autoShuffleEnabled: next });
                return next;
              });
            }}
            onChangeSchedule={(nextSchedule) => {
              setShuffleSchedule(nextSchedule);
              void persistUserPrefs({ shuffleSchedule: nextSchedule });
            }}
            onApplyWallpaper={handleApplyWallpaper}
            onPreviewWallpaper={setPreviewWallpaper}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'favorites' && (
          <LovesView
            wallpapers={WALLPAPERS}
            favorites={favorites}
            appliedWallpaper={appliedWallpaper}
            onToggleFavorite={handleToggleFavorite}
            onPreviewWallpaper={setPreviewWallpaper}
            onApplyWallpaper={handleApplyWallpaper}
            onDownloadWallpaper={handleDownloadWallpaper}
            onGoExplore={handleReturnExplore}
          />
        )}
      </main>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-200 px-4 py-2 rounded-full bg-inverse-surface text-inverse-on-surface font-quicksand text-[12px] font-bold shadow-xl flex items-center gap-2 whitespace-nowrap ${
          toastMessage
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <span
          className="material-symbols-outlined text-primary-container text-[18px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          auto_awesome
        </span>
        <span>{toastMessage ?? ''}</span>
      </div>

      <BottomNav
        activeTab={activeTab}
        exploreSubView={exploreSubView}
        favoritesCount={favorites.length}
        onSelectTab={handleSelectTab}
        onReturnExplore={handleReturnExplore}
      />

      <WallpaperPreviewModal
        wallpaper={previewWallpaper}
        isFavorite={
          previewWallpaper ? favorites.includes(previewWallpaper.id) : false
        }
        isApplied={
          previewWallpaper ? appliedWallpaper.id === previewWallpaper.id : false
        }
        onClose={() => setPreviewWallpaper(null)}
        onToggleFavorite={handleToggleFavorite}
        onApply={handleApplyWallpaper}
        onDownload={handleDownloadWallpaper}
        onShowToast={showToast}
      />

      <FilterModal
        isOpen={isFilterOpen}
        liveOnly={liveOnly}
        sortBy={sortBy}
        onChangeLiveOnly={setLiveOnly}
        onChangeSort={setSortBy}
        onReset={() => {
          handleResetFilters();
          showToast('Filters reset');
        }}
        onClose={() => setIsFilterOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        isAuthenticated={Boolean(user)}
        userName={firstName}
        userEmail={user?.email}
        userAvatar={user?.photoURL}
        appliedWallpaper={appliedWallpaper}
        favoritesCount={favorites.length}
        downloadsCount={downloadsCount}
        eveningReminder={eveningReminder}
        onToggleEveningReminder={() => {
          setEveningReminder((v) => {
            const next = !v;
            showToast(
              next
                ? '8 PM Sweet Pick reminder on'
                : '8 PM Sweet Pick reminder off'
            );
            void persistUserPrefs({ eveningReminder: next });
            return next;
          });
        }}
        onClose={() => setIsProfileOpen(false)}
        onNavigateTab={handleSelectTab}
        onPreviewApplied={() => setPreviewWallpaper(appliedWallpaper)}
        onSignOut={() => void handleSignOut()}
        onOpenLogin={() => setIsGuest(false)}
      />
    </div>
  );
}
