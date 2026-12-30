<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    /** Remove body padding (e.g. for tables) */
    flush?: boolean;
  }>(),
  { flush: false },
);
</script>

<template>
  <section class="card overflow-hidden">
    <header
      v-if="title || $slots.header || $slots.actions"
      class="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 dark:border-gray-800 sm:px-6"
    >
      <slot name="header">
        <div class="min-w-0">
          <h3 class="text-base font-semibold text-gray-900 dark:text-white">{{ title }}</h3>
          <p v-if="description" class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {{ description }}
          </p>
        </div>
      </slot>
      <div v-if="$slots.actions" class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </header>
    <div :class="flush ? '' : 'p-5 sm:p-6'">
      <slot />
    </div>
    <footer
      v-if="$slots.footer"
      class="flex flex-wrap items-center justify-end gap-2 border-t border-gray-100 bg-gray-50/60 px-5 py-3.5 dark:border-gray-800 dark:bg-gray-900/60 sm:px-6"
    >
      <slot name="footer" />
    </footer>
  </section>
</template>
