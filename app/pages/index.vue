<script setup lang="ts">
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Package,
  ShoppingCart,
  Users,
  Download,
  Plus,
  FileText,
  UserPlus,
  Truck,
  ArrowRight,
  MoreHorizontal,
  CalendarDays,
} from "lucide-vue-next";

useHead({ title: "Dashboard" });

const toast = useToast();

const hour = new Date().getHours();
const greeting = hour < 11 ? "Good morning" : hour < 15 ? "Good afternoon" : hour < 19 ? "Good evening" : "Good night";
const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const stats = [
  { name: "Total Revenue", value: "Rp 125,4 jt", change: 12.5, icon: Wallet, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400", stroke: "#10b981", spark: [12, 18, 14, 22, 19, 26, 24, 32] },
  { name: "Total Orders", value: "1.234", change: 8.2, icon: ShoppingCart, tint: "bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400", stroke: "#6366f1", spark: [8, 12, 10, 14, 13, 17, 15, 19] },
  { name: "Products", value: "456", change: -2.4, icon: Package, tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400", stroke: "#f59e0b", spark: [20, 18, 19, 16, 17, 15, 16, 14] },
  { name: "Customers", value: "2.890", change: 15.3, icon: Users, tint: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400", stroke: "#0ea5e9", spark: [5, 9, 8, 12, 14, 13, 18, 21] },
];

const sparkPath = (data: number[], w = 96, h = 32) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  return data
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`)
    .join(" ");
};

// ---- Revenue chart -------------------------------------------------------
const ranges = {
  "7D": { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], revenue: [18, 24, 21, 30, 27, 35, 32], expense: [12, 14, 13, 18, 16, 20, 19] },
  "30D": { labels: ["W1", "W2", "W3", "W4"], revenue: [82, 96, 88, 112], expense: [54, 60, 58, 70] },
  "12M": { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], revenue: [62, 70, 68, 82, 78, 90, 96, 92, 104, 110, 118, 125], expense: [40, 44, 43, 50, 49, 55, 58, 57, 62, 64, 70, 72] },
} as const;
type RangeKey = keyof typeof ranges;
const range = ref<RangeKey>("12M");
const chart = computed(() => ranges[range.value]);

const W = 600;
const H = 220;
const chartMax = computed(() => Math.ceil(Math.max(...chart.value.revenue) / 20) * 20 + 10);
const point = (v: number, i: number, len: number) => [(i / (len - 1)) * W, H - (v / chartMax.value) * H] as const;
const linePath = (data: readonly number[]) =>
  data.map((v, i) => { const [x, y] = point(v, i, data.length); return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`; }).join(" ");
const areaPath = (data: readonly number[]) => `${linePath(data)} L${W},${H} L0,${H} Z`;
const gridLines = computed(() => [0, 0.25, 0.5, 0.75, 1].map((p) => ({ y: H - p * H, label: Math.round(p * chartMax.value) })));
const hover = ref<number | null>(null);
const onChartMove = (e: MouseEvent) => {
  const rect = (e.currentTarget as SVGElement).getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * (W + 46) - 36;
  const idx = Math.round((x / W) * (chart.value.labels.length - 1));
  hover.value = Math.min(Math.max(idx, 0), chart.value.labels.length - 1);
};
const totalRevenue = computed(() => chart.value.revenue.reduce((a, b) => a + b, 0));

// ---- Category donut ------------------------------------------------------
const categories = [
  { name: "Electronics", value: 38, color: "#6366f1" },
  { name: "Office Supplies", value: 26, color: "#0ea5e9" },
  { name: "Furniture", value: 21, color: "#10b981" },
  { name: "Others", value: 15, color: "#f59e0b" },
];
const R = 52;
const C = 2 * Math.PI * R;
const donut = computed(() => {
  let offset = 0;
  return categories.map((c) => {
    const len = (c.value / 100) * C;
    const seg = { ...c, dash: `${len - 3} ${C - len + 3}`, offset: -offset };
    offset += len;
    return seg;
  });
});

// ---- Tables & lists ------------------------------------------------------
const orders = [
  { id: "ORD-1043", customer: "PT. ABC Corp", date: "30 Dec 2026", amount: "Rp 5.500.000", status: "completed" },
  { id: "ORD-1042", customer: "CV. XYZ Trading", date: "30 Dec 2026", amount: "Rp 3.200.000", status: "processing" },
  { id: "ORD-1041", customer: "Toko Makmur Jaya", date: "29 Dec 2026", amount: "Rp 1.850.000", status: "pending" },
  { id: "ORD-1040", customer: "PT. Sukses Selalu", date: "29 Dec 2026", amount: "Rp 8.750.000", status: "completed" },
  { id: "ORD-1039", customer: "UD. Berkah Abadi", date: "28 Dec 2026", amount: "Rp 2.100.000", status: "cancelled" },
];
const statusVariant = { completed: "success", processing: "info", pending: "warning", cancelled: "danger" } as const;

const topProducts = [
  { name: "Laptop ProBook 14", sold: 182, revenue: "Rp 42,1 jt", pct: 92 },
  { name: "Office Chair Ergo", sold: 140, revenue: "Rp 18,6 jt", pct: 74 },
  { name: "Printer LaserJet M2", sold: 96, revenue: "Rp 12,3 jt", pct: 58 },
  { name: "Monitor 27\" 4K", sold: 71, revenue: "Rp 10,9 jt", pct: 41 },
];

const activities = [
  { who: "Siti Rahma", what: "approved purchase order", target: "PO-0318", time: "10 min ago", color: "bg-emerald-500" },
  { who: "Budi Santoso", what: "created invoice", target: "INV-2207", time: "42 min ago", color: "bg-primary-500" },
  { who: "Andi Wijaya", what: "updated stock for", target: "Laptop ProBook 14", time: "2 hours ago", color: "bg-amber-500" },
  { who: "Dewi Lestari", what: "added new supplier", target: "PT. Mitra Jaya", time: "Yesterday", color: "bg-sky-500" },
];

const quickActions = [
  { label: "New Order", icon: Plus, to: "/sales/orders", tint: "text-primary-600 bg-primary-50 dark:bg-primary-500/10 dark:text-primary-400" },
  { label: "Invoice", icon: FileText, to: "/sales/invoices", tint: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" },
  { label: "Customer", icon: UserPlus, to: "/sales/customers", tint: "text-sky-600 bg-sky-50 dark:bg-sky-500/10 dark:text-sky-400" },
  { label: "Purchase", icon: Truck, to: "/purchasing/orders", tint: "text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400" },
];
</script>

<template>
  <div>
    <UiPageHeader :title="`${greeting}, ${currentUser.name.split(' ')[0]} 👋`" description="Here's what's happening with your business today.">
      <template #actions>
        <span class="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 md:inline-flex">
          <CalendarDays class="h-4 w-4 text-gray-400" /> {{ today }}
        </span>
        <UiButton variant="outline" @click="toast.success('Export started', 'Your report will be ready in a moment.')">
          <Download class="h-4 w-4" /> Export
        </UiButton>
        <UiButton to="/sales/orders"><Plus class="h-4 w-4" /> New Order</UiButton>
      </template>
    </UiPageHeader>

    <!-- Stats -->
    <div class="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4 xl:gap-6">
      <div v-for="(s, i) in stats" :key="s.name" class="card animate-slide-up p-4 transition hover:-translate-y-0.5 hover:shadow-card sm:p-5" :style="{ animationDelay: `${i * 60}ms` }">
        <div class="flex items-start justify-between">
          <span :class="['flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11', s.tint]">
            <component :is="s.icon" class="h-5 w-5" />
          </span>
          <svg viewBox="0 0 96 32" class="hidden h-8 w-24 sm:block" fill="none">
            <path :d="sparkPath(s.spark)" :stroke="s.stroke" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <p class="mt-4 text-xs font-medium text-gray-500 dark:text-gray-400 sm:text-sm">{{ s.name }}</p>
        <div class="mt-1 flex flex-wrap items-end gap-x-2 gap-y-1">
          <p class="text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl">{{ s.value }}</p>
          <span :class="['mb-0.5 inline-flex items-center gap-0.5 text-xs font-semibold', s.change > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400']">
            <TrendingUp v-if="s.change > 0" class="h-3.5 w-3.5" />
            <TrendingDown v-else class="h-3.5 w-3.5" />
            {{ Math.abs(s.change) }}%
          </span>
        </div>
      </div>
    </div>

    <!-- Charts -->
    <div class="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 xl:grid-cols-3">
      <UiCard class="xl:col-span-2">
        <template #header>
          <div>
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
            <p class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
              Total <span class="font-semibold text-gray-900 dark:text-white">Rp {{ totalRevenue }} jt</span> in this period
            </p>
          </div>
        </template>
        <template #actions>
          <div class="flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
            <button
              v-for="r in (Object.keys(ranges) as RangeKey[])"
              :key="r"
              :class="['rounded-lg px-3 py-1 text-xs font-semibold transition', range === r ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400']"
              @click="range = r; hover = null"
            >
              {{ r }}
            </button>
          </div>
        </template>

        <div class="mb-4 flex items-center gap-5 text-xs text-gray-500 dark:text-gray-400">
          <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-primary-500" /> Revenue</span>
          <span class="flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-sky-400" /> Expense</span>
        </div>
        <div class="relative">
          <svg :viewBox="`-36 -10 ${W + 46} ${H + 34}`" class="h-auto w-full" @mousemove="onChartMove" @mouseleave="hover = null">
            <defs>
              <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stop-color="#6366f1" stop-opacity=".28" />
                <stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
              </linearGradient>
            </defs>
            <g v-for="g in gridLines" :key="g.y">
              <line x1="0" :x2="W" :y1="g.y" :y2="g.y" class="stroke-gray-200 dark:stroke-gray-800" stroke-dasharray="4 4" />
              <text x="-10" :y="g.y + 4" text-anchor="end" class="fill-gray-400 text-[13px]">{{ g.label }}</text>
            </g>
            <text v-for="(l, i) in chart.labels" :key="l" :x="point(0, i, chart.labels.length)[0]" :y="H + 20" text-anchor="middle" class="fill-gray-400 text-[13px]">{{ l }}</text>
            <path :d="areaPath(chart.revenue)" fill="url(#rev)" />
            <path :d="linePath(chart.expense)" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
            <path :d="linePath(chart.revenue)" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
            <g v-if="hover !== null">
              <line :x1="point(0, hover, chart.labels.length)[0]" :x2="point(0, hover, chart.labels.length)[0]" y1="0" :y2="H" class="stroke-gray-300 dark:stroke-gray-700" />
              <circle :cx="point(chart.revenue[hover]!, hover, chart.labels.length)[0]" :cy="point(chart.revenue[hover]!, hover, chart.labels.length)[1]" r="5" fill="#6366f1" stroke="white" stroke-width="2" />
            </g>
          </svg>
          <div
            v-if="hover !== null"
            class="pointer-events-none absolute top-0 -translate-x-1/2 rounded-xl bg-gray-900 px-3 py-2 text-xs text-white shadow-lg dark:bg-gray-700"
            :style="{ left: `${(36 + point(0, hover, chart.labels.length)[0]) / (W + 46) * 100}%` }"
          >
            <p class="font-semibold">{{ chart.labels[hover] }}</p>
            <p class="text-white/80">Revenue: Rp {{ chart.revenue[hover] }} jt</p>
            <p class="text-white/80">Expense: Rp {{ chart.expense[hover] }} jt</p>
          </div>
        </div>
      </UiCard>

      <UiCard title="Sales by Category" description="This month">
        <div class="flex flex-col items-center gap-6 sm:flex-row xl:flex-col">
          <div class="relative h-44 w-44 shrink-0">
            <svg viewBox="0 0 128 128" class="h-full w-full -rotate-90">
              <circle cx="64" cy="64" :r="R" fill="none" class="stroke-gray-100 dark:stroke-gray-800" stroke-width="14" />
              <circle v-for="d in donut" :key="d.name" cx="64" cy="64" :r="R" fill="none" :stroke="d.color" stroke-width="14" stroke-linecap="round" :stroke-dasharray="d.dash" :stroke-dashoffset="d.offset" />
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <p class="text-2xl font-bold text-gray-900 dark:text-white">1.234</p>
              <p class="text-xs text-gray-500">orders</p>
            </div>
          </div>
          <ul class="w-full space-y-3">
            <li v-for="c in categories" :key="c.name" class="flex items-center gap-3 text-sm">
              <span class="h-3 w-3 rounded-full" :style="{ background: c.color }" />
              <span class="flex-1 text-gray-600 dark:text-gray-300">{{ c.name }}</span>
              <span class="font-semibold text-gray-900 dark:text-white">{{ c.value }}%</span>
            </li>
          </ul>
        </div>
      </UiCard>
    </div>

    <!-- Orders + side widgets -->
    <div class="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 xl:grid-cols-3">
      <UiCard title="Recent Orders" description="Latest 5 transactions" flush class="xl:col-span-2">
        <template #actions>
          <UiButton variant="ghost" size="sm" to="/sales/orders">View all <ArrowRight class="h-4 w-4" /></UiButton>
        </template>

        <!-- Desktop table -->
        <div class="hidden overflow-x-auto md:block">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-100 text-left text-xs uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-400">
                <th class="px-6 py-3 font-medium">Order</th>
                <th class="px-6 py-3 font-medium">Customer</th>
                <th class="px-6 py-3 font-medium">Date</th>
                <th class="px-6 py-3 font-medium">Amount</th>
                <th class="px-6 py-3 font-medium">Status</th>
                <th class="px-6 py-3" />
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
              <tr v-for="o in orders" :key="o.id" class="transition hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td class="px-6 py-3.5 font-medium text-gray-900 dark:text-white">{{ o.id }}</td>
                <td class="px-6 py-3.5">
                  <div class="flex items-center gap-3">
                    <UiAvatar :name="o.customer" size="xs" />
                    <span class="text-gray-700 dark:text-gray-300">{{ o.customer }}</span>
                  </div>
                </td>
                <td class="px-6 py-3.5 text-gray-500 dark:text-gray-400">{{ o.date }}</td>
                <td class="px-6 py-3.5 font-medium text-gray-900 dark:text-white">{{ o.amount }}</td>
                <td class="px-6 py-3.5"><UiBadge :variant="statusVariant[o.status as keyof typeof statusVariant]" dot class="capitalize">{{ o.status }}</UiBadge></td>
                <td class="px-6 py-3.5 text-right">
                  <UiButton variant="ghost" size="sm" square aria-label="More"><MoreHorizontal class="h-4 w-4" /></UiButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile list -->
        <ul class="divide-y divide-gray-100 dark:divide-gray-800 md:hidden">
          <li v-for="o in orders" :key="o.id" class="flex items-center gap-3 px-5 py-3.5">
            <UiAvatar :name="o.customer" size="sm" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-gray-900 dark:text-white">{{ o.customer }}</p>
              <p class="text-xs text-gray-500">{{ o.id }} · {{ o.date }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ o.amount }}</p>
              <UiBadge :variant="statusVariant[o.status as keyof typeof statusVariant]" class="mt-1 capitalize">{{ o.status }}</UiBadge>
            </div>
          </li>
        </ul>
      </UiCard>

      <div class="space-y-4 sm:space-y-6">
        <UiCard title="Quick Actions">
          <div class="grid grid-cols-4 gap-2 xl:grid-cols-2">
            <NuxtLink
              v-for="a in quickActions"
              :key="a.label"
              :to="a.to"
              class="flex flex-col items-center gap-2 rounded-xl border border-gray-100 p-3 text-center text-xs font-medium text-gray-700 transition hover:border-primary-200 hover:bg-primary-50/40 dark:border-gray-800 dark:text-gray-300 dark:hover:border-primary-500/30 dark:hover:bg-primary-500/5 sm:text-sm"
            >
              <span :class="['flex h-10 w-10 items-center justify-center rounded-xl', a.tint]"><component :is="a.icon" class="h-5 w-5" /></span>
              {{ a.label }}
            </NuxtLink>
          </div>
        </UiCard>

        <UiCard title="Top Products">
          <ul class="space-y-4">
            <li v-for="p in topProducts" :key="p.name">
              <div class="flex items-center justify-between text-sm">
                <span class="truncate font-medium text-gray-900 dark:text-white">{{ p.name }}</span>
                <span class="text-gray-500 dark:text-gray-400">{{ p.revenue }}</span>
              </div>
              <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full bg-gradient-to-r from-primary-500 to-violet-500" :style="{ width: `${p.pct}%` }" />
              </div>
              <p class="mt-1 text-xs text-gray-400">{{ p.sold }} units sold</p>
            </li>
          </ul>
        </UiCard>
      </div>
    </div>

    <!-- Activity -->
    <UiCard title="Recent Activity" class="mt-4 sm:mt-6">
      <ol class="relative space-y-5 border-l border-gray-200 pl-6 dark:border-gray-800">
        <li v-for="a in activities" :key="a.target" class="relative">
          <span :class="['absolute -left-[31px] top-1 h-3 w-3 rounded-full ring-4 ring-white dark:ring-gray-900', a.color]" />
          <p class="text-sm text-gray-600 dark:text-gray-300">
            <span class="font-semibold text-gray-900 dark:text-white">{{ a.who }}</span> {{ a.what }}
            <span class="font-medium text-primary-600 dark:text-primary-400">{{ a.target }}</span>
          </p>
          <p class="mt-0.5 text-xs text-gray-400">{{ a.time }}</p>
        </li>
      </ol>
    </UiCard>
  </div>
</template>
