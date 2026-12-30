<script setup lang="ts">
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  CalendarDays,
  Pencil,
  Camera,
  Briefcase,
  Globe,
  Award,
  CheckCircle2,
  FileText,
  ShoppingCart,
  Share2,
} from "lucide-vue-next";

useHead({ title: "My Profile" });
const toast = useToast();

const profile = reactive({
  name: currentUser.name,
  email: currentUser.email,
  role: currentUser.role,
  phone: "+62 812-3456-7890",
  location: "Jakarta, Indonesia",
  department: "Information Technology",
  website: "github.com/renemu",
  joined: "March 2023",
  bio: "Building systems that help businesses run smoother. Passionate about clean code, automation and great user experiences.",
});

const stats = [
  { label: "Orders handled", value: "1.284" },
  { label: "Approvals", value: "342" },
  { label: "Reports", value: "57" },
];

const skills = ["ERP Administration", "Finance", "Inventory", "Data Analysis", "Vue / Nuxt", "Process Automation"];

const tabs = ["Overview", "Activity", "Team"] as const;
const tab = ref<(typeof tabs)[number]>("Overview");

const timeline = [
  { icon: CheckCircle2, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400", title: "Approved purchase order PO-0318", time: "Today, 10:24" },
  { icon: FileText, color: "bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400", title: "Generated monthly finance report", time: "Yesterday, 16:02" },
  { icon: ShoppingCart, color: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400", title: "Processed 24 sales orders", time: "28 Dec, 09:15" },
  { icon: Award, color: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400", title: "Earned badge “Top Performer Q4”", time: "20 Dec, 08:00" },
];

const team = [
  { name: "Siti Rahma", role: "Finance Manager", status: "online" },
  { name: "Budi Santoso", role: "Sales Lead", status: "away" },
  { name: "Andi Wijaya", role: "Warehouse Supervisor", status: "online" },
  { name: "Dewi Lestari", role: "CFO", status: "busy" },
  { name: "Rizky Pratama", role: "Procurement", status: "offline" },
  { name: "Maya Putri", role: "HR Specialist", status: "online" },
] as const;

// ---- Edit modal
const editOpen = ref(false);
const saving = ref(false);
const draft = reactive({ ...profile });
const openEdit = () => {
  Object.assign(draft, profile);
  editOpen.value = true;
};
const save = async () => {
  saving.value = true;
  await new Promise((r) => setTimeout(r, 900));
  Object.assign(profile, draft);
  saving.value = false;
  editOpen.value = false;
  toast.success("Profile updated", "Your changes have been saved.");
};

const copyLink = () => toast.info("Link copied", "Profile link copied to clipboard.");
</script>

<template>
  <div>
    <UiPageHeader title="My Profile" :breadcrumbs="[{ label: 'Account' }, { label: 'Profile' }]" />

    <!-- Hero -->
    <div class="card overflow-hidden">
      <div class="relative h-32 bg-gradient-to-r from-primary-600 via-violet-600 to-fuchsia-500 sm:h-44">
        <div class="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:18px_18px]" />
        <UiButton variant="secondary" size="sm" class="absolute right-4 top-4 !bg-white/20 !text-white backdrop-blur hover:!bg-white/30">
          <Camera class="h-4 w-4" /> <span class="hidden sm:inline">Change cover</span>
        </UiButton>
      </div>
      <div class="px-5 pb-6 sm:px-8">
        <div class="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end">
          <div class="relative w-fit">
            <UiAvatar :name="profile.name" size="2xl" class="rounded-full ring-4 ring-white dark:ring-gray-900" />
            <button class="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-md ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700" aria-label="Change photo">
              <Camera class="h-4 w-4" />
            </button>
          </div>
          <div class="min-w-0 flex-1 sm:pb-2">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">{{ profile.name }}</h2>
              <UiBadge variant="primary">{{ profile.role }}</UiBadge>
            </div>
            <p class="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
              <span class="flex items-center gap-1.5"><Briefcase class="h-4 w-4" /> {{ profile.department }}</span>
              <span class="flex items-center gap-1.5"><MapPin class="h-4 w-4" /> {{ profile.location }}</span>
            </p>
          </div>
          <div class="flex gap-2 sm:pb-2">
            <UiButton variant="outline" class="flex-1 sm:flex-none" @click="copyLink"><Share2 class="h-4 w-4" /> Share</UiButton>
            <UiButton class="flex-1 sm:flex-none" @click="openEdit"><Pencil class="h-4 w-4" /> Edit profile</UiButton>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-3 divide-x divide-gray-100 rounded-2xl border border-gray-100 dark:divide-gray-800 dark:border-gray-800 sm:max-w-md">
          <div v-for="s in stats" :key="s.label" class="px-3 py-3 text-center">
            <p class="text-lg font-bold text-gray-900 dark:text-white">{{ s.value }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ s.label }}</p>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="scrollbar-none flex gap-1 overflow-x-auto border-t border-gray-100 px-3 dark:border-gray-800 sm:px-6">
        <button
          v-for="t in tabs"
          :key="t"
          :class="['relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition', tab === t ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white']"
          @click="tab = t"
        >
          {{ t }}
          <span v-if="tab === t" class="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary-600 dark:bg-primary-400" />
        </button>
      </div>
    </div>

    <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Left column -->
      <div class="space-y-6">
        <UiCard title="About">
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{{ profile.bio }}</p>
          <ul class="mt-5 space-y-3 text-sm">
            <li class="flex items-center gap-3 text-gray-600 dark:text-gray-300"><Mail class="h-4 w-4 text-gray-400" /> {{ profile.email }}</li>
            <li class="flex items-center gap-3 text-gray-600 dark:text-gray-300"><Phone class="h-4 w-4 text-gray-400" /> {{ profile.phone }}</li>
            <li class="flex items-center gap-3 text-gray-600 dark:text-gray-300"><Building2 class="h-4 w-4 text-gray-400" /> {{ profile.department }}</li>
            <li class="flex items-center gap-3 text-gray-600 dark:text-gray-300"><Globe class="h-4 w-4 text-gray-400" /> {{ profile.website }}</li>
            <li class="flex items-center gap-3 text-gray-600 dark:text-gray-300"><CalendarDays class="h-4 w-4 text-gray-400" /> Joined {{ profile.joined }}</li>
          </ul>
        </UiCard>
        <UiCard title="Skills">
          <div class="flex flex-wrap gap-2">
            <UiBadge v-for="s in skills" :key="s" variant="gray" class="!px-3 !py-1">{{ s }}</UiBadge>
          </div>
        </UiCard>
      </div>

      <!-- Right column -->
      <div class="lg:col-span-2">
        <Transition mode="out-in" enter-active-class="animate-slide-up">
          <div v-if="tab === 'Overview'" key="o" class="space-y-6">
            <UiCard title="Profile completion" description="Complete your profile to unlock all features.">
              <div class="flex items-center gap-4">
                <div class="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div class="h-full w-[80%] rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
                </div>
                <span class="text-sm font-semibold text-gray-900 dark:text-white">80%</span>
              </div>
              <UiAlert variant="info" class="mt-4">Add two-factor authentication in <NuxtLink to="/settings" class="font-semibold underline">Settings</NuxtLink> to reach 100%.</UiAlert>
            </UiCard>
            <UiCard title="Personal information">
              <template #actions><UiButton variant="ghost" size="sm" @click="openEdit"><Pencil class="h-4 w-4" /> Edit</UiButton></template>
              <dl class="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div v-for="(v, k) in { 'Full name': profile.name, Email: profile.email, Phone: profile.phone, Location: profile.location, Department: profile.department, Role: profile.role }" :key="k">
                  <dt class="text-xs font-medium uppercase tracking-wider text-gray-400">{{ k }}</dt>
                  <dd class="mt-1 text-sm font-medium text-gray-900 dark:text-white">{{ v }}</dd>
                </div>
              </dl>
            </UiCard>
          </div>

          <UiCard v-else-if="tab === 'Activity'" key="a" title="Recent activity">
            <ul class="space-y-1">
              <li v-for="t in timeline" :key="t.title" class="flex gap-4 rounded-xl p-3 transition hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <span :class="['flex h-10 w-10 shrink-0 items-center justify-center rounded-full', t.color]"><component :is="t.icon" class="h-5 w-5" /></span>
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ t.title }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ t.time }}</p>
                </div>
              </li>
            </ul>
          </UiCard>

          <UiCard v-else key="t" title="Team members" :description="`${team.length} people`">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div v-for="m in team" :key="m.name" class="flex items-center gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                <UiAvatar :name="m.name" :status="m.status" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">{{ m.name }}</p>
                  <p class="truncate text-xs text-gray-500 dark:text-gray-400">{{ m.role }}</p>
                </div>
                <UiButton variant="ghost" size="sm" square aria-label="Email"><Mail class="h-4 w-4" /></UiButton>
              </div>
            </div>
          </UiCard>
        </Transition>
      </div>
    </div>

    <!-- Edit modal -->
    <UiModal v-model="editOpen" title="Edit profile" description="Update your personal details." size="lg">
      <form id="profile-form" class="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2" @submit.prevent="save">
        <UiInput v-model="draft.name" label="Full name" required />
        <UiInput v-model="draft.email" label="Email" type="email" required />
        <UiInput v-model="draft.phone" label="Phone" />
        <UiInput v-model="draft.location" label="Location" />
        <UiInput v-model="draft.department" label="Department" />
        <UiInput v-model="draft.website" label="Website" />
        <div class="sm:col-span-2">
          <label class="label" for="bio">Bio</label>
          <textarea id="bio" v-model="draft.bio" rows="4" class="input resize-none" />
        </div>
      </form>
      <template #footer="{ close }">
        <UiButton variant="outline" @click="close">Cancel</UiButton>
        <UiButton type="submit" form="profile-form" :loading="saving">Save changes</UiButton>
      </template>
    </UiModal>
  </div>
</template>
