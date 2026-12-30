export type ConfirmVariant = "danger" | "warning" | "success" | "info";

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
}

interface ConfirmState {
  open: boolean;
  options: ConfirmOptions;
}

let resolver: ((value: boolean) => void) | null = null;

/**
 * Promise based confirm dialog.
 *
 *   const { confirm } = useConfirm()
 *   if (await confirm({ title: 'Delete item?', variant: 'danger' })) { ... }
 */
export function useConfirm() {
  const state = useState<ConfirmState>("confirm-dialog", () => ({
    open: false,
    options: { title: "" },
  }));

  const confirm = (options: ConfirmOptions) =>
    new Promise<boolean>((resolve) => {
      resolver?.(false);
      resolver = resolve;
      state.value = { open: true, options };
    });

  const resolve = (value: boolean) => {
    state.value = { ...state.value, open: false };
    resolver?.(value);
    resolver = null;
  };

  return { state, confirm, resolve };
}
