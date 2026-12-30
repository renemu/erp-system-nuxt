<script setup lang="ts">
import { Sun, Moon, ShieldCheck, BarChart3, Boxes, Star } from "lucide-vue-next";

const { isDark, toggleTheme } = useTheme();
const config = useRuntimeConfig();

const features = [
  { icon: Boxes, title: "Unified operations", text: "Inventory, sales, purchasing and finance in one place." },
  { icon: BarChart3, title: "Real-time insights", text: "Live dashboards and reports to make faster decisions." },
  { icon: ShieldCheck, title: "Enterprise security", text: "Role-based access, 2FA and full audit trail." },
];
</script>

<template>
  <div class="flex min-h-screen bg-white dark:bg-gray-950">
    <!-- Brand panel (desktop) -->
    <aside class="relative hidden w-[46%] max-w-2xl overflow-hidden bg-gradient-to-br from-primary-600 via-indigo-700 to-violet-800 p-12 text-white lg:flex lg:flex-col xl:p-16">
      <div class="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-32 -right-16 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div class="pointer-events-none absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />

      <NuxtLink to="/" class="relative flex items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg font-bold ring-1 ring-white/25 backdrop-blur">E</span>
        <span class="text-xl font-bold">{{ config.public.appName }}</span>
      </NuxtLink>

      <div class="relative my-auto py-12">
        <h2 class="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
          Run your entire business<br />from one dashboard.
        </h2>
        <p class="mt-4 max-w-md text-lg text-white/75">
          A modern ERP built for growing teams — fast, simple and secure.
        </p>
        <ul class="mt-10 space-y-5">
          <li v-for="f in features" :key="f.title" class="flex gap-4">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <component :is="f.icon" class="h-5 w-5" />
            </span>
            <div>
              <p class="font-semibold">{{ f.title }}</p>
              <p class="text-sm text-white/70">{{ f.text }}</p>
            </div>
          </li>
        </ul>
      </div>

      <figure class="relative rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
        <div class="flex gap-0.5 text-amber-300">
          <Star v-for="i in 5" :key="i" class="h-4 w-4 fill-current" />
        </div>
        <blockquote class="mt-3 text-sm text-white/90">
          “Since switching, our month-end closing went from 5 days to just 1. The team loves how easy it is.”
        </blockquote>
        <figcaption class="mt-4 flex items-center gap-3">
          <UiAvatar name="Dewi Lestari" size="sm" />
          <div class="text-sm">
            <p class="font-semibold">Dewi Lestari</p>
            <p class="text-white/60">CFO, PT. Sukses Selalu</p>
          </div>
        </figcaption>
      </figure>
    </aside>

    <!-- Form area -->
    <div class="relative flex flex-1 flex-col">
      <div class="flex items-center justify-between p-4 sm:p-6">
        <UiLogo class="lg:invisible" />
        <button
          class="rounded-xl border border-gray-200 p-2.5 text-gray-500 transition hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white"
          :aria-label="isDark ? 'Light mode' : 'Dark mode'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" class="h-5 w-5" />
          <Moon v-else class="h-5 w-5" />
        </button>
      </div>
      <div class="flex flex-1 items-center justify-center px-4 pb-10 sm:px-6">
        <div class="w-full max-w-[420px] animate-slide-up">
          <slot />
        </div>
      </div>
      <p class="pb-6 text-center text-xs text-gray-400">
        &copy; {{ new Date().getFullYear() }} {{ config.public.appName }}. All rights reserved.
      </p>
    </div>
  </div>
</template>
