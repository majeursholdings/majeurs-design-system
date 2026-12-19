"use client";
import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { Icon, type IconName } from "../../lib/icons";
import { useMotion } from "../../lib/motion";
import { Button } from "../Button/Button";
import "../../styles/base.css";
import "./InternalFollowUpMenu.css";

export type FollowUpKind = "email" | "whatsapp" | "call" | "open";

export interface InternalFollowUpMenuProps {
  /** Client name, used in the accessible label. */
  client: string;
  email?: boolean;
  whatsapp?: boolean;
  phone?: boolean;
  /** Small text on the right of the Call item, e.g. the number. */
  phoneLabel?: string;
  /** Adds a separator and an "open" item (e.g. View client). */
  open?: { label: string; onSelect?: () => void };
  onSelect?: (kind: FollowUpKind) => void;
  /** Called after a contact channel was chosen (not for "open"), e.g. to log the follow-up. */
  onFollowed?: () => void;
  size?: "sm" | "md";
  className?: string;
}

export function InternalFollowUpMenu({ client, email, whatsapp, phone, phoneLabel, open, onSelect, onFollowed, size = "sm", className }: InternalFollowUpMenuProps) {
  const [isOpen, setOpen] = useState(false);
  const trig = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const m = useMotion();
  const iconSize = size === "sm" ? 16 : 20;
  const items = () => (list.current ? Array.from(list.current.querySelectorAll<HTMLElement>("[role=menuitem]:not(:disabled)")) : []);
  function pick(kind: FollowUpKind, extra?: () => void) {
    setOpen(false);
    onSelect?.(kind);
    if (kind !== "open") onFollowed?.();
    extra?.();
  }
  function onKey(e: KeyboardEvent) {
    if (!isOpen) return;
    if (e.key === "Escape") {
      setOpen(false);
      trig.current?.focus();
      return;
    }
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const it = items();
    if (!it.length) return;
    it[(it.indexOf(document.activeElement as HTMLElement) + step + it.length) % it.length].focus();
  }
  function mi(kind: FollowUpKind, icon: IconName, label: string, side?: string) {
    return (
      <button type="button" role="menuitem" className="mji-menu__item" onClick={() => pick(kind)}>
        <Icon name={icon} size={16} />
        {label}
        {side ? <span className="mji-menu__side">{side}</span> : null}
      </button>
    );
  }
  return (
    <div className={cx("mji mji-menuwrap", className)} onKeyDown={onKey} onBlur={(e: FocusEvent<HTMLDivElement>) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}>
      <Button
        ref={trig as React.Ref<HTMLButtonElement | HTMLAnchorElement>}
        variant="secondary"
        size={size}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Follow up with ${client}`}
        title={`Follow up with ${client}`}
        onClick={() => {
          const n = !isOpen;
          setOpen(n);
          if (n) setTimeout(() => items()[0]?.focus(), 0);
        }}
      >
        <Icon name="wa" size={iconSize} />
        Follow up
        <Icon name="chevD" size={iconSize} />
      </Button>
      <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="menu"
          ref={list}
          role="menu"
          className="mji-menu"
          onMouseDown={(e) => e.preventDefault()}
          initial={m.reduce ? false : { opacity: 0, scale: 0.97, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -4 }}
          transition={m.quick}
        >
          {email ? mi("email", "mail", "Email") : null}
          {whatsapp ? mi("whatsapp", "wa", "WhatsApp", "Preferred") : null}
          {phone ? mi("call", "phone", "Call", phoneLabel) : null}
          {open ? <div role="separator" className="mji-menu__sep" /> : null}
          {open ? (
            <button type="button" role="menuitem" className="mji-menu__item" onClick={() => pick("open", open.onSelect)}>
              <Icon name="eye" size={16} />
              {open.label}
            </button>
          ) : null}
        </motion.div>
      ) : null}
      </AnimatePresence>
    </div>
  );
}
