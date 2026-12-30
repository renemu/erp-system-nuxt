export type ThemeMode = "light" | "dark" | "system";

/**
 * Global theme state. Initialised on the client by `plugins/theme.client.ts`.
 */
export function useTheme() {
  const mode = useState<ThemeMode>("theme-mode", () => "system");
  const systemDark = useState<boolean>("theme-system-dark", () => false);

  const isDark = computed(
    () => mode.value === "dark" || (mode.value === "system" && systemDark.value),
  );

  const apply = () => {
    if (import.meta.client) {
      document.documentElement.classList.toggle("dark", isDark.value);
    }
  };

  const setTheme = (newMode: ThemeMode) => {
    mode.value = newMode;
    if (import.meta.client) localStorage.setItem("theme", newMode);
    apply();
  };

  const toggleTheme = () => setTheme(isDark.value ? "light" : "dark");

  return { mode, theme: mode, isDark, systemDark, setTheme, toggleTheme, apply };
}
