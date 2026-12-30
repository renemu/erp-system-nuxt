<script setup lang="ts">
const config = useRuntimeConfig();

useHead({
  titleTemplate: (title) => (title ? `${title} · ${config.public.appName}` : String(config.public.appName)),
  bodyAttrs: { class: "font-sans" },
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="#6366f1" :height="3" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <UiToastContainer />
  <UiConfirmDialog />
</template>
