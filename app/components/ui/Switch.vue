<script setup lang="ts">
defineProps<{
  label?: string;
  description?: string;
  disabled?: boolean;
}>();

const model = defineModel<boolean>({ default: false });
const uid = useId();
</script>

<template>
  <div class="flex items-start justify-between gap-4">
    <div v-if="label || description" class="min-w-0">
      <label :for="`switch-${uid}`" class="block cursor-pointer text-sm font-medium text-gray-900 dark:text-gray-100">
        {{ label }}
      </label>
      <p v-if="description" class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{{ description }}</p>
    </div>
    <button
      :id="`switch-${uid}`"
      type="button"
      role="switch"
      :aria-checked="model"
      :disabled="disabled"
      :class="[
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/30 disabled:cursor-not-allowed disabled:opacity-50',
        model ? 'bg-primary-600 dark:bg-primary-500' : 'bg-gray-200 dark:bg-gray-700',
      ]"
      @click="model = !model"
    >
      <span
        :class="[
          'inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200',
          model ? 'translate-x-[22px]' : 'translate-x-0.5',
        ]"
      />
    </button>
  </div>
</template>
