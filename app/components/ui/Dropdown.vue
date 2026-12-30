<script setup lang="ts">
withDefaults(
  defineProps<{
    align?: "left" | "right";
    width?: string;
  }>(),
  { align: "right", width: "w-56" },
);

const open = ref(false);
const root = ref<HTMLElement | null>(null);

const toggle = () => (open.value = !open.value);
const close = () => (open.value = false);

const onDocClick = (e: MouseEvent) => {
  if (root.value && !root.value.contains(e.target as Node)) close();
};
const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

onMounted(() => {
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  document.removeEventListener("keydown", onKey);
});

const route = useRoute();
watch(() => route.fullPath, close);
</script>

<template>
  <div ref="root" class="relative">
    <slot name="trigger" :open="open" :toggle="toggle" />
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-1"
      leave-active-class="transition duration-100 ease-in"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="open"
        :class="[
          'absolute z-50 mt-2 max-w-[calc(100vw-2rem)] origin-top-right overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xl ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-900',
          align === 'right' ? 'right-0' : 'left-0',
          width,
        ]"
      >
        <slot :close="close" />
      </div>
    </Transition>
  </div>
</template>
