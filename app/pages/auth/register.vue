<script setup lang="ts">
import { Mail, Lock, User, Building2, UserPlus, Check } from "lucide-vue-next";

definePageMeta({ layout: "auth" });
useHead({ title: "Create account" });

const toast = useToast();

const form = reactive({ name: "", company: "", email: "", password: "", confirm: "", terms: false });
const errors = reactive<Record<string, string | undefined>>({});
const loading = ref(false);

const rules = computed(() => [
  { label: "At least 8 characters", ok: form.password.length >= 8 },
  { label: "One uppercase letter", ok: /[A-Z]/.test(form.password) },
  { label: "One number", ok: /\d/.test(form.password) },
  { label: "One special character", ok: /[^A-Za-z0-9]/.test(form.password) },
]);
const strength = computed(() => rules.value.filter((r) => r.ok).length);
const strengthLabel = computed(() => ["Too weak", "Weak", "Fair", "Good", "Strong"][strength.value]);
const strengthColor = computed(() => ["bg-gray-200", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"][strength.value]);

const validate = () => {
  errors.name = form.name ? undefined : "Full name is required";
  errors.email = !form.email ? "Email is required" : /^\S+@\S+\.\S+$/.test(form.email) ? undefined : "Please enter a valid email";
  errors.password = strength.value < 3 ? "Please choose a stronger password" : undefined;
  errors.confirm = form.confirm !== form.password ? "Passwords do not match" : undefined;
  errors.terms = form.terms ? undefined : "You must accept the terms";
  return Object.values(errors).every((e) => !e);
};

const handleRegister = async () => {
  if (!validate()) return;
  loading.value = true;
  await new Promise((r) => setTimeout(r, 1400)); // TODO: API
  loading.value = false;
  toast.success("Account created", "Please check your inbox to verify your email.");
  navigateTo("/auth/login");
};
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">Create your account</h1>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Start your 14-day free trial. No credit card required.</p>
    </div>

    <AuthSocialButtons />

    <div class="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-gray-400">
      <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" /> or <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </div>

    <form class="space-y-4" novalidate @submit.prevent="handleRegister">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <UiInput v-model="form.name" label="Full name" placeholder="John Doe" :icon="User" autocomplete="name" :error="errors.name" />
        <UiInput v-model="form.company" label="Company" placeholder="PT. Company" :icon="Building2" autocomplete="organization" />
      </div>
      <UiInput v-model="form.email" label="Work email" type="email" placeholder="you@company.com" :icon="Mail" autocomplete="email" :error="errors.email" />
      <div>
        <UiInput v-model="form.password" label="Password" type="password" placeholder="Create a password" :icon="Lock" autocomplete="new-password" :error="errors.password" />
        <div v-if="form.password" class="mt-2.5">
          <div class="flex gap-1.5">
            <span v-for="i in 4" :key="i" :class="['h-1.5 flex-1 rounded-full transition-colors', i <= strength ? strengthColor : 'bg-gray-200 dark:bg-gray-800']" />
          </div>
          <div class="mt-2 flex items-center justify-between text-xs">
            <ul class="grid grid-cols-2 gap-x-4 gap-y-1">
              <li v-for="r in rules" :key="r.label" :class="['flex items-center gap-1', r.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400']">
                <Check class="h-3 w-3" /> {{ r.label }}
              </li>
            </ul>
            <span class="shrink-0 self-start font-medium text-gray-600 dark:text-gray-300">{{ strengthLabel }}</span>
          </div>
        </div>
      </div>
      <UiInput v-model="form.confirm" label="Confirm password" type="password" placeholder="Repeat password" :icon="Lock" autocomplete="new-password" :error="errors.confirm" />

      <div>
        <label class="flex cursor-pointer items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
          <input v-model="form.terms" type="checkbox" class="checkbox mt-0.5" />
          <span>I agree to the <NuxtLink to="/terms" class="link">Terms of Service</NuxtLink> and <NuxtLink to="/privacy" class="link">Privacy Policy</NuxtLink>.</span>
        </label>
        <p v-if="errors.terms" class="mt-1 text-xs text-red-600 dark:text-red-400">{{ errors.terms }}</p>
      </div>

      <UiButton type="submit" size="lg" block :loading="loading" class="!mt-6">
        <UserPlus v-if="!loading" class="h-4 w-4" />
        {{ loading ? "Creating account…" : "Create account" }}
      </UiButton>
    </form>

    <p class="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
      Already have an account?
      <NuxtLink to="/auth/login" class="link">Sign in</NuxtLink>
    </p>
  </div>
</template>
