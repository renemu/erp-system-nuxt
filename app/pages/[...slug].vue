<script setup lang="ts">
import { ArrowLeft, Home } from "lucide-vue-next";

definePageMeta({ layout: false });

const route = useRoute();
const router = useRouter();
useHead({ title: "Page not found" });
</script>

<template>
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 dark:bg-gray-950">
    <div class="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/20 blur-3xl" />
    <div class="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgb(148_163_184/.35)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

    <div class="relative max-w-lg animate-slide-up text-center">
      <UiLogo class="mb-10 inline-flex" />
      <p class="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">Error 404</p>
      <h1 class="mt-3 bg-gradient-to-br from-gray-900 to-gray-500 bg-clip-text text-[96px] font-extrabold leading-none tracking-tighter text-transparent dark:from-white dark:to-gray-500 sm:text-[140px]">
        404
      </h1>
      <h2 class="mt-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">Page not found</h2>
      <p class="mt-3 text-gray-500 dark:text-gray-400">
        Sorry, we couldn't find <code class="rounded-md bg-gray-100 px-1.5 py-0.5 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300">{{ route.path }}</code>. It may have been moved or is still under development.
      </p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <UiButton variant="outline" size="lg" @click="router.back()"><ArrowLeft class="h-4 w-4" /> Go back</UiButton>
        <UiButton size="lg" to="/"><Home class="h-4 w-4" /> Back to dashboard</UiButton>
      </div>
    </div>
  </div>
</template>
