<script setup lang="ts">
import {
  User,
  Shield,
  Bell,
  Palette,
  Building2,
  AlertTriangle,
  Sun,
  Moon,
  Monitor,
  Smartphone,
  Laptop,
  Check,
  Upload,
} from "lucide-vue-next";
import type { ThemeMode } from "~/composables/useTheme";

useHead({ title: "Settings" });

const toast = useToast();
const { confirm } = useConfirm();
const { mode, setTheme } = useTheme();

const sections = [
  { id: "account", label: "Account", icon: User, desc: "Personal info & preferences" },
  { id: "company", label: "Company", icon: Building2, desc: "Business details" },
  { id: "security", label: "Security", icon: Shield, desc: "Password & sessions" },
  { id: "notifications", label: "Notifications", icon: Bell, desc: "Email & push alerts" },
  { id: "appearance", label: "Appearance", icon: Palette, desc: "Theme & layout" },
  { id: "danger", label: "Danger zone", icon: AlertTriangle, desc: "Delete account" },
] as const;
type SectionId = (typeof sections)[number]["id"];
const active = ref<SectionId>("account");
const current = computed(() => sections.find((s) => s.id === active.value)!);

// Account
const account = reactive({ name: currentUser.name, email: currentUser.email, username: "renemu", language: "id", timezone: "Asia/Jakarta" });
const languages = [{ label: "Bahasa Indonesia", value: "id" }, { label: "English", value: "en" }];
const timezones = [{ label: "(GMT+7) Jakarta", value: "Asia/Jakarta" }, { label: "(GMT+8) Makassar", value: "Asia/Makassar" }, { label: "(GMT+9) Jayapura", value: "Asia/Jayapura" }];

// Company
const company = reactive({ name: "PT. ERP Nusantara", taxId: "01.234.567.8-901.000", currency: "IDR", address: "Jl. Sudirman No. 1, Jakarta" });
const currencies = [{ label: "IDR — Rupiah", value: "IDR" }, { label: "USD — US Dollar", value: "USD" }, { label: "SGD — Singapore Dollar", value: "SGD" }];

// Security
const pwd = reactive({ current: "", next: "", confirm: "" });
const twoFactor = ref(false);
const sessions = ref([
  { id: 1, device: "MacBook Pro · Chrome", location: "Jakarta, ID", time: "Active now", icon: Laptop, current: true },
  { id: 2, device: "iPhone 15 · Safari", location: "Jakarta, ID", time: "2 hours ago", icon: Smartphone, current: false },
  { id: 3, device: "Windows PC · Edge", location: "Bandung, ID", time: "3 days ago", icon: Monitor, current: false },
]);

// Notifications
const notif = reactive({ orders: true, stock: true, payments: true, reports: false, marketing: false, push: true, digest: "daily" });

// Appearance
const themes: { value: ThemeMode; label: string; icon: any }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];
const { collapsed } = useSidebar();
const compact = ref(false);

const saving = ref(false);
const save = async (what = "Settings") => {
  saving.value = true;
  await new Promise((r) => setTimeout(r, 800));
  saving.value = false;
  toast.success(`${what} saved`, "Your changes have been applied.");
};

const changePassword = async () => {
  if (!pwd.current || pwd.next.length < 8 || pwd.next !== pwd.confirm) {
    toast.error("Unable to update password", "Make sure the new password is at least 8 characters and both fields match.");
    return;
  }
  await save("Password");
  Object.assign(pwd, { current: "", next: "", confirm: "" });
};

const revoke = async (id: number) => {
  const ok = await confirm({ title: "Sign out this device?", message: "The session will be terminated immediately.", confirmText: "Sign out device", variant: "warning" });
  if (ok) {
    sessions.value = sessions.value.filter((s) => s.id !== id);
    toast.success("Session revoked");
  }
};

const deleteAccount = async () => {
  const ok = await confirm({
    title: "Delete your account?",
    message: "This action is permanent. All of your data, documents and history will be removed and cannot be recovered.",
    confirmText: "Yes, delete account",
    variant: "danger",
  });
  if (ok) toast.error("Account scheduled for deletion", "You have 14 days to cancel this request.");
};
</script>

<template>
  <div>
    <UiPageHeader title="Settings" description="Manage your account, security and preferences." :breadcrumbs="[{ label: 'Account' }, { label: 'Settings' }]" />

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
      <!-- Nav: horizontal scroll on mobile, vertical on desktop -->
      <nav class="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:sticky lg:top-24 lg:mx-0 lg:h-fit lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        <button
          v-for="s in sections"
          :key="s.id"
          :class="[
            'flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition lg:py-3',
            active === s.id
              ? 'bg-white text-primary-700 shadow-soft ring-1 ring-gray-200/80 dark:bg-gray-900 dark:text-primary-300 dark:ring-gray-800'
              : 'text-gray-600 hover:bg-white/70 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900/60 dark:hover:text-white',
            s.id === 'danger' && active !== s.id ? '!text-red-600 dark:!text-red-400' : '',
          ]"
          @click="active = s.id"
        >
          <component :is="s.icon" class="h-[18px] w-[18px]" />
          <span>
            <span class="block">{{ s.label }}</span>
            <span class="hidden text-xs font-normal text-gray-400 lg:block">{{ s.desc }}</span>
          </span>
        </button>
      </nav>

      <Transition mode="out-in" enter-active-class="animate-slide-up">
        <div :key="active" class="min-w-0 space-y-6">
          <!-- ACCOUNT -->
          <template v-if="active === 'account'">
            <UiCard title="Profile photo" description="This will be displayed on your profile.">
              <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <UiAvatar :name="account.name" size="xl" />
                <div class="flex flex-wrap gap-2">
                  <UiButton variant="outline" size="sm"><Upload class="h-4 w-4" /> Upload new</UiButton>
                  <UiButton variant="ghost" size="sm" class="!text-red-600">Remove</UiButton>
                </div>
                <p class="text-xs text-gray-400 sm:ml-auto">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </UiCard>
            <UiCard title="Personal information" description="Update your personal details here.">
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <UiInput v-model="account.name" label="Full name" />
                <UiInput v-model="account.username" label="Username" />
                <UiInput v-model="account.email" label="Email address" type="email" class="sm:col-span-2" hint="We'll send a verification email if you change it." />
                <UiSelect v-model="account.language" label="Language" :options="languages" />
                <UiSelect v-model="account.timezone" label="Timezone" :options="timezones" />
              </div>
              <template #footer>
                <UiButton variant="outline">Cancel</UiButton>
                <UiButton :loading="saving" @click="save('Account')">Save changes</UiButton>
              </template>
            </UiCard>
          </template>

          <!-- COMPANY -->
          <UiCard v-else-if="active === 'company'" title="Company details" description="Used on invoices, quotations and reports.">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UiInput v-model="company.name" label="Company name" class="sm:col-span-2" />
              <UiInput v-model="company.taxId" label="Tax ID (NPWP)" />
              <UiSelect v-model="company.currency" label="Default currency" :options="currencies" />
              <div class="sm:col-span-2">
                <label class="label" for="addr">Address</label>
                <textarea id="addr" v-model="company.address" rows="3" class="input resize-none" />
              </div>
            </div>
            <template #footer>
              <UiButton :loading="saving" @click="save('Company')">Save changes</UiButton>
            </template>
          </UiCard>

          <!-- SECURITY -->
          <template v-else-if="active === 'security'">
            <UiCard title="Change password" description="Use a strong password you don't use elsewhere.">
              <div class="grid grid-cols-1 gap-4 sm:max-w-md">
                <UiInput v-model="pwd.current" label="Current password" type="password" autocomplete="current-password" />
                <UiInput v-model="pwd.next" label="New password" type="password" autocomplete="new-password" hint="Minimum 8 characters." />
                <UiInput v-model="pwd.confirm" label="Confirm new password" type="password" autocomplete="new-password" />
              </div>
              <template #footer>
                <UiButton :loading="saving" @click="changePassword">Update password</UiButton>
              </template>
            </UiCard>
            <UiCard title="Two-factor authentication">
              <UiSwitch v-model="twoFactor" label="Authenticator app" description="Require a verification code from your authenticator app when signing in." />
              <UiAlert v-if="twoFactor" variant="success" class="mt-4" title="2FA is enabled">Your account is now protected with an extra layer of security.</UiAlert>
            </UiCard>
            <UiCard title="Active sessions" description="Devices currently signed in to your account." flush>
              <ul class="divide-y divide-gray-100 dark:divide-gray-800">
                <li v-for="s in sessions" :key="s.id" class="flex items-center gap-4 px-5 py-4 sm:px-6">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    <component :is="s.icon" class="h-5 w-5" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                      {{ s.device }} <UiBadge v-if="s.current" variant="success" dot>This device</UiBadge>
                    </p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">{{ s.location }} · {{ s.time }}</p>
                  </div>
                  <UiButton v-if="!s.current" variant="ghost" size="sm" @click="revoke(s.id)">Revoke</UiButton>
                </li>
              </ul>
            </UiCard>
          </template>

          <!-- NOTIFICATIONS -->
          <template v-else-if="active === 'notifications'">
            <UiCard title="Email notifications" description="Choose which updates you want to receive.">
              <div class="space-y-5 divide-y divide-gray-100 dark:divide-gray-800 [&>*:not(:first-child)]:pt-5">
                <UiSwitch v-model="notif.orders" label="New orders" description="Get notified when a new sales order is created." />
                <UiSwitch v-model="notif.stock" label="Low stock alerts" description="When a product falls below its minimum stock level." />
                <UiSwitch v-model="notif.payments" label="Payments" description="Incoming payments and invoice status changes." />
                <UiSwitch v-model="notif.reports" label="Weekly reports" description="A summary of your business performance every Monday." />
                <UiSwitch v-model="notif.marketing" label="Product updates" description="News about new features and improvements." />
              </div>
            </UiCard>
            <UiCard title="Push & digest">
              <div class="space-y-5">
                <UiSwitch v-model="notif.push" label="Browser push notifications" description="Receive real-time alerts in your browser." />
                <div>
                  <p class="label">Email digest frequency</p>
                  <div class="grid grid-cols-3 gap-2 sm:max-w-md">
                    <button
                      v-for="d in ['realtime', 'daily', 'weekly']"
                      :key="d"
                      :class="['rounded-xl border px-3 py-2.5 text-sm font-medium capitalize transition', notif.digest === d ? 'border-primary-500 bg-primary-50 text-primary-700 ring-2 ring-primary-500/20 dark:bg-primary-500/10 dark:text-primary-300' : 'border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-300']"
                      @click="notif.digest = d"
                    >
                      {{ d }}
                    </button>
                  </div>
                </div>
              </div>
              <template #footer>
                <UiButton :loading="saving" @click="save('Notification preferences')">Save preferences</UiButton>
              </template>
            </UiCard>
          </template>

          <!-- APPEARANCE -->
          <template v-else-if="active === 'appearance'">
            <UiCard title="Theme" description="Select how the interface looks to you.">
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  v-for="t in themes"
                  :key="t.value"
                  :class="['group relative overflow-hidden rounded-2xl border-2 p-1.5 text-left transition', mode === t.value ? 'border-primary-500' : 'border-gray-200 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700']"
                  @click="setTheme(t.value)"
                >
                  <div :class="['flex h-24 gap-1.5 rounded-xl p-2', t.value === 'light' ? 'bg-gray-100' : t.value === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-r from-gray-100 from-50% to-gray-900 to-50%']">
                    <div :class="['w-1/4 rounded-md', t.value === 'dark' ? 'bg-gray-800' : 'bg-white']" />
                    <div class="flex flex-1 flex-col gap-1.5">
                      <div :class="['h-3 rounded', t.value === 'dark' ? 'bg-gray-800' : 'bg-white']" />
                      <div :class="['flex-1 rounded-md', t.value === 'light' ? 'bg-white' : 'bg-gray-800']" />
                    </div>
                  </div>
                  <div class="flex items-center gap-2 px-1.5 py-2.5 text-sm font-medium text-gray-900 dark:text-white">
                    <component :is="t.icon" class="h-4 w-4 text-gray-500" /> {{ t.label }}
                    <span v-if="mode === t.value" class="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-white"><Check class="h-3 w-3" /></span>
                  </div>
                </button>
              </div>
            </UiCard>
            <UiCard title="Layout">
              <div class="space-y-5">
                <UiSwitch v-model="collapsed" label="Collapsed sidebar" description="Show only icons in the sidebar on desktop." />
                <UiSwitch v-model="compact" label="Compact tables" description="Reduce padding on data tables to show more rows." />
              </div>
            </UiCard>
          </template>

          <!-- DANGER -->
          <UiCard v-else title="Danger zone" class="!border-red-200 dark:!border-red-500/30">
            <UiAlert variant="warning" title="Proceed with caution" class="mb-5">These actions are irreversible. Please make sure you have exported any data you need.</UiAlert>
            <div class="space-y-4">
              <div class="flex flex-col gap-3 rounded-xl border border-gray-200 p-4 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p class="text-sm font-semibold text-gray-900 dark:text-white">Export all data</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">Download a copy of your data as a ZIP archive.</p>
                </div>
                <UiButton variant="outline" @click="toast.info('Export requested', 'We will email you when it is ready.')">Export data</UiButton>
              </div>
              <div class="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50/50 p-4 dark:border-red-500/30 dark:bg-red-500/5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p class="text-sm font-semibold text-red-700 dark:text-red-400">Delete account</p>
                  <p class="text-sm text-red-600/80 dark:text-red-400/80">Permanently remove your account and all associated data.</p>
                </div>
                <UiButton variant="danger" @click="deleteAccount">Delete account</UiButton>
              </div>
            </div>
          </UiCard>
        </div>
      </Transition>
    </div>
  </div>
</template>
