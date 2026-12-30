<script setup lang="ts">
import { LayoutDashboard, Package, ShoppingCart, UserCircle, Menu } from "lucide-vue-next";

const route = useRoute();
const { openMobile } = useSidebar();

const items = [
  { name: "Home", icon: LayoutDashboard, path: "/" },
  { name: "Inventory", icon: Package, path: "/inventory" },
  { name: "Sales", icon: ShoppingCart, path: "/sales" },
  { name: "Profile", icon: UserCircle, path: "/profile" },
];

const isActive = (p: string) => (p === "/" ? route.path === "/" : route.path.startsWith(p));
const linkTo = (p: string) => (p === "/inventory" ? "/inventory/products" : p === "/sales" ? "/sales/orders" : p);
</script>

<template>
  <nav
    class="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-gray-200/80 bg-white/90 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/90 lg:hidden"
    aria-label="Bottom navigation"
  >
    <ul class="mx-auto grid h-16 max-w-md grid-cols-5">
      <li v-for="item in items" :key="item.name">
        <NuxtLink
          :to="linkTo(item.path)"
          :class="[
            'flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition',
            isActive(item.path) ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400',
          ]"
        >
          <span :class="['flex h-7 w-12 items-center justify-center rounded-full transition', isActive(item.path) ? 'bg-primary-50 dark:bg-primary-500/15' : '']">
            <component :is="item.icon" class="h-5 w-5" />
          </span>
          {{ item.name }}
        </NuxtLink>
      </li>
      <li>
        <button class="flex h-full w-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400" @click="openMobile">
          <span class="flex h-7 w-12 items-center justify-center"><Menu class="h-5 w-5" /></span>
          Menu
        </button>
      </li>
    </ul>
  </nav>
</template>
