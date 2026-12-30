<script setup lang="ts">
import { Github } from "lucide-vue-next";

const config = useRuntimeConfig();
const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-gray-200/80 px-4 py-5 dark:border-gray-800 sm:px-6 lg:px-8">
    <div class="flex flex-col items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400 md:flex-row">
      <p>&copy; {{ year }} {{ config.public.appName }}. All rights reserved.</p>
      <div class="flex items-center gap-5">
        <NuxtLink to="/privacy" class="hover:text-gray-900 dark:hover:text-white">Privacy</NuxtLink>
        <NuxtLink to="/terms" class="hover:text-gray-900 dark:hover:text-white">Terms</NuxtLink>
        <NuxtLink to="/help" class="hover:text-gray-900 dark:hover:text-white">Help</NuxtLink>
        <a
          href="https://github.com/renemu"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-1.5 hover:text-gray-900 dark:hover:text-white"
        >
          <Github class="h-4 w-4" /> RENEMU
        </a>
        <span class="rounded-md bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-gray-800">v1.0.0</span>
      </div>
    </div>
  </footer>
</template>
