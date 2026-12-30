<script setup lang="ts">
import { X } from "lucide-vue-next";

type Size = "sm" | "md" | "lg" | "xl" | "full";

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    size?: Size;
    /** Prevent closing via backdrop / ESC */
    persistent?: boolean;
    hideClose?: boolean;
  }>(),
  { size: "md" },
);

const open = defineModel<boolean>({ default: false });
const emit = defineEmits<{ close: [] }>();

const close = () => {
  open.value = false;
  emit("close");
};

const onBackdrop = () => {
  if (!props.persistent) close();
};

const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape" && open.value && !props.persistent) close();
};

watch(open, (val) => {
  if (!import.meta.client) return;
  document.body.style.overflow = val ? "hidden" : "";
});

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  if (open.value) document.body.style.overflow = "";
});

const sizes: Record<Size, string> = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-lg",
  lg: "sm:max-w-2xl",
  xl: "sm:max-w-4xl",
  full: "sm:max-w-[calc(100vw-4rem)] sm:h-[calc(100vh-4rem)]",
};
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-[90]">
        <div class="absolute inset-0 bg-gray-950/50 backdrop-blur-sm" @click="onBackdrop" />
        <div
          class="pointer-events-none absolute inset-0 flex items-end justify-center sm:items-center sm:p-6"
        >
          <!-- On mobile: bottom sheet. On desktop: centered dialog -->
          <div
            role="dialog"
            aria-modal="true"
            :aria-label="title"
            :class="[
              'pointer-events-auto flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl ring-1 ring-gray-900/5 animate-slide-up dark:bg-gray-900 dark:ring-white/10 sm:rounded-2xl sm:animate-scale-in',
              sizes[size],
            ]"
          >
            <div class="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-gray-200 dark:bg-gray-700 sm:hidden" />
            <header
              v-if="title || $slots.header || !hideClose"
              class="flex items-start justify-between gap-4 px-5 pb-2 pt-4 sm:px-6 sm:pt-5"
            >
              <slot name="header">
                <div class="min-w-0">
                  <h2 v-if="title" class="text-lg font-semibold text-gray-900 dark:text-white">{{ title }}</h2>
                  <p v-if="description" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {{ description }}
                  </p>
                </div>
              </slot>
              <button
                v-if="!hideClose"
                type="button"
                class="-mr-1.5 rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                aria-label="Close"
                @click="close"
              >
                <X class="h-5 w-5" />
              </button>
            </header>
            <div class="scrollbar-thin flex-1 overflow-y-auto px-5 py-3 sm:px-6">
              <slot />
            </div>
            <footer
              v-if="$slots.footer"
              class="flex flex-col-reverse gap-2.5 border-t border-gray-100 bg-gray-50/70 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] dark:border-gray-800 dark:bg-gray-900/70 sm:flex-row sm:justify-end sm:px-6 sm:py-4"
            >
              <slot name="footer" :close="close" />
            </footer>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
