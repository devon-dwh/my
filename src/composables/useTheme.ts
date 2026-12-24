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
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0E0E0D" : "#F8F7F4");
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
};

export function useTheme() {
  const toggleTheme = () => {
    applyTheme(theme.value === "dark" ? "light" : "dark");
  };

  return {
    theme,
    setTheme: applyTheme,
    toggleTheme,
  };
}
