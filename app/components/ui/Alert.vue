<script setup lang="ts">
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-vue-next";

type Variant = "success" | "error" | "warning" | "info";
type Appearance = "soft" | "solid" | "outline" | "accent";

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    appearance?: Appearance;
    title?: string;
    dismissible?: boolean;
    hideIcon?: boolean;
  }>(),
  { variant: "info", appearance: "soft" },
);

const emit = defineEmits<{ dismiss: [] }>();
const visible = ref(true);

const icons = { success: CheckCircle2, error: XCircle, warning: AlertTriangle, info: Info };

const styles: Record<Appearance, Record<Variant, string>> = {
  soft: {
    success: "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300",
    error: "bg-red-50 text-red-800 dark:bg-red-500/10 dark:text-red-300",
    warning: "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300",
    info: "bg-sky-50 text-sky-800 dark:bg-sky-500/10 dark:text-sky-300",
  },
  solid: {
    success: "bg-emerald-600 text-white",
    error: "bg-red-600 text-white",
    warning: "bg-amber-500 text-white",
    info: "bg-sky-600 text-white",
  },
  outline: {
    success: "border border-emerald-300 text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-300",
    error: "border border-red-300 text-red-700 dark:border-red-500/40 dark:text-red-300",
    warning: "border border-amber-300 text-amber-700 dark:border-amber-500/40 dark:text-amber-300",
    info: "border border-sky-300 text-sky-700 dark:border-sky-500/40 dark:text-sky-300",
  },
  accent: {
    success: "border-l-4 border-emerald-500 bg-white text-gray-700 shadow-soft dark:bg-gray-900 dark:text-gray-300",
    error: "border-l-4 border-red-500 bg-white text-gray-700 shadow-soft dark:bg-gray-900 dark:text-gray-300",
    warning: "border-l-4 border-amber-500 bg-white text-gray-700 shadow-soft dark:bg-gray-900 dark:text-gray-300",
    info: "border-l-4 border-sky-500 bg-white text-gray-700 shadow-soft dark:bg-gray-900 dark:text-gray-300",
  },
};

const accentIcon: Record<Variant, string> = {
  success: "text-emerald-500",
  error: "text-red-500",
  warning: "text-amber-500",
  info: "text-sky-500",
};

const dismiss = () => {
  visible.value = false;
  emit("dismiss");
};
</script>

<template>
  <Transition
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 -translate-y-1"
  >
    <div
      v-if="visible"
      role="alert"
      :class="['flex gap-3 rounded-xl p-4 text-sm', styles[appearance][variant]]"
    >
      <component
        :is="icons[variant]"
        v-if="!hideIcon"
        :class="['mt-px h-5 w-5 shrink-0', appearance === 'accent' ? accentIcon[variant] : '']"
      />
      <div class="min-w-0 flex-1">
        <p v-if="title" class="font-semibold" :class="appearance === 'accent' ? 'text-gray-900 dark:text-white' : ''">
          {{ title }}
        </p>
        <div v-if="$slots.default" :class="[title ? 'mt-1' : '', 'opacity-90']">
          <slot />
        </div>
        <div v-if="$slots.actions" class="mt-3 flex flex-wrap gap-2">
          <slot name="actions" />
        </div>
      </div>
      <button
        v-if="dismissible"
        type="button"
        class="-m-1 h-fit shrink-0 rounded-lg p-1 opacity-60 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
        aria-label="Dismiss"
        @click="dismiss"
      >
        <X class="h-4 w-4" />
      </button>
    </div>
  </Transition>
</template>
