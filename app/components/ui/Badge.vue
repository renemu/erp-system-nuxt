<script setup lang="ts">
type Variant = "gray" | "primary" | "success" | "warning" | "danger" | "info";

withDefaults(defineProps<{ variant?: Variant; dot?: boolean }>(), { variant: "gray" });

const styles: Record<Variant, string> = {
  gray: "bg-gray-100 text-gray-700 ring-gray-500/10 dark:bg-gray-800 dark:text-gray-300",
  primary: "bg-primary-50 text-primary-700 ring-primary-600/10 dark:bg-primary-500/10 dark:text-primary-300",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/10 dark:bg-emerald-500/10 dark:text-emerald-400",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/10 dark:bg-amber-500/10 dark:text-amber-400",
  danger: "bg-red-50 text-red-700 ring-red-600/10 dark:bg-red-500/10 dark:text-red-400",
  info: "bg-sky-50 text-sky-700 ring-sky-600/10 dark:bg-sky-500/10 dark:text-sky-400",
};
const dots: Record<Variant, string> = {
  gray: "bg-gray-400",
  primary: "bg-primary-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500",
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
      styles[variant],
    ]"
  >
    <span v-if="dot" :class="['h-1.5 w-1.5 rounded-full', dots[variant]]" />
    <slot />
  </span>
</template>
