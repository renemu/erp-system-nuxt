<script setup lang="ts">
import { ChevronRight, Home } from "lucide-vue-next";

defineProps<{
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
}>();
</script>

<template>
  <div class="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
    <div class="min-w-0">
      <nav v-if="breadcrumbs?.length" aria-label="Breadcrumb" class="mb-2 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
        <NuxtLink to="/" class="hover:text-gray-700 dark:hover:text-gray-200"><Home class="h-3.5 w-3.5" /></NuxtLink>
        <template v-for="b in breadcrumbs" :key="b.label">
          <ChevronRight class="h-3 w-3" />
          <NuxtLink v-if="b.to" :to="b.to" class="hover:text-gray-700 dark:hover:text-gray-200">{{ b.label }}</NuxtLink>
          <span v-else class="font-medium text-gray-700 dark:text-gray-300">{{ b.label }}</span>
        </template>
      </nav>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-[28px]">{{ title }}</h1>
      <p v-if="description" class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
