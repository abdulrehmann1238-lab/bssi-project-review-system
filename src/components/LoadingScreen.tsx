import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    const frame = requestAnimationFrame(() => {
      setProgress(100);
    });

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1450);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 1850);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F4EF] px-6 transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading BSSI"
    >
      <div className="flex flex-col items-center text-center max-w-md">
        <span className="h-[1px] w-10 bg-[#B68D66] mb-6 block" />
        <h1 className="font-serif-display text-5xl sm:text-6xl tracking-tight text-[#26352F] mb-3">
          BSSI
        </h1>
        <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#777B75] mb-8">
          A closer look at every completed project.
        </p>

        {/* Subtle horizontal progress line */}
        <div className="w-48 h-[1.5px] bg-[#E9E6DE] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#26352F] transition-all duration-[1350ms] ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
