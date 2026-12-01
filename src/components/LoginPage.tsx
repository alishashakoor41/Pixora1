import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { BRAND_ASSETS, WALLPAPERS } from '../data/wallpapers';
import { auth, googleProvider } from '../lib/firebase';
import { WallpaperImage } from './WallpaperImage';

interface LoginPageProps {
  onContinueAsGuest: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onContinueAsGuest }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const featuredSlides = WALLPAPERS.slice(0, 3);

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to sign in right now. Please try again.';
      if (msg.includes('popup-closed-by-user')) {
        setErrorMessage('Sign-in popup was closed before completing.');
      } else if (msg.includes('popup-blocked')) {
        setErrorMessage(
          'Your browser blocked the sign-in popup. Please allow popups for this site and try again.'
        );
      } else {
        setErrorMessage(msg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col justify-center px-5 py-8 sm:py-12">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Visual Showcase Panel */}
        <div className="lg:col-span-7 bg-surface-container-low rounded-[2rem] p-5 sm:p-7 shadow-[0_16px_40px_rgba(220,195,205,0.32)] flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND_ASSETS.logo}
                alt="Pixora"
                className="w-9 h-9 rounded-xl object-cover shadow-xs"
                referrerPolicy="no-referrer"
              />
              <div className="flex items-center gap-1">
                <span className="font-quicksand text-[20px] font-bold text-primary tracking-tight">
                  Pixora
                </span>
                <span
                  className="material-symbols-outlined text-primary-container text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-quicksand text-[11px] font-bold">
              12 Fresh Drops Daily
            </span>
          </div>

          {/* 3-Card Cozy Wallpaper Fan */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 items-end py-2">
            {featuredSlides.map((item, idx) => (
              <div
                key={item.id}
                className={`relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_28px_rgba(184,169,227,0.28)] ${
                  idx === 1 ? 'aspect-[9/15]' : 'aspect-[9/13] opacity-95'
                }`}
              >
                <WallpaperImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/75 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 inset-x-2.5">
                  <p className="font-quicksand text-[11px] sm:text-[12px] font-bold text-inverse-on-surface truncate">
                    {item.shortTitle}
                  </p>
                  <p className="font-nunito text-[10px] text-inverse-on-surface/80 truncate">
                    {item.creator}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 text-on-surface-variant">
            <p className="font-nunito text-[13px]">
              Pastel clouds, kawaii friends, and cozy lo-fi rooms in 4K.
            </p>
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#ffb2be]" />
              <span className="w-3 h-3 rounded-full bg-[#d3c3ff]" />
              <span className="w-3 h-3 rounded-full bg-[#acf0db]" />
              <span className="w-3 h-3 rounded-full bg-[#ffd9b8]" />
            </div>
          </div>
        </div>

        {/* Right Sign-In Card */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-[2rem] p-6 sm:p-8 shadow-[0_16px_40px_rgba(220,195,205,0.32)] flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="self-start px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-quicksand text-[11px] font-bold">
              Personal Screen Studio
            </span>
            <h1 className="font-quicksand text-[28px] sm:text-[32px] leading-[1.2] font-bold text-on-surface text-balance">
              Sign in to your cozy wallpaper collection
            </h1>
            <p className="font-nunito text-[14px] leading-relaxed text-on-surface-variant">
              Keep your saved Loves, active screen wallpaper, and 8 PM Sweet Pick shuffle preferences synced everywhere.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-2xl bg-error-container text-on-error-container px-4 py-3 font-nunito text-[13px] flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">
                  error
                </span>
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full min-h-[48px] px-5 py-3 rounded-full bg-primary text-on-primary font-quicksand text-[15px] font-bold shadow-[0_8px_20px_rgba(147,70,86,0.32)] hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-on-primary/40 border-t-on-primary animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5 shrink-0 bg-white rounded-full p-0.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onContinueAsGuest}
              disabled={isLoading}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-primary-fixed/30 font-quicksand text-[13px] font-bold transition-colors cursor-pointer"
            >
              Browse as Guest
            </button>
          </div>

          <div className="border-t border-outline-variant/25 pt-4 flex items-center justify-between text-[12px] font-nunito text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-tertiary text-[16px]">
                verified_user
              </span>
              Private per-user sync
            </span>
            <span>4K Pastel Library</span>
          </div>
        </div>
      </div>
    </div>
  );
};
