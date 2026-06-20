import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const SECTION_IDS = [
  "hero",
  "problem",
  "solution",
  "demo",
  "markets",
  "workflows",
  "cta",
] as const;

type FullPageContextValue = {
  currentIndex: number;
  goToSection: (id: string) => void;
  goToIndex: (index: number) => void;
};

const FullPageContext = createContext<FullPageContextValue | null>(null);

export function useFullPageScroll() {
  const ctx = useContext(FullPageContext);
  if (!ctx) {
    throw new Error("useFullPageScroll must be used within FullPageScroll");
  }
  return ctx;
}

const TRANSITION_MS = 650;
const WHEEL_THRESHOLD = 40;
const SWIPE_THRESHOLD = 60;
const PAGE_ZOOM = 0.9;

export function FullPageScroll({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const animatingRef = useRef(false);
  const touchStartY = useRef(0);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const beginTransition = useCallback(() => {
    animatingRef.current = true;
    window.setTimeout(() => {
      animatingRef.current = false;
    }, TRANSITION_MS);
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      if (animatingRef.current) return;

      setCurrentIndex((prev) => {
        const next = Math.max(0, Math.min(SECTION_IDS.length - 1, index));
        if (next === prev) return prev;
        beginTransition();
        return next;
      });
    },
    [beginTransition],
  );

  const step = useCallback(
    (direction: 1 | -1) => {
      if (animatingRef.current) return;
      goToIndex(currentIndexRef.current + direction);
    },
    [goToIndex],
  );

  const goToSection = useCallback(
    (id: string) => {
      const index = SECTION_IDS.indexOf(id as (typeof SECTION_IDS)[number]);
      if (index >= 0) goToIndex(index);
    },
    [goToIndex],
  );

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (animatingRef.current) return;
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;

      step(event.deltaY > 0 ? 1 : -1);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0].clientY;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (animatingRef.current) return;

      const delta = touchStartY.current - event.changedTouches[0].clientY;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;

      step(delta > 0 ? 1 : -1);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (animatingRef.current) return;

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        step(-1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [step]);

  return (
    <FullPageContext.Provider value={{ currentIndex, goToSection, goToIndex }}>
      <div id="page-scroll" className="fixed inset-0 overflow-hidden">
        <div
          className="will-change-transform transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ transform: `translateY(calc(-${currentIndex} * 100svh / ${PAGE_ZOOM}))` }}
        >
          {children}
        </div>
      </div>
    </FullPageContext.Provider>
  );
}
