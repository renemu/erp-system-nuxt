<script setup lang="ts">
import { ChevronDown, LogOut, X } from "lucide-vue-next";
import type { NavItem } from "~/utils/navigation";

const route = useRoute();
const { collapsed, mobileOpen, closeMobile } = useSidebar();
const { confirm } = useConfirm();

const isActive = (path?: string) => !!path && (path === "/" ? route.path === "/" : route.path.startsWith(path));
const isGroupActive = (item: NavItem) => item.children?.some((c) => isActive(c.path)) ?? false;

const expanded = ref<string[]>([]);

// Auto-expand the group that contains the current route
watch(
  () => route.path,
  () => {
    navigation.forEach((s) =>
      s.items.forEach((i) => {
        if (isGroupActive(i) && !expanded.value.includes(i.name)) expanded.value.push(i.name);
      }),
    );
    closeMobile();
  },
  { immediate: true },
);

const toggleGroup = (name: string) => {
  if (collapsed.value) {
    collapsed.value = false;
    if (!expanded.value.includes(name)) expanded.value.push(name);
    return;
  }
  expanded.value = expanded.value.includes(name)
    ? expanded.value.filter((n) => n !== name)
    : [...expanded.value, name];
};

/** Hide text labels only on desktop rail mode */
const hideOnRail = computed(() => (collapsed.value ? "lg:hidden" : ""));

const logout = async () => {
  const ok = await confirm({
    title: "Sign out?",
    message: "You will need to sign in again to access your workspace.",
    confirmText: "Sign out",
    variant: "warning",
  });
  if (ok) navigateTo("/auth/login");
};
</script>

<template>
  <!-- Mobile overlay -->
  <Transition enter-active-class="duration-200" enter-from-class="opacity-0" leave-active-class="duration-200" leave-to-class="opacity-0">
    <div v-if="mobileOpen" class="fixed inset-0 z-40 bg-gray-950/50 backdrop-blur-sm lg:hidden" @click="closeMobile" />
  </Transition>

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200/80 bg-white transition-[transform,width] duration-300 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:translate-x-0',
      mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
      collapsed ? 'lg:w-[76px]' : 'lg:w-72',
    ]"
    aria-label="Sidebar"
  >
    <!-- Brand -->
    <div :class="['flex h-16 shrink-0 items-center justify-between px-5', collapsed ? 'lg:justify-center lg:px-0' : '']">
      <UiLogo :class="collapsed ? 'lg:hidden' : ''" />
      <UiLogo v-if="collapsed" icon-only class="hidden lg:flex" />
      <button
        class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 lg:hidden"
        aria-label="Close sidebar"
        @click="closeMobile"
      >
        <X class="h-5 w-5" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="scrollbar-thin flex-1 space-y-6 overflow-y-auto overflow-x-hidden px-3 py-4">
      <div v-for="section in navigation" :key="section.title">
        <p
          :class="[
            'mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500',
            hideOnRail,
          ]"
        >
          {{ section.title }}
        </p>
        <div v-if="collapsed" class="mx-auto mb-2 hidden h-px w-8 bg-gray-200 dark:bg-gray-800 lg:block" />

        <ul class="space-y-1">
          <li v-for="item in section.items" :key="item.name">
            <!-- Single link -->
            <NuxtLink
              v-if="!item.children"
              :to="item.path!"
              :title="collapsed ? item.name : undefined"
              :class="[
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                collapsed ? 'lg:justify-center lg:px-0' : '',
                isActive(item.path)
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100',
              ]"
            >
              <span
                v-if="isActive(item.path)"
                class="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary-600 dark:bg-primary-400"
              />
              <component :is="item.icon" class="h-5 w-5 shrink-0" />
              <span :class="['flex-1 truncate', hideOnRail]">{{ item.name }}</span>
            </NuxtLink>

            <!-- Group -->
            <template v-else>
              <button
                type="button"
                :title="collapsed ? item.name : undefined"
                :aria-expanded="expanded.includes(item.name)"
                :class="[
                  'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  collapsed ? 'lg:justify-center lg:px-0' : '',
                  isGroupActive(item)
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100',
                  isGroupActive(item) && collapsed ? 'lg:bg-primary-50 lg:text-primary-700 dark:lg:bg-primary-500/10 dark:lg:text-primary-300' : '',
                ]"
                @click="toggleGroup(item.name)"
              >
                <component :is="item.icon" class="h-5 w-5 shrink-0" />
                <span :class="['flex-1 truncate text-left', hideOnRail]">{{ item.name }}</span>
                <span
                  v-if="item.badge"
                  :class="['rounded-full bg-primary-600 px-2 py-0.5 text-[10px] font-semibold text-white', hideOnRail]"
                >
                  {{ item.badge }}
                </span>
                <ChevronDown
                  :class="[
                    'h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200',
                    expanded.includes(item.name) ? 'rotate-180' : '',
                    hideOnRail,
                  ]"
                />
              </button>
              <div
                :class="[
                  'grid transition-[grid-template-rows] duration-300 ease-in-out',
                  expanded.includes(item.name) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  hideOnRail,
                ]"
              >
                <ul class="ml-[22px] overflow-hidden border-l border-gray-200 dark:border-gray-800">
                  <li v-for="child in item.children" :key="child.path" class="first:mt-1">
                    <NuxtLink
                      :to="child.path"
                      :class="[
                        'relative -ml-px flex items-center border-l py-2 pl-4 pr-3 text-sm transition-colors',
                        isActive(child.path)
                          ? 'border-primary-600 font-medium text-primary-700 dark:border-primary-400 dark:text-primary-300'
                          : 'border-transparent text-gray-500 hover:border-gray-400 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100',
                      ]"
                    >
                      {{ child.name }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </template>
          </li>
        </ul>
      </div>
    </nav>

    <!-- User card -->
    <div class="shrink-0 border-t border-gray-200/80 p-3 dark:border-gray-800">
      <div
        :class="[
          'flex items-center gap-3 rounded-xl bg-gray-50 p-2.5 dark:bg-gray-800/60',
          collapsed ? 'lg:justify-center lg:bg-transparent lg:p-0 dark:lg:bg-transparent' : '',
        ]"
      >
        <NuxtLink to="/profile" class="shrink-0" :title="currentUser.name">
          <UiAvatar :name="currentUser.name" size="sm" status="online" />
        </NuxtLink>
        <div :class="['min-w-0 flex-1', hideOnRail]">
          <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">{{ currentUser.name }}</p>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400">{{ currentUser.email }}</p>
        </div>
        <button
          :class="['rounded-lg p-2 text-gray-400 hover:bg-white hover:text-red-600 dark:hover:bg-gray-700', hideOnRail]"
          aria-label="Sign out"
          title="Sign out"
          @click="logout"
        >
          <LogOut class="h-4 w-4" />
        </button>
      </div>
    </div>
  </aside>
</template>
