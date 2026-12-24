"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/** Native modal dialog: the browser keeps focus inside, closes on Escape and restores focus. */
export function ModalDialog({ label, className, onClose, children }: {
  label: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: close() must run while the dialog is still in the page, or focus is not restored.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`m-0 h-dvh max-h-none w-screen max-w-none ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {children}
    </dialog>
  );
}
