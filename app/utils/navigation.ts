import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Wallet,
  Users,
  BarChart3,
  FileText,
  UserCircle,
  Settings,
  BellRing,
  AppWindow,
  HelpCircle,
} from "lucide-vue-next";
import type { Component } from "vue";

export interface NavChild {
  name: string;
  path: string;
}

export interface NavItem {
  name: string;
  icon: Component;
  path?: string;
  badge?: string;
  children?: NavChild[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navigation: NavSection[] = [
  {
    title: "Menu",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/" },
      {
        name: "Inventory",
        icon: Package,
        children: [
          { name: "Products", path: "/inventory/products" },
          { name: "Categories", path: "/inventory/categories" },
          { name: "Stock", path: "/inventory/stock" },
          { name: "Warehouses", path: "/inventory/warehouses" },
        ],
      },
      {
        name: "Sales",
        icon: ShoppingCart,
        badge: "12",
        children: [
          { name: "Orders", path: "/sales/orders" },
          { name: "Invoices", path: "/sales/invoices" },
          { name: "Customers", path: "/sales/customers" },
          { name: "Quotations", path: "/sales/quotations" },
        ],
      },
      {
        name: "Purchasing",
        icon: Truck,
        children: [
          { name: "Purchase Orders", path: "/purchasing/orders" },
          { name: "Suppliers", path: "/purchasing/suppliers" },
          { name: "Receiving", path: "/purchasing/receiving" },
        ],
      },
      {
        name: "Finance",
        icon: Wallet,
        children: [
          { name: "Accounts", path: "/finance/accounts" },
          { name: "Transactions", path: "/finance/transactions" },
          { name: "Reports", path: "/finance/reports" },
        ],
      },
      {
        name: "HR",
        icon: Users,
        children: [
          { name: "Employees", path: "/hr/employees" },
          { name: "Departments", path: "/hr/departments" },
          { name: "Attendance", path: "/hr/attendance" },
          { name: "Payroll", path: "/hr/payroll" },
        ],
      },
      { name: "Reports", icon: BarChart3, path: "/reports" },
      { name: "Documents", icon: FileText, path: "/documents" },
    ],
  },
  {
    title: "UI Components",
    items: [
      { name: "Alerts & Toasts", icon: BellRing, path: "/ui/alerts" },
      { name: "Modals & Dialogs", icon: AppWindow, path: "/ui/modals" },
    ],
  },
  {
    title: "Account",
    items: [
      { name: "My Profile", icon: UserCircle, path: "/profile" },
      { name: "Settings", icon: Settings, path: "/settings" },
      { name: "Help Center", icon: HelpCircle, path: "/help" },
    ],
  },
];

/** Flat list of every navigable link — used by the search palette */
export const flatNavigation = navigation.flatMap((section) =>
  section.items.flatMap((item) =>
    item.children
      ? item.children.map((c) => ({
          name: c.name,
          path: c.path,
          group: item.name,
          icon: item.icon,
        }))
      : [
          {
            name: item.name,
            path: item.path!,
            group: section.title,
            icon: item.icon,
          },
        ],
  ),
);

/** Mock signed-in user (replace with auth store later) */
export const currentUser = {
  name: "Renemu",
  email: "rene@erp-system.id",
  role: "Administrator",
  avatar: "",
};
