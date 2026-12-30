<script setup lang="ts">
import {
  Menu,
  Bell,
  Search,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  ShoppingCart,
  PackageX,
  CreditCard,
  UserPlus,
  CheckCheck,
  HelpCircle,
} from "lucide-vue-next";

const { collapsed, toggleCollapsed, openMobile } = useSidebar();
const { isDark, toggleTheme } = useTheme();
const { confirm } = useConfirm();
const searchOpen = useState("search-open", () => false);

const notifications = ref([
  { id: 1, icon: ShoppingCart, color: "bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400", title: "New order #ORD-1043", body: "PT. ABC Corp placed an order of Rp 5.500.000", time: "5 min ago", unread: true },
  { id: 2, icon: PackageX, color: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400", title: "Low stock alert", body: "Product A has only 4 units left", time: "1 hour ago", unread: true },
  { id: 3, icon: CreditCard, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400", title: "Payment confirmed", body: "Invoice INV-2201 has been paid", time: "2 hours ago", unread: false },
  { id: 4, icon: UserPlus, color: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400", title: "New employee", body: "Siti Rahma joined Finance department", time: "Yesterday", unread: false },
]);
const unread = computed(() => notifications.value.filter((n) => n.unread).length);
const markAllRead = () => notifications.value.forEach((n) => (n.unread = false));

const logout = async () => {
  const ok = await confirm({
    title: "Sign out?",
    message: "You will need to sign in again to access your workspace.",
    confirmText: "Sign out",
    variant: "warning",
  });
  if (ok) navigateTo("/auth/login");
};

const onKey = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchOpen.value = true;
  }
};
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));

const iconBtn =
  "relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white";
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-gray-200/80 bg-white/80 px-3 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/80 sm:px-4 lg:px-6"
  >
    <!-- Mobile: hamburger + logo -->
    <button :class="[iconBtn, 'lg:hidden']" aria-label="Open menu" @click="openMobile">
      <Menu class="h-5 w-5" />
    </button>
    <UiLogo size="sm" class="lg:hidden" />

    <!-- Desktop: collapse toggle -->
    <button
      :class="[iconBtn, 'hidden lg:inline-flex']"
      :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      @click="toggleCollapsed"
    >
      <PanelLeftOpen v-if="collapsed" class="h-5 w-5" />
      <PanelLeftClose v-else class="h-5 w-5" />
    </button>

    <!-- Search trigger -->
    <button
      class="ml-1 hidden h-10 w-full max-w-sm items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-400 transition hover:border-gray-300 hover:bg-white dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700 md:flex"
      @click="searchOpen = true"
    >
      <Search class="h-4 w-4" />
      <span class="flex-1 text-left">Search menu, pages…</span>
      <kbd class="rounded-md border border-gray-200 bg-white px-1.5 py-0.5 font-sans text-[11px] font-medium text-gray-500 dark:border-gray-700 dark:bg-gray-800">⌘K</kbd>
    </button>

    <div class="ml-auto flex items-center gap-1">
      <button :class="[iconBtn, 'md:hidden']" aria-label="Search" @click="searchOpen = true">
        <Search class="h-5 w-5" />
      </button>

      <button :class="iconBtn" :aria-label="isDark ? 'Light mode' : 'Dark mode'" @click="toggleTheme">
        <Transition mode="out-in" enter-active-class="duration-200" enter-from-class="rotate-90 opacity-0" leave-active-class="duration-150" leave-to-class="-rotate-90 opacity-0">
          <Sun v-if="isDark" class="h-5 w-5" />
          <Moon v-else class="h-5 w-5" />
        </Transition>
      </button>

      <!-- Notifications -->
      <UiDropdown width="w-[22rem]">
        <template #trigger="{ toggle }">
          <button :class="iconBtn" aria-label="Notifications" @click="toggle">
            <Bell class="h-5 w-5" />
            <span v-if="unread" class="absolute right-2 top-2 flex h-2.5 w-2.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-950" />
            </span>
          </button>
        </template>
        <div class="flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-gray-800">
          <div class="flex items-center gap-2">
            <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
            <UiBadge v-if="unread" variant="primary">{{ unread }} new</UiBadge>
          </div>
          <button class="flex items-center gap-1 text-xs font-medium text-primary-600 hover:underline dark:text-primary-400" @click="markAllRead">
            <CheckCheck class="h-3.5 w-3.5" /> Mark all read
          </button>
        </div>
        <ul class="scrollbar-thin max-h-80 divide-y divide-gray-100 overflow-y-auto dark:divide-gray-800">
          <li
            v-for="n in notifications"
            :key="n.id"
            :class="['flex cursor-pointer gap-3 px-4 py-3 transition hover:bg-gray-50 dark:hover:bg-gray-800/60', n.unread ? 'bg-primary-50/40 dark:bg-primary-500/5' : '']"
            @click="n.unread = false"
          >
            <span :class="['flex h-9 w-9 shrink-0 items-center justify-center rounded-full', n.color]">
              <component :is="n.icon" class="h-4 w-4" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-gray-900 dark:text-white">{{ n.title }}</p>
              <p class="truncate text-xs text-gray-500 dark:text-gray-400">{{ n.body }}</p>
              <p class="mt-1 text-[11px] text-gray-400">{{ n.time }}</p>
            </div>
            <span v-if="n.unread" class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
          </li>
        </ul>
        <NuxtLink to="/notifications" class="block border-t border-gray-100 py-2.5 text-center text-sm font-medium text-primary-600 hover:bg-gray-50 dark:border-gray-800 dark:text-primary-400 dark:hover:bg-gray-800/60">
          View all notifications
        </NuxtLink>
      </UiDropdown>

      <!-- Profile -->
      <UiDropdown width="w-64">
        <template #trigger="{ toggle, open }">
          <button class="ml-1 flex items-center gap-2 rounded-xl p-1 transition hover:bg-gray-100 dark:hover:bg-gray-800 sm:pr-2" aria-label="Account menu" @click="toggle">
            <UiAvatar :name="currentUser.name" size="sm" status="online" />
            <div class="hidden text-left leading-tight xl:block">
              <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ currentUser.name }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ currentUser.role }}</p>
            </div>
            <ChevronDown :class="['hidden h-4 w-4 text-gray-400 transition sm:block', open ? 'rotate-180' : '']" />
          </button>
        </template>
        <template #default="{ close }">
          <div class="flex items-center gap-3 border-b border-gray-100 p-4 dark:border-gray-800">
            <UiAvatar :name="currentUser.name" />
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">{{ currentUser.name }}</p>
              <p class="truncate text-xs text-gray-500 dark:text-gray-400">{{ currentUser.email }}</p>
            </div>
          </div>
          <div class="p-1.5">
            <NuxtLink to="/profile" class="menu-item" @click="close"><User class="h-4 w-4" /> My Profile</NuxtLink>
            <NuxtLink to="/settings" class="menu-item" @click="close"><Settings class="h-4 w-4" /> Settings</NuxtLink>
            <NuxtLink to="/help" class="menu-item" @click="close"><HelpCircle class="h-4 w-4" /> Help Center</NuxtLink>
          </div>
          <div class="border-t border-gray-100 p-1.5 dark:border-gray-800">
            <button class="menu-item w-full !text-red-600 hover:!bg-red-50 dark:!text-red-400 dark:hover:!bg-red-500/10" @click="close(); logout()">
              <LogOut class="h-4 w-4" /> Sign out
            </button>
          </div>
        </template>
      </UiDropdown>
    </div>
  </header>
</template>

<style scoped>
.menu-item {
  @apply flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800;
}
</style>
