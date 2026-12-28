import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LOADER_STORAGE_KEY = 'tse_loader_seen';

function shouldShowLoader(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(LOADER_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

const AppLoader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => shouldShowLoader());

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
    setVisible(false);
  }, []);

  const replay = useCallback(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let finishTimer: number | undefined;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'tse-loader-done') {
        finishTimer = window.setTimeout(dismiss, 280);
      }
    };

    window.addEventListener('message', handleMessage);

    // Safety fallback so the app is never blocked if artwork stalls.
    const safetyTimer = window.setTimeout(dismiss, 8500);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(safetyTimer);
      if (finishTimer !== undefined) window.clearTimeout(finishTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, dismiss]);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="tse-app-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f7f6f2] px-4 py-6"
            role="status"
            aria-live="polite"
            aria-label="Loading The School of Excellence"
          >
            <div className="relative aspect-square w-[min(56vw,36svh,240px)] overflow-hidden">
              <iframe
                src="/loader/tse-wolf-loader.html?clean=1&embed=1"
                title="The School of Excellence animated wolf loader"
                className="h-full w-full border-0 bg-transparent"
                tabIndex={-1}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!visible && (
        <button
          type="button"
          onClick={replay}
          className="fixed bottom-20 left-4 z-40 rounded-full border border-navy/20 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-navy shadow-md backdrop-blur-sm transition-colors hover:bg-navy hover:text-white sm:bottom-5 sm:left-5"
        >
          Loader
        </button>
      )}
    </>
  );
};

export default AppLoader;
