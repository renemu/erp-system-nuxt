<script setup lang="ts">
import { Trash2, AlertTriangle, CheckCircle2, Info, Plus, Maximize2, FileText, Square } from "lucide-vue-next";

useHead({ title: "Modals & Dialogs" });

const toast = useToast();
const { confirm } = useConfirm();

// Basic modals by size
const sizes = ["sm", "md", "lg", "xl", "full"] as const;
const sizeOpen = ref(false);
const size = ref<(typeof sizes)[number]>("md");
const openSize = (s: (typeof sizes)[number]) => {
  size.value = s;
  sizeOpen.value = true;
};

// Form modal
const formOpen = ref(false);
const saving = ref(false);
const product = reactive({ name: "", sku: "", category: "electronics", price: "", stock: "" });
const categories = [
  { label: "Electronics", value: "electronics" },
  { label: "Office Supplies", value: "office" },
  { label: "Furniture", value: "furniture" },
];
const saveProduct = async () => {
  saving.value = true;
  await new Promise((r) => setTimeout(r, 900));
  saving.value = false;
  formOpen.value = false;
  toast.success("Product created", `${product.name || "New product"} has been added to inventory.`);
  Object.assign(product, { name: "", sku: "", price: "", stock: "" });
};

// Persistent modal
const persistentOpen = ref(false);
const agreed = ref(false);

// Confirm dialogs
const confirmDelete = async () => {
  if (await confirm({ title: "Delete this invoice?", message: "Invoice INV-2207 will be permanently deleted. This cannot be undone.", confirmText: "Delete", variant: "danger" }))
    toast.success("Invoice deleted");
  else toast.info("Cancelled");
};
const confirmWarning = async () => {
  if (await confirm({ title: "Discard unsaved changes?", message: "You have unsaved changes that will be lost.", confirmText: "Discard", variant: "warning" }))
    toast.warning("Changes discarded");
};
const confirmSuccess = async () => {
  if (await confirm({ title: "Approve purchase order?", message: "PO-0318 (Rp 24.500.000) will be sent to the supplier.", confirmText: "Approve", variant: "success" }))
    toast.success("Purchase order approved");
};
const confirmInfo = async () => {
  if (await confirm({ title: "Sync inventory now?", message: "This may take a few minutes depending on catalog size.", confirmText: "Start sync" }))
    toast.info("Sync started");
};
</script>

<template>
  <div>
    <UiPageHeader title="Modals & Dialogs" description="Overlays for focused tasks. On mobile they become bottom sheets." :breadcrumbs="[{ label: 'UI Components' }, { label: 'Modals' }]" />

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <UiCard title="Confirm dialogs" description="Promise-based — await the user's decision.">
        <div class="grid grid-cols-2 gap-3">
          <button v-for="c in [
              { label: 'Delete', icon: Trash2, fn: confirmDelete, tint: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400' },
              { label: 'Warning', icon: AlertTriangle, fn: confirmWarning, tint: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' },
              { label: 'Success', icon: CheckCircle2, fn: confirmSuccess, tint: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' },
              { label: 'Info', icon: Info, fn: confirmInfo, tint: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400' },
            ]"
            :key="c.label"
            class="flex items-center gap-3 rounded-xl border border-gray-200 p-3 text-left text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:shadow-soft dark:border-gray-800 dark:text-gray-200 dark:hover:border-gray-700"
            @click="c.fn"
          >
            <span :class="['flex h-9 w-9 items-center justify-center rounded-lg', c.tint]"><component :is="c.icon" class="h-4 w-4" /></span>
            {{ c.label }}
          </button>
        </div>
        <pre class="scrollbar-thin mt-5 overflow-x-auto rounded-xl bg-gray-950 p-4 text-xs leading-relaxed text-gray-300"><code>const { confirm } = useConfirm()
const ok = await confirm({
  title: 'Delete this invoice?',
  variant: 'danger',
})
if (ok) deleteInvoice()</code></pre>
      </UiCard>

      <UiCard title="Modal sizes" description="sm · md · lg · xl · full">
        <div class="flex flex-wrap gap-2">
          <UiButton v-for="s in sizes" :key="s" variant="outline" class="uppercase" @click="openSize(s)">
            <Maximize2 v-if="s === 'full'" class="h-4 w-4" /><Square v-else class="h-4 w-4" /> {{ s }}
          </UiButton>
        </div>
        <UiAlert variant="info" class="mt-5" hide-icon>
          Press <kbd class="rounded border border-sky-300 bg-white px-1 text-xs dark:border-sky-500/40 dark:bg-transparent">Esc</kbd> or click the backdrop to close. On small screens, modals slide up from the bottom.
        </UiAlert>
      </UiCard>

      <UiCard title="Form modal" description="Collect input without leaving the page.">
        <UiButton @click="formOpen = true"><Plus class="h-4 w-4" /> Add product</UiButton>
      </UiCard>

      <UiCard title="Persistent modal" description="Cannot be dismissed by backdrop or Esc.">
        <UiButton variant="secondary" @click="persistentOpen = true; agreed = false"><FileText class="h-4 w-4" /> Open terms</UiButton>
      </UiCard>
    </div>

    <!-- Size demo -->
    <UiModal v-model="sizeOpen" :size="size" :title="`Modal — ${size.toUpperCase()}`" description="A flexible dialog container with header, body and footer slots.">
      <div class="space-y-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        <p>Modals focus the user's attention on a single task. Use them for short forms, confirmations or detail views.</p>
        <p>The body scrolls independently when content is long, while the header and footer stay visible.</p>
        <div v-if="size === 'xl' || size === 'full'" class="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
          <div v-for="i in 8" :key="i" class="h-24 rounded-xl bg-gray-100 dark:bg-gray-800" />
        </div>
      </div>
      <template #footer="{ close }">
        <UiButton variant="outline" @click="close">Close</UiButton>
        <UiButton @click="close(); toast.success('Action confirmed')">Confirm</UiButton>
      </template>
    </UiModal>

    <!-- Form modal -->
    <UiModal v-model="formOpen" title="Add new product" description="Fill in the details below to add a product to inventory." size="lg">
      <form id="product-form" class="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2" @submit.prevent="saveProduct">
        <UiInput v-model="product.name" label="Product name" placeholder="e.g. Laptop ProBook 14" required class="sm:col-span-2" />
        <UiInput v-model="product.sku" label="SKU" placeholder="LPB-14-001" />
        <UiSelect v-model="product.category" label="Category" :options="categories" />
        <UiInput v-model="product.price" label="Price (Rp)" type="number" placeholder="0" />
        <UiInput v-model="product.stock" label="Initial stock" type="number" placeholder="0" />
      </form>
      <template #footer="{ close }">
        <UiButton variant="outline" @click="close">Cancel</UiButton>
        <UiButton type="submit" form="product-form" :loading="saving">Save product</UiButton>
      </template>
    </UiModal>

    <!-- Persistent modal -->
    <UiModal v-model="persistentOpen" title="Terms of Service" description="Please read and accept to continue." persistent hide-close>
      <div class="space-y-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        <p v-for="i in 4" :key="i">
          {{ i }}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.
        </p>
        <label class="flex cursor-pointer items-center gap-2 pt-2 font-medium text-gray-900 dark:text-white">
          <input v-model="agreed" type="checkbox" class="checkbox" /> I have read and agree to the terms
        </label>
      </div>
      <template #footer="{ close }">
        <UiButton variant="outline" @click="close">Decline</UiButton>
        <UiButton :disabled="!agreed" @click="close(); toast.success('Terms accepted')">Accept</UiButton>
      </template>
    </UiModal>
  </div>
</template>
