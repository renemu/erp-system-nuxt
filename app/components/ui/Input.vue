<script setup lang="ts">
import { Eye, EyeOff, AlertCircle } from "lucide-vue-next";
import type { Component } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    type?: string;
    placeholder?: string;
    icon?: Component;
    error?: string;
    hint?: string;
    required?: boolean;
    disabled?: boolean;
    autocomplete?: string;
    id?: string;
  }>(),
  { type: "text" },
);

const model = defineModel<string | number>();
const uid = useId();
const inputId = computed(() => props.id || `input-${uid}`);
const reveal = ref(false);
const isPassword = computed(() => props.type === "password");
const inputType = computed(() => (isPassword.value && reveal.value ? "text" : props.type));
</script>

<template>
  <div>
    <div v-if="label || $slots.labelRight" class="flex items-center justify-between">
      <label v-if="label" :for="inputId" class="label">
        {{ label }}<span v-if="required" class="ml-0.5 text-red-500">*</span>
      </label>
      <slot name="labelRight" />
    </div>
    <div class="relative">
      <component
        :is="icon"
        v-if="icon"
        class="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-400"
      />
      <input
        :id="inputId"
        v-model="model"
        :type="inputType"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :aria-invalid="!!error"
        :class="[
          'input',
          icon ? 'pl-10' : '',
          isPassword ? 'pr-11' : '',
          error ? '!border-red-400 focus:!ring-red-500/15 dark:!border-red-500/70' : '',
        ]"
      />
      <button
        v-if="isPassword"
        type="button"
        class="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
        :aria-label="reveal ? 'Hide password' : 'Show password'"
        @click="reveal = !reveal"
      >
        <EyeOff v-if="reveal" class="h-4 w-4" />
        <Eye v-else class="h-4 w-4" />
      </button>
    </div>
    <p v-if="error" class="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
      <AlertCircle class="h-3.5 w-3.5" /> {{ error }}
    </p>
    <p v-else-if="hint" class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{{ hint }}</p>
  </div>
</template>
