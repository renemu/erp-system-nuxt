<script setup lang="ts">
import { LoaderCircle } from "lucide-vue-next";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "success" | "warning" | "soft";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    size?: Size;
    disabled?: boolean;
    loading?: boolean;
    block?: boolean;
    rounded?: boolean;
    /** Square icon-only button */
    square?: boolean;
    to?: string;
    type?: "button" | "submit" | "reset";
  }>(),
  { variant: "primary", size: "md", type: "button" },
);

const NuxtLink = resolveComponent("NuxtLink");
const isDisabled = computed(() => props.disabled || props.loading);

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-600 text-white shadow-sm hover:bg-primary-700 focus-visible:ring-primary-500/40 dark:bg-primary-500 dark:hover:bg-primary-600",
  secondary:
    "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-400/40 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700",
  outline:
    "border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 focus-visible:ring-gray-400/40 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800",
  ghost:
    "text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-gray-400/40 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
  danger: "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500/40",
  success: "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 focus-visible:ring-emerald-500/40",
  warning: "bg-amber-500 text-white shadow-sm hover:bg-amber-600 focus-visible:ring-amber-500/40",
  soft:
    "bg-primary-50 text-primary-700 hover:bg-primary-100 focus-visible:ring-primary-500/40 dark:bg-primary-500/10 dark:text-primary-300 dark:hover:bg-primary-500/20",
};

const sizes: Record<Size, string> = {
  xs: "h-7 text-xs px-2.5 gap-1",
  sm: "h-8 text-sm px-3 gap-1.5",
  md: "h-10 text-sm px-4 gap-2",
  lg: "h-11 text-base px-5 gap-2",
  xl: "h-12 text-base px-6 gap-2.5",
};
const squareSizes: Record<Size, string> = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11",
  xl: "h-12 w-12",
};
const radius: Record<Size, string> = {
  xs: "rounded-lg",
  sm: "rounded-lg",
  md: "rounded-xl",
  lg: "rounded-xl",
  xl: "rounded-2xl",
};
const loaderSize: Record<Size, string> = {
  xs: "h-3 w-3",
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-5 w-5",
};

const classes = computed(() => [
  "inline-flex shrink-0 select-none items-center justify-center font-medium whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-4 active:scale-[.98]",
  variants[props.variant],
  props.square ? squareSizes[props.size] : sizes[props.size],
  props.rounded ? "rounded-full" : radius[props.size],
  isDisabled.value ? "pointer-events-none opacity-50" : "cursor-pointer",
  props.block ? "w-full" : "",
]);
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="to ? undefined : isDisabled"
    :aria-busy="loading || undefined"
    :class="classes"
  >
    <LoaderCircle v-if="loading" :class="['animate-spin', loaderSize[size]]" />
    <slot />
  </component>
</template>
