export function useSidebar() {
  /** Desktop: icon-only rail */
  const collapsed = useState<boolean>("sidebar-collapsed", () => false);
  /** Mobile: off-canvas drawer */
  const mobileOpen = useState<boolean>("sidebar-mobile-open", () => false);

  return {
    collapsed,
    mobileOpen,
    toggleCollapsed: () => (collapsed.value = !collapsed.value),
    openMobile: () => (mobileOpen.value = true),
    closeMobile: () => (mobileOpen.value = false),
  };
}
