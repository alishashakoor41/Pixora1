import React, { useMemo, useState } from 'react';
import { EXPLORE_MOOD_CHIPS } from '../data/wallpapers';
import { MoodChipId, WallpaperItem } from '../types/wallpaper';
import { WallpaperImage } from './WallpaperImage';

interface ShuffleViewProps {
  wallpapers: WallpaperItem[];
  appliedWallpaper: WallpaperItem;
  autoShuffleEnabled: boolean;
  shuffleSchedule: string;
  onToggleAutoShuffle: () => void;
  onChangeSchedule: (schedule: string) => void;
  onApplyWallpaper: (wallpaper: WallpaperItem) => void;
  onPreviewWallpaper: (wallpaper: WallpaperItem) => void;
  onShowToast: (msg: string) => void;
}

const SCHEDULES = [
  { id: 'hourly', label: 'Every Hour', desc: 'Fresh pastel surprise hourly' },
  { id: 'sunrise-sunset', label: 'Morning & Dusk', desc: '8 AM bright · 8 PM cozy' },
  { id: 'daily-8pm', label: 'Daily at 8 PM', desc: 'Matches your evening drop' },
];

export const ShuffleView: React.FC<ShuffleViewProps> = ({
  wallpapers,
  appliedWallpaper,
  autoShuffleEnabled,
  shuffleSchedule,
  onToggleAutoShuffle,
  onChangeSchedule,
  onApplyWallpaper,
  onPreviewWallpaper,
  onShowToast,
}) => {
  const [selectedPoolMoods, setSelectedPoolMoods] = useState<MoodChipId[]>([
    'kawaii',
    'dreamy-sky',
    'cozy',
  ]);
  const [shuffledId, setShuffledId] = useState<string>(appliedWallpaper.id);
  const [isSpinning, setIsSpinning] = useState(false);

  const pool = useMemo(() => {
    const filtered = wallpapers.filter((w) =>
      w.moods.some((m) => selectedPoolMoods.includes(m))
    );
    return filtered.length > 0 ? filtered : wallpapers;
  }, [wallpapers, selectedPoolMoods]);

  const currentPick =
    wallpapers.find((w) => w.id === shuffledId) ?? pool[0] ?? wallpapers[0];

  const handleToggleMood = (id: MoodChipId) => {
    setSelectedPoolMoods((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) {
          onShowToast('Keep at least one mood in your shuffle pool');
          return prev;
        }
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleShuffleNow = () => {
    setIsSpinning(true);
    const candidates = pool.filter((w) => w.id !== currentPick.id);
    const nextPool = candidates.length > 0 ? candidates : pool;
    const next = nextPool[Math.floor(Math.random() * nextPool.length)];
    setShuffledId(next.id);
    onShowToast(`✨ Shuffled to "${next.title}"`);
    setTimeout(() => setIsSpinning(false), 260);
  };

  return (
    <div className="flex flex-col w-full gap-5 pb-6">
      <section className="flex flex-col gap-1 pt-1">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-quicksand text-[22px] sm:text-[26px] font-semibold text-on-surface">
            Auto-Shuffle Studio ✨
          </h1>
          <button
            type="button"
            role="switch"
            aria-checked={autoShuffleEnabled}
            onClick={onToggleAutoShuffle}
            className={`px-3 py-1.5 rounded-full font-quicksand text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              autoShuffleEnabled
                ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                : 'bg-surface-container text-on-surface-variant'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                autoShuffleEnabled ? 'bg-tertiary' : 'bg-outline'
              }`}
            />
            <span>{autoShuffleEnabled ? 'Auto On' : 'Auto Off'}</span>
          </button>
        </div>
        <p className="font-nunito text-[14px] text-on-surface-variant">
          Rotate dreamy wallpapers automatically from your favorite cozy moods
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Shuffled Preview Card */}
        <div className="lg:col-span-6 bg-surface-container-lowest rounded-3xl p-4 sm:p-5 shadow-[0_12px_28px_rgba(184,169,227,0.22)] flex flex-col sm:flex-row items-center gap-5">
          <div
            onClick={() => onPreviewWallpaper(currentPick)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPreviewWallpaper(currentPick);
              }
            }}
            className={`w-44 aspect-[9/14] rounded-3xl overflow-hidden shadow-md shrink-0 cursor-pointer transition-transform duration-200 ${
              isSpinning ? 'scale-95 opacity-80' : 'scale-100 opacity-100'
            }`}
          >
            <WallpaperImage
              src={currentPick.image}
              alt={currentPick.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 flex flex-col gap-3 text-center sm:text-left w-full">
            <div>
              <span className="font-quicksand text-[11px] font-bold text-secondary bg-secondary-fixed/70 px-2.5 py-0.5 rounded-full">
                {currentPick.categoryEmoji} {currentPick.categoryLabel}
              </span>
              <h2 className="font-quicksand text-[20px] font-bold text-on-surface mt-2">
                {currentPick.title}
              </h2>
              <p className="font-nunito text-[13px] text-on-surface-variant mt-0.5">
                {currentPick.creator} · {currentPick.resolution}
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={handleShuffleNow}
                className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary font-quicksand text-[13px] font-bold shadow-[0_4px_14px_rgba(147,70,86,0.32)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  magic_button
                </span>
                <span>Shuffle New Vibe</span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onPreviewWallpaper(currentPick)}
                  className="py-2 px-3 rounded-full bg-surface-container text-on-surface font-quicksand text-[12px] font-bold hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => onApplyWallpaper(currentPick)}
                  className="py-2 px-3 rounded-full bg-primary-fixed text-on-primary-fixed font-quicksand text-[12px] font-bold hover:bg-primary-container/60 transition-colors cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Rotation Schedule & Mood Pool */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-surface-container-low rounded-3xl p-4 flex flex-col gap-3">
            <h3 className="font-quicksand text-[15px] font-bold text-on-surface">
              Rotation Schedule
            </h3>
            <div className="flex flex-col gap-2">
              {SCHEDULES.map((sched) => {
                const isSelected = shuffleSchedule === sched.id;
                return (
                  <button
                    key={sched.id}
                    type="button"
                    onClick={() => {
                      onChangeSchedule(sched.id);
                      onShowToast(`Schedule set to ${sched.label}`);
                    }}
                    className={`w-full p-3 rounded-2xl flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-surface-container-lowest ring-2 ring-primary shadow-sm'
                        : 'bg-surface-container-lowest/70 hover:bg-surface-container-lowest'
                    }`}
                  >
                    <div>
                      <p className="font-quicksand text-[13px] font-bold text-on-surface">
                        {sched.label}
                      </p>
                      <p className="font-nunito text-[12px] text-on-surface-variant">
                        {sched.desc}
                      </p>
                    </div>
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isSelected ? 'text-primary' : 'text-outline-variant'
                      }`}
                      style={
                        isSelected
                          ? { fontVariationSettings: "'FILL' 1" }
                          : undefined
                      }
                    >
                      {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-3xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-quicksand text-[15px] font-bold text-on-surface">
                Moods in Shuffle Pool
              </h3>
              <span className="font-quicksand text-[11px] font-bold text-on-surface-variant tabular-nums">
                {pool.length} matching
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {EXPLORE_MOOD_CHIPS.filter((c) => c.id !== 'daily').map((chip) => {
                const included = selectedPoolMoods.includes(chip.id);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handleToggleMood(chip.id)}
                    className={`px-3.5 py-2 rounded-full font-quicksand text-[12px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      included
                        ? 'bg-secondary-container text-on-secondary-container shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface-variant'
                    }`}
                  >
                    <span>{chip.emoji}</span>
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
