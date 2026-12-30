<script setup lang="ts">
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-vue-next";

const { toasts, remove } = useToast();

const icons = { success: CheckCircle2, error: XCircle, warning: AlertTriangle, info: Info };
const colors = {
  success: "text-emerald-500",
  error: "text-red-500",
  warning: "text-amber-500",
  info: "text-sky-500",
};
const bars = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-sky-500",
};
</script>

<template>
  <Teleport to="body">
    <div
      aria-live="polite"
      class="pointer-events-none fixed inset-x-0 top-0 z-[100] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
    >
      <TransitionGroup
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2 sm:translate-y-0 sm:translate-x-4"
        leave-active-class="transition duration-200 ease-in absolute"
        leave-to-class="opacity-0 scale-95"
        move-class="transition duration-300"
      >
        <div
          v-for="t in toasts"
          :key="t.id"
          class="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200/80 bg-white/95 shadow-xl backdrop-blur dark:border-gray-800 dark:bg-gray-900/95"
        >
          <div class="flex gap-3 p-4">
            <component :is="icons[t.type]" :class="['mt-0.5 h-5 w-5 shrink-0', colors[t.type]]" />
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ t.title }}</p>
              <p v-if="t.message" class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{{ t.message }}</p>
            </div>
            <button
              type="button"
              class="-m-1 h-fit rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
              aria-label="Close"
              @click="remove(t.id)"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <div
            v-if="t.duration > 0"
            :class="['h-0.5 opacity-60', bars[t.type]]"
            :style="{ animation: `progress ${t.duration}ms linear forwards` }"
          />
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
