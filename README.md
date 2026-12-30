# ERP System

> **Status: In Development**

Sistem ERP (Enterprise Resource Planning) berbasis web menggunakan Nuxt 4 dan Tailwind CSS.

## Tech Stack

- **Framework**: Nuxt 4
- **UI**: Tailwind CSS
- **Icons**: Lucide Vue

## Setup

```bash
# Install dependencies
yarn install

# Copy environment file
cp .env.example .env

# Run development server
yarn dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Environment Variables

```env
NUXT_PUBLIC_APP_NAME="ERP System"
NUXT_PUBLIC_APP_URL="http://localhost:3000"
NUXT_PUBLIC_API_URL="http://localhost:3001/api"
```

## Struktur Project

```
app/
├── assets/css/main.css      # Tailwind base + utility classes (.card, .input, .label, ...)
├── components/
│   ├── auth/                # Komponen halaman auth (SocialButtons)
│   ├── layout/              # Sidebar, Navbar, Footer, BottomNav (mobile), SearchPalette (⌘K)
│   └── ui/                  # Button, Card, Input, Select, Switch, Badge, Avatar, Alert,
│                            # Modal, ConfirmDialog, ToastContainer, Dropdown, PageHeader, Logo
├── composables/             # useTheme, useSidebar, useToast, useConfirm
├── layouts/                 # default (dashboard shell), auth (split screen)
├── plugins/theme.client.ts  # Inisialisasi tema light / dark / system
├── utils/navigation.ts      # Definisi menu sidebar & data user
└── pages/                   # index, profile, settings, auth/*, ui/alerts, ui/modals, 404
```

## Penggunaan Cepat

```ts
// Toast
const toast = useToast()
toast.success('Tersimpan', 'Perubahan berhasil disimpan.')

// Confirm dialog (promise based)
const { confirm } = useConfirm()
if (await confirm({ title: 'Hapus data?', variant: 'danger' })) { /* ... */ }
```

Pages memakai layout `default` otomatis. Untuk halaman auth gunakan
`definePageMeta({ layout: 'auth' })`, dan set judul dengan `useHead({ title: '...' })`.

## Progress

- [x] Base layout responsif (Sidebar collapsible, Navbar, Bottom nav mobile, Footer)
- [x] Dark / Light / System mode
- [x] Command palette pencarian menu (⌘K / Ctrl+K)
- [x] Dashboard page (stats, chart, orders, aktivitas)
- [x] Login, Register, Forgot password
- [x] User profile & Settings
- [x] Alert, Toast, Modal & Confirm dialog
- [ ] Authentication (API)
- [ ] Inventory module
- [ ] Sales module
- [ ] Purchasing module
- [ ] Finance module
- [ ] HR module

## License

Private - All rights reserved
