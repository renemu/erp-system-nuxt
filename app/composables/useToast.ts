export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: number;
  type: ToastType;
  title: string;
  message?: string;
  /** ms, 0 = sticky */
  duration: number;
}

let seed = 0;

export function useToast() {
  const toasts = useState<Toast[]>("toasts", () => []);

  const remove = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  };

  const add = (toast: Partial<Toast> & { title: string }) => {
    const id = ++seed;
    const item: Toast = { type: "info", duration: 4000, ...toast, id };
    toasts.value = [...toasts.value, item].slice(-5);
    if (item.duration > 0 && import.meta.client) {
      setTimeout(() => remove(id), item.duration);
    }
    return id;
  };

  const make = (type: ToastType) => (title: string, message?: string, duration?: number) =>
    add({ type, title, message, ...(duration !== undefined ? { duration } : {}) });

  return {
    toasts,
    add,
    remove,
    success: make("success"),
    error: make("error"),
    warning: make("warning"),
    info: make("info"),
  };
}
