<script setup lang="ts">
const { collapsed } = useSidebar();
</script>

<template>
  <div class="min-h-screen">
    <LayoutSidebar />
    <div
      :class="[
        'flex min-h-screen flex-col transition-[padding] duration-300 ease-in-out',
        collapsed ? 'lg:pl-[76px]' : 'lg:pl-72',
      ]"
    >
      <LayoutNavbar />
      <main class="flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
        <div class="mx-auto w-full max-w-7xl">
          <slot />
        </div>
      </main>
      <LayoutFooter class="hidden lg:block" />
    </div>
    <LayoutBottomNav />
    <LayoutSearchPalette />
  </div>
</template>
