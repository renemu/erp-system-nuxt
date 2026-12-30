<script setup lang="ts">
type Size = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const props = withDefaults(
  defineProps<{
    name?: string;
    src?: string;
    size?: Size;
    status?: "online" | "away" | "busy" | "offline";
  }>(),
  { name: "", size: "md" },
);

const initials = computed(() =>
  props.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]!.toUpperCase())
    .join(""),
);

const palette = [
  "from-indigo-500 to-violet-500",
  "from-sky-500 to-cyan-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-fuchsia-500 to-purple-500",
];
const gradient = computed(() => {
  const code = [...props.name].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return palette[code % palette.length];
});

const sizes: Record<Size, string> = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-xl",
  "2xl": "h-24 w-24 text-3xl sm:h-28 sm:w-28",
};
const statusColors = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  busy: "bg-red-500",
  offline: "bg-gray-400",
};
</script>

<template>
  <span :class="['relative inline-flex shrink-0', sizes[size]]">
    <img v-if="src" :src="src" :alt="name" class="h-full w-full rounded-full object-cover" />
    <span
      v-else
      :class="[
        'flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white',
        gradient,
      ]"
    >
      {{ initials }}
    </span>
    <span
      v-if="status"
      :class="[
        'absolute bottom-0 right-0 block rounded-full ring-2 ring-white dark:ring-gray-900',
        size === 'xl' || size === '2xl' ? 'h-4 w-4' : 'h-2.5 w-2.5',
        statusColors[status],
      ]"
    />
  </span>
</template>
