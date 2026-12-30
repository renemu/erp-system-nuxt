<script setup lang="ts">
import { Mail, Lock, LogIn } from "lucide-vue-next";

definePageMeta({ layout: "auth" });
useHead({ title: "Sign in" });

const toast = useToast();

const form = reactive({ email: "", password: "", remember: true });
const errors = reactive<{ email?: string; password?: string }>({});
const loading = ref(false);
const errorMessage = ref("");

const validate = () => {
  errors.email = !form.email
    ? "Email is required"
    : !/^\S+@\S+\.\S+$/.test(form.email)
      ? "Please enter a valid email"
      : undefined;
  errors.password = !form.password ? "Password is required" : undefined;
  return !errors.email && !errors.password;
};

const handleLogin = async () => {
  errorMessage.value = "";
  if (!validate()) return;
  loading.value = true;
  try {
    // TODO: replace with real API call
    await new Promise((r) => setTimeout(r, 1200));
    if (form.password.length < 6) throw new Error("invalid");
    toast.success("Welcome back!", "You have signed in successfully.");
    await navigateTo("/");
  } catch {
    errorMessage.value = "Invalid email or password. Please try again.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">Welcome back</h1>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Sign in to continue to your workspace.</p>
    </div>

    <AuthSocialButtons />

    <div class="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-gray-400">
      <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" /> or with email <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </div>

    <UiAlert v-if="errorMessage" variant="error" class="mb-5" dismissible @dismiss="errorMessage = ''">
      {{ errorMessage }}
    </UiAlert>

    <form class="space-y-5" novalidate @submit.prevent="handleLogin">
      <UiInput v-model="form.email" label="Email" type="email" placeholder="you@company.com" :icon="Mail" autocomplete="email" :error="errors.email" />
      <UiInput v-model="form.password" label="Password" type="password" placeholder="••••••••" :icon="Lock" autocomplete="current-password" :error="errors.password">
        <template #labelRight>
          <NuxtLink to="/auth/forgot-password" class="link mb-1.5 text-sm">Forgot password?</NuxtLink>
        </template>
      </UiInput>

      <label class="flex cursor-pointer items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <input v-model="form.remember" type="checkbox" class="checkbox" />
        Remember me for 30 days
      </label>

      <UiButton type="submit" size="lg" block :loading="loading">
        <LogIn v-if="!loading" class="h-4 w-4" />
        {{ loading ? "Signing in…" : "Sign in" }}
      </UiButton>
    </form>

    <p class="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
      Don't have an account?
      <NuxtLink to="/auth/register" class="link">Create account</NuxtLink>
    </p>
  </div>
</template>
