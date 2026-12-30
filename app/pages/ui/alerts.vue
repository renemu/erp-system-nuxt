<script setup lang="ts">
import { BellRing } from "lucide-vue-next";

useHead({ title: "Alerts & Toasts" });
const toast = useToast();

const variants = ["success", "error", "warning", "info"] as const;
const titles = {
  success: "Payment received",
  error: "Transaction failed",
  warning: "Stock running low",
  info: "System maintenance",
};
const messages = {
  success: "Invoice INV-2201 has been paid in full.",
  error: "The bank rejected the transfer. Please verify the account details.",
  warning: "5 products are below their minimum stock level.",
  info: "Scheduled maintenance on Sunday, 02:00 – 04:00 WIB.",
};
const resetKey = ref(0);
</script>

<template>
  <div>
    <UiPageHeader title="Alerts & Toasts" description="Contextual feedback messages for user actions." :breadcrumbs="[{ label: 'UI Components' }, { label: 'Alerts' }]">
      <template #actions>
        <UiButton variant="outline" @click="resetKey++">Reset dismissed</UiButton>
      </template>
    </UiPageHeader>

    <div :key="resetKey" class="space-y-6">
      <!-- Toasts -->
      <UiCard title="Toast notifications" description="Non-blocking messages that appear at the top-right (top-center on mobile) and auto-dismiss.">
        <div class="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <UiButton variant="success" @click="toast.success(titles.success, messages.success)">Success toast</UiButton>
          <UiButton variant="danger" @click="toast.error(titles.error, messages.error)">Error toast</UiButton>
          <UiButton variant="warning" @click="toast.warning(titles.warning, messages.warning)">Warning toast</UiButton>
          <UiButton @click="toast.info(titles.info, messages.info)">Info toast</UiButton>
          <UiButton variant="outline" class="col-span-2" @click="toast.add({ type: 'info', title: 'Sticky toast', message: 'This one stays until you close it.', duration: 0 })">
            <BellRing class="h-4 w-4" /> Sticky toast
          </UiButton>
        </div>
        <pre class="scrollbar-thin mt-5 overflow-x-auto rounded-xl bg-gray-950 p-4 text-xs leading-relaxed text-gray-300"><code>const toast = useToast()
toast.success('Saved', 'Your changes have been applied.')
toast.error('Failed', 'Something went wrong.')</code></pre>
      </UiCard>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <UiCard title="Soft" description="Default subtle style.">
          <div class="space-y-3">
            <UiAlert v-for="v in variants" :key="v" :variant="v" :title="titles[v]" dismissible>{{ messages[v] }}</UiAlert>
          </div>
        </UiCard>

        <UiCard title="Accent" description="Left border accent — great on cards & forms.">
          <div class="space-y-3">
            <UiAlert v-for="v in variants" :key="v" :variant="v" appearance="accent" :title="titles[v]" dismissible>{{ messages[v] }}</UiAlert>
          </div>
        </UiCard>

        <UiCard title="Solid" description="High emphasis for critical messages.">
          <div class="space-y-3">
            <UiAlert v-for="v in variants" :key="v" :variant="v" appearance="solid" dismissible>
              <strong>{{ titles[v] }}.</strong> {{ messages[v] }}
            </UiAlert>
          </div>
        </UiCard>

        <UiCard title="Outline" description="Lightweight bordered style.">
          <div class="space-y-3">
            <UiAlert v-for="v in variants" :key="v" :variant="v" appearance="outline">{{ messages[v] }}</UiAlert>
          </div>
        </UiCard>
      </div>

      <UiCard title="With actions" description="Alerts can contain buttons for follow-up actions.">
        <div class="space-y-3">
          <UiAlert variant="warning" title="Your subscription expires in 3 days" dismissible>
            Renew now to avoid interruption to your team's access.
            <template #actions>
              <UiButton size="sm" variant="warning" @click="toast.success('Subscription renewed')">Renew now</UiButton>
              <UiButton size="sm" variant="ghost">Remind me later</UiButton>
            </template>
          </UiAlert>
          <UiAlert variant="info" appearance="accent" title="New version available (v1.1.0)">
            Includes improved reporting and faster inventory sync.
            <template #actions>
              <UiButton size="sm" variant="soft">View changelog</UiButton>
            </template>
          </UiAlert>
        </div>
      </UiCard>
    </div>
  </div>
</template>
