export default defineNuxtPlugin((nuxtApp) => {
  const { mode, systemDark, apply } = useTheme();

  // Sync after mount so SSR markup and hydrated markup match
  nuxtApp.hook("app:mounted", () => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    systemDark.value = media.matches;
    mode.value = (localStorage.getItem("theme") as ThemeMode) || "system";
    apply();

    media.addEventListener("change", (e) => {
      systemDark.value = e.matches;
      apply();
    });
  });
});
