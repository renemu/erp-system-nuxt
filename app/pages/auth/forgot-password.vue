<script setup lang="ts">
import { Mail, ArrowLeft, KeyRound, MailCheck } from "lucide-vue-next";

definePageMeta({ layout: "auth" });
useHead({ title: "Forgot password" });

const email = ref("");
const error = ref<string>();
const loading = ref(false);
const sent = ref(false);

const submit = async () => {
  error.value = /^\S+@\S+\.\S+$/.test(email.value) ? undefined : "Please enter a valid email";
  if (error.value) return;
  loading.value = true;
  await new Promise((r) => setTimeout(r, 1200)); // TODO: API
  loading.value = false;
  sent.value = true;
};
</script>

<template>
  <div>
    <Transition mode="out-in" enter-active-class="animate-slide-up">
      <div v-if="!sent" key="form">
        <span class="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400">
          <KeyRound class="h-6 w-6" />
        </span>
        <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">Forgot password?</h1>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">No worries — enter your email and we'll send you reset instructions.</p>
        <form class="mt-8 space-y-5" novalidate @submit.prevent="submit">
          <UiInput v-model="email" label="Email" type="email" placeholder="you@company.com" :icon="Mail" :error="error" autocomplete="email" />
          <UiButton type="submit" size="lg" block :loading="loading">Send reset link</UiButton>
        </form>
      </div>
      <div v-else key="sent" class="text-center">
        <span class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <MailCheck class="h-8 w-8" />
        </span>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Check your email</h1>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
          We sent a password reset link to<br /><span class="font-medium text-gray-900 dark:text-white">{{ email }}</span>
        </p>
        <UiButton variant="outline" size="lg" block class="mt-8" @click="sent = false">Didn't receive it? Resend</UiButton>
      </div>
    </Transition>

    <NuxtLink to="/auth/login" class="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
      <ArrowLeft class="h-4 w-4" /> Back to sign in
    </NuxtLink>
  </div>
</template>
