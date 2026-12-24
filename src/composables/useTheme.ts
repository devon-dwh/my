import { ref } from "vue";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "devon-theme";

const resolveInitialTheme = (): ThemeMode => {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "dark" || attr === "light") return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
};

const theme = ref<ThemeMode>(resolveInitialTheme());

const applyTheme = (next: ThemeMode) => {
  theme.value = next;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#08090b" : "#f7f7f8");
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
};

export function useTheme() {
  const toggleTheme = (event?: MouseEvent) => {
    const next: ThemeMode = theme.value === "dark" ? "light" : "dark";
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reduced) {
      applyTheme(next);
      return;
    }

    let x = window.innerWidth - 36;
    let y = 32;
    if (event) {
      if (event.clientX || event.clientY) {
        x = event.clientX;
        y = event.clientY;
      } else if (event.currentTarget instanceof HTMLElement) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      applyTheme(next);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 720,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    }).catch(() => {
      // Fallback if transition is aborted
    });
  };

  return {
    theme,
    setTheme: applyTheme,
    toggleTheme,
  };
}
