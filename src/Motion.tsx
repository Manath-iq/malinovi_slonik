import { useEffect, useRef } from "react";

export function useScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(":focus-within")) target.classList.add("arrived");
      }
    });
    document
      .querySelectorAll(
        ".grid article, #ideas, #builder h2, #about, #faq h2, footer h2",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Coordinates are relative to the width of the illustration.
const jets = [
  [-0.22, 0.29, "#ffce26"],
  [-0.15, 0.35, "#a380ff"],
  [-0.09, 0.27, "#fff"],
  [-0.06, 0.4, "#ffce26"],
  [0.01, 0.31, "#ff609a"],
  [0.05, 0.38, "#6839df"],
  [0.1, 0.26, "#ffce26"],
  [0.13, 0.33, "#fff"],
  [0.09, 0.19, "#9868ff"],
  [-0.16, 0.22, "#ff609a"],
  [-0.025, 0.235, "#ffce26"],
] as const;

function puff(button: HTMLButtonElement) {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !button.animate ||
    button.getAnimations({ subtree: true }).length
  )
    return;
  const width = button.parentElement!.clientWidth;
  jets.forEach(([x, height], index) => {
    const piece = button.children[index];
    // Sample the arc so gravity slows each piece near its high point.
    const frames = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30;
      const y = height * (2.65 * t * t - 3.25 * t);
      return {
        transform:
          "translate(" +
          x * width * t * (x < 0 ? 1.65 : 1.25) +
          "px," +
          y * width +
          "px) rotate(" +
          (index % 2 ? 1 : -1) * (320 + index * 23) * t +
          "deg)",
        opacity: Math.min(1, t * 10, (1 - t) * 4),
      };
    });
    piece.animate(frames, {
      duration: 900 + (index % 3) * 80,
      delay: (index % 4) * 30,
    });
  });
}

export function Confetti() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = ref.current!;
    if (!("IntersectionObserver" in window)) return;
    let timer: number;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (!entry.isIntersecting) return;
      timer = window.setTimeout(() => {
        observer.disconnect();
        puff(button);
      }, 500);
    });
    const image = button.parentElement!.querySelector("img")!;
    let active = true;
    image
      .decode()
      .then(() => {
        if (active) observer.observe(button);
      })
      .catch(() => {});
    return () => {
      active = false;
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);
  return (
    <button
      ref={ref}
      className="confetti"
      aria-label="Выпустить конфетти"
      onClick={(e) => puff(e.currentTarget)}
    >
      {jets.map(([, , color], i) => (
        <i key={i} style={{ backgroundColor: color }} />
      ))}
    </button>
  );
}
