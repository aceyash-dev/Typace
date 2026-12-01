import { useEffect, useRef, useState } from "react";
import { familyFor, loadFontFace, usableFont } from "../lib/fonts.js";

/**
 * Loads a specimen's font face once its element is within PREFETCH_MARGIN of the
 * viewport (loadFontFace caches one promise per family) and reports one status:
 *   "loading"     - not loaded yet (deferred, or in flight)
 *   "ready"       - the face is available
 *   "failed"      - the load failed, was rejected, or exceeded LOAD_TIMEOUT_MS
 *   "unavailable" - the record has no usable font file, so nothing will load
 */
const PREFETCH_MARGIN = "180px";
const LOAD_TIMEOUT_MS = 15000;

export default function useVisibleFont(font) {
  const ref = useRef(null);
  const fontRef = useRef(font);
  fontRef.current = font;
  // Key on the family, not object identity: the grid rebuilds identical font
  // objects on every search/filter pass and that must not reset the status.
  const usable = usableFont(font);
  const family = usable ? familyFor(font) : "";
  const [status, setStatus] = useState(usable ? "loading" : "unavailable");

  useEffect(() => {
    if (!family) { setStatus("unavailable"); return undefined; }
    if (!ref.current) return undefined;
    setStatus("loading");
    let cancelled = false;
    let intersectionObserver;

    const startLoad = () => {
      let timer;
      const timeout = new Promise((resolve) => { timer = setTimeout(() => resolve(false), LOAD_TIMEOUT_MS); });
      Promise.race([loadFontFace(fontRef.current), timeout])
        .catch(() => false)
        .then((result) => { if (!cancelled) setStatus(result ? "ready" : "failed"); })
        .finally(() => clearTimeout(timer));
    };

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          intersectionObserver.disconnect();
          startLoad();
        }
      }, { rootMargin: PREFETCH_MARGIN });
      intersectionObserver.observe(ref.current);
    } else {
      startLoad();
    }

    return () => {
      cancelled = true;
      intersectionObserver?.disconnect();
    };
  }, [family]);

  return { ref, status };
}
