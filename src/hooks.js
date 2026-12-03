import { useEffect, useState } from "react";

export function useRotatingIndex(count, delay) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const sync = () => {
      clearInterval(timer);
      if (!reduced.matches && !document.hidden) {
        timer = setInterval(
          () => setActive((index) => (index + 1) % count),
          delay,
        );
      }
    };
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      clearInterval(timer);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [count, delay]);
  return active;
}

export function usePageMotion(progressRef) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () =>
      document.documentElement.classList.toggle(
        "motion-paused",
        reduced.matches || document.hidden,
      );
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    const targets = document.querySelectorAll(
      ".ambient-host, .hero-cycle",
    );
    const updateVisibility = (target, visible) => {
      if (target.classList.contains("ambient-host"))
        target.classList.toggle("ambient-in-view", visible);
      if (target.classList.contains("hero-cycle"))
        target.classList.toggle("cycle-offscreen", !visible);
    };
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) =>
              entries.forEach((entry) =>
                updateVisibility(entry.target, entry.isIntersecting),
              ),
            { rootMargin: "150px" },
          )
        : null;
    targets.forEach((target) =>
      observer ? observer.observe(target) : updateVisibility(target, true),
    );

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateProgress();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.classList.remove("motion-paused");
    };
  }, [progressRef]);
}
