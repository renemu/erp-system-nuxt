<script setup lang="ts">
import { Search, CornerDownLeft, FileSearch } from "lucide-vue-next";

const open = useState("search-open", () => false);
const query = ref("");
const active = ref(0);
const input = ref<HTMLInputElement | null>(null);

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return flatNavigation.slice(0, 8);
  return flatNavigation.filter((i) => `${i.name} ${i.group}`.toLowerCase().includes(q));
});

watch(open, async (v) => {
  if (v) {
    query.value = "";
    active.value = 0;
    await nextTick();
    input.value?.focus();
  }
});
watch(query, () => (active.value = 0));

const go = (path?: string) => {
  if (!path) return;
  open.value = false;
  navigateTo(path);
};

const onKey = (e: KeyboardEvent) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    active.value = Math.min(active.value + 1, results.value.length - 1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    active.value = Math.max(active.value - 1, 0);
  } else if (e.key === "Enter") {
    go(results.value[active.value]?.path);
  }
};
</script>

<template>
  <UiModal v-model="open" size="lg" hide-close>
    <template #header>
      <div class="relative w-full">
        <Search class="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          ref="input"
          v-model="query"
          type="text"
          placeholder="Search menu, pages…"
          class="input h-12 !rounded-xl pl-11 text-base"
          @keydown="onKey"
        />
      </div>
    </template>

    <div class="-mx-2 pb-2">
      <p class="px-2 pb-2 text-xs font-medium text-gray-400">{{ query ? "Results" : "Quick links" }}</p>
      <ul v-if="results.length" class="space-y-0.5">
        <li v-for="(r, i) in results" :key="r.path">
          <button
            :class="[
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition',
              i === active ? 'bg-primary-50 dark:bg-primary-500/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/60',
            ]"
            @mouseenter="active = i"
            @click="go(r.path)"
          >
            <span class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
              <component :is="r.icon" class="h-4 w-4" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{{ r.name }}</span>
              <span class="block truncate text-xs text-gray-500 dark:text-gray-400">{{ r.group }}</span>
            </span>
            <CornerDownLeft v-if="i === active" class="hidden h-4 w-4 text-primary-500 sm:block" />
          </button>
        </li>
      </ul>
      <div v-else class="flex flex-col items-center py-10 text-center">
        <FileSearch class="h-10 w-10 text-gray-300 dark:text-gray-600" />
        <p class="mt-3 text-sm font-medium text-gray-900 dark:text-white">No results for “{{ query }}”</p>
        <p class="text-xs text-gray-500">Try a different keyword.</p>
      </div>
    </div>
  </UiModal>
</template>
