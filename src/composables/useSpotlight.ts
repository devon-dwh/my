let scrolling = false;
let scrollTimer = 0;

if (typeof window !== "undefined") {
  window.addEventListener(
    "scroll",
    () => {
      scrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
      }, 120);
    },
    { passive: true },
  );
}

const pendingFrames = new WeakMap<HTMLElement, number>();

export function onSpotlightMove(event: PointerEvent) {
  if (scrolling) return;
  const el = event.currentTarget as HTMLElement | null;
  if (!el || pendingFrames.has(el)) return;

  const clientX = event.clientX;
  const clientY = event.clientY;
  const raf = requestAnimationFrame(() => {
    pendingFrames.delete(el);
    if (scrolling) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(clientY - rect.top).toFixed(1)}px`);
  });
  pendingFrames.set(el, raf);
}

export function onTiltMove(event: PointerEvent) {
  if (scrolling) return;
  const el = event.currentTarget as HTMLElement | null;
  if (!el || pendingFrames.has(el)) return;

  const clientX = event.clientX;
  const clientY = event.clientY;
  const raf = requestAnimationFrame(() => {
    pendingFrames.delete(el);
    if (scrolling) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-ny * 3.6).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(nx * 3.6).toFixed(2)}deg`);
  });
  pendingFrames.set(el, raf);
}

export function onTiltLeave(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement | null;
  if (!el) return;
  const pending = pendingFrames.get(el);
  if (pending !== undefined) {
    cancelAnimationFrame(pending);
    pendingFrames.delete(el);
  }
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
