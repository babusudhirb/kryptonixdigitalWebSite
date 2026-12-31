"use client";

import { useDialog, type DialogKind } from "./DialogProvider";

/**
 * A button that opens one of the page's dialogs. Being the only interactive
 * part of most sections, it is what lets those sections stay server components.
 */
export function DialogButton({
  kind,
  payload,
  children,
  ...rest
}: {
  kind: DialogKind;
  /** See `open` in DialogProvider. */
  payload?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type">) {
  const { open } = useDialog();

  return (
    <button type="button" onClick={() => open(kind, payload)} {...rest}>
      {children}
    </button>
  );
}
