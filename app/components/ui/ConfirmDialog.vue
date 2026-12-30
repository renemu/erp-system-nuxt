<script setup lang="ts">
import { AlertTriangle, CheckCircle2, Info, Trash2 } from "lucide-vue-next";

const { state, resolve } = useConfirm();

const open = computed({
  get: () => state.value.open,
  set: (v) => {
    if (!v) resolve(false);
  },
});

const variant = computed(() => state.value.options.variant ?? "info");

const config = {
  danger: { icon: Trash2, ring: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400", btn: "danger" },
  warning: { icon: AlertTriangle, ring: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400", btn: "warning" },
  success: { icon: CheckCircle2, ring: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400", btn: "success" },
  info: { icon: Info, ring: "bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400", btn: "primary" },
} as const;
</script>

<template>
  <UiModal v-model="open" size="sm" hide-close>
    <div class="flex flex-col items-center pt-3 text-center">
      <div :class="['mb-4 flex h-14 w-14 items-center justify-center rounded-full', config[variant].ring]">
        <component :is="config[variant].icon" class="h-7 w-7" />
      </div>
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white">{{ state.options.title }}</h2>
      <p v-if="state.options.message" class="mt-2 text-sm text-gray-500 dark:text-gray-400">
        {{ state.options.message }}
      </p>
    </div>
    <template #footer>
      <UiButton variant="outline" class="sm:flex-1" @click="resolve(false)">
        {{ state.options.cancelText ?? "Cancel" }}
      </UiButton>
      <UiButton :variant="config[variant].btn" class="sm:flex-1" @click="resolve(true)">
        {{ state.options.confirmText ?? "Confirm" }}
      </UiButton>
    </template>
  </UiModal>
</template>
