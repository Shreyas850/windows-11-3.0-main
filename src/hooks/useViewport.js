import { useEffect, useMemo, useState } from "react";

export const TASKBAR_HEIGHT = 64;

const getViewport = () => ({
  width: typeof window === "undefined" ? 1280 : window.innerWidth,
  height: typeof window === "undefined" ? 800 : window.innerHeight,
});

/**
 * Tracks the browser viewport so window bounds stay correct after a resize.
 */
export function useViewport() {
  const [viewport, setViewport] = useState(getViewport);

  useEffect(() => {
    let frame = null;

    const handleResize = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        setViewport(getViewport());
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return viewport;
}

/**
 * Drag constraints for a draggable window of `width` x `height` pixels.
 * Keeps the title bar reachable and the window above the taskbar.
 */
export function useDragBounds(width, height) {
  const { width: viewportWidth, height: viewportHeight } = useViewport();

  return useMemo(
    () => ({
      left: 0,
      top: 0,
      right: Math.max(0, viewportWidth - width - 8),
      bottom: Math.max(0, viewportHeight - height - TASKBAR_HEIGHT),
    }),
    [viewportWidth, viewportHeight, width, height]
  );
}
