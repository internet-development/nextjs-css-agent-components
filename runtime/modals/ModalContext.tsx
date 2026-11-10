import * as React from 'react';

export interface ModalProviderProps {
  children?: React.ReactNode;
}

/** NOTE(@elijaharita): a modal component can either be a regular functional
 * component, or one with a forwarded ref that can be supplied to
 * `React.useImperativeHandle()` to customize properties of the modal that will
 * be used by the modal manager (see `ModalRef`).
 */
export type ModalComponent<P = {}> = React.ComponentType<React.PropsWithoutRef<P & CommonModalProps> & React.RefAttributes<ModalRef>>;

export interface ModalState {
  key: string;
  component: ModalComponent<CommonModalProps>;
  props: object;
}

export interface ModalRef {
  getUnmountDelayMS?: () => number;
}

export interface CommonModalProps {
  isClosing: boolean;
  onClose: () => void;
}

interface ModalContextType {
  modalRefs: React.MutableRefObject<{ [key: string]: ModalRef | undefined }>;
  active: ModalState | null;
  closing: { [key: string]: ModalState };
  open: <P>(component: ModalComponent<P>, props: P) => string;
  close: (key?: string) => void;
}

export const ModalContext = React.createContext<ModalContextType | null>(null);

function newModalState(): ModalState | null {
  return null;
}

/**
 * NOTE(@elijaharita):
 *
 * Provides a context that allows any of its descendants to control modals via
 * `useModal()`. Must be paired with `<GlobalModalManager />` in order for modals to
 * show up.
 *
 * A modal is a popup component that must be dismissed / completed before the
 * user is able to interact with the rest of the application again. Examples of
 * modals include toggleable sidebars, error popups, or dropdown menus.
 *
 * Modals are mutually exclusive. Opening a new modal will cause the previous
 * one to be closed.
 * */
export function ModalProvider({ children }: ModalProviderProps) {
  const [activeModal, setActiveModal] = React.useState(newModalState);
  const [closingModals, setClosingModals] = React.useState<{ [key: string]: ModalState }>({});

  const modalRefs = React.useRef<{ [key: string]: ModalRef | undefined }>({});
  const activeModalRef = React.useRef<ModalState | null>(null);
  const timeoutsRef = React.useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const keyCounterRef = React.useRef(0);

  React.useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
      timeouts.clear();
    };
  }, []);

  const close = React.useCallback((key?: string) => {
    const current = activeModalRef.current;
    if (!current) return;
    if (key && current.key !== key) return;

    activeModalRef.current = null;
    setActiveModal(null);
    setClosingModals((prev) => ({ ...prev, [current.key]: current }));

    const removeClosingModal = () => {
      setClosingModals((prev) => {
        const { [current.key]: _, ...filtered } = prev;
        return filtered;
      });
    };

    const ms = modalRefs.current[current.key]?.getUnmountDelayMS?.() ?? 0;
    if (!ms) {
      removeClosingModal();
      return;
    }

    const timeout = setTimeout(() => {
      timeoutsRef.current.delete(timeout);
      removeClosingModal();
    }, ms);
    timeoutsRef.current.add(timeout);
  }, []);

  const open = React.useCallback(
    (component, props) => {
      close();

      keyCounterRef.current += 1;
      const key = `modal-${keyCounterRef.current}`;

      if (component) {
        const next = { key, component, props: props || {} };
        activeModalRef.current = next;
        setActiveModal(next);
      }

      return key;
    },
    [close]
  );

  const value = React.useMemo(() => ({ active: activeModal, closing: closingModals, modalRefs, open, close }), [activeModal, closingModals, open, close]);

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export interface ModalHandle {
  open: <P>(component: ModalComponent<P>, props?: P) => string;
  close: (key?: string) => void;
  active: ModalState | null;
}

export function useModals(): ModalHandle {
  const context = React.useContext(ModalContext);

  if (!context) {
    throw new Error('Modal context is absent');
  }

  return { open: context.open, close: context.close, active: context.active };
}
