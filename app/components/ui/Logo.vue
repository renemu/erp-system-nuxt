<script setup lang="ts">
withDefaults(defineProps<{ size?: "sm" | "md"; iconOnly?: boolean }>(), { size: "md" });
const config = useRuntimeConfig();
</script>

<template>
  <NuxtLink to="/" class="flex min-w-0 items-center gap-2.5">
    <span
      :class="[
        'flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 font-bold text-white shadow-glow',
        size === 'sm' ? 'h-8 w-8 text-sm' : 'h-9 w-9 text-base',
      ]"
    >
      E
    </span>
    <span
      v-if="!iconOnly"
      class="truncate text-lg font-bold tracking-tight text-gray-900 dark:text-white"
    >
      {{ config.public.appName }}
    </span>
  </NuxtLink>
</template>
