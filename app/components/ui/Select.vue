<script setup lang="ts">
import { ChevronDown } from "lucide-vue-next";

const props = defineProps<{
  label?: string;
  options: { label: string; value: string | number }[];
  hint?: string;
  id?: string;
}>();

const model = defineModel<string | number>();
const uid = useId();
const selectId = computed(() => props.id || `select-${uid}`);
</script>

<template>
  <div>
    <label v-if="label" :for="selectId" class="label">{{ label }}</label>
    <div class="relative">
      <select :id="selectId" v-model="model" class="input appearance-none pr-10">
        <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <ChevronDown
        class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
      />
    </div>
    <p v-if="hint" class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{{ hint }}</p>
  </div>
</template>
