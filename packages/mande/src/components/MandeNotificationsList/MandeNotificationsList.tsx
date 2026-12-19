"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { useMotionPrefs } from "../../lib/motion";
import { MandeUserAvatar } from "../MandeUserAvatar/MandeUserAvatar";
import "../../styles/base.css";
import "./MandeNotificationsList.css";

export type MandeNotification = {
  id: string | number;
  message: string;
  timestamp: string;
  isRead: boolean;
  /** Shows that person's avatar instead of the leaf icon. */
  avatarName?: string;
  link?: { label: string; href?: string };
};

export type MandeNotificationsListProps = {
  items: MandeNotification[];
  loading?: boolean;
  error?: string;
  /** Rendered under the list (e.g. a "See all" link). */
  footer?: ReactNode;
  onRead?: (id: MandeNotification["id"]) => void;
  onMarkAllAsRead?: () => void;
  className?: string;
};

/** The notifications list shown in the bell's dropdown on desktop and full screen on phones. Rows fade and slide in with a short stagger. Unread rows are marked read on click. */
export function MandeNotificationsList({ items: initial, loading, error, footer, onRead, onMarkAllAsRead, className }: MandeNotificationsListProps) {
  const [items, setItems] = useState(initial);
  useEffect(() => setItems(initial), [initial]);
  const { reduce, fast } = useMotionPrefs();
  const hasUnread = items.some((i) => !i.isRead);

  function mark(id: MandeNotification["id"]) {
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, isRead: true } : i)));
    onRead?.(id);
  }
  function markAll() {
    setItems((cur) => cur.map((i) => ({ ...i, isRead: true })));
    onMarkAllAsRead?.();
  }

  return (
    <div className={cx("mjm mjm-notes", className)}>
      <div className="mjm-notes__head">
        <h2>Notifications</h2>
        <button type="button" onClick={markAll} disabled={!!loading || !hasUnread}>
          Mark all as read
        </button>
      </div>
      {loading ? (
        <ul className="mjm-notes__list" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="mjm-note">
              <i className="mjm-skel mjm-note__sk-av" />
              <div className="mjm-col mjm-note__sk-col">
                <i className="mjm-skel" style={{ height: 16, width: "100%" }} />
                <i className="mjm-skel" style={{ height: 16, width: "66%" }} />
                <i className="mjm-skel" style={{ height: 12, width: 56 }} />
              </div>
            </li>
          ))}
        </ul>
      ) : error ? (
        <p role="alert" className="mjm-notes__empty mjm-notes__empty--err">
          {error}
        </p>
      ) : !items.length ? (
        <p className="mjm-notes__empty">You&apos;re all caught up.</p>
      ) : (
        <ul className="mjm-notes__list">
          {items.map((it, idx) => (
            <motion.li
              key={it.id}
              className={cx("mjm-note", !it.isRead && "mjm-note--unread")}
              onClick={() => !it.isRead && mark(it.id)}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...fast, duration: reduce ? 0 : 0.22, delay: reduce ? 0 : Math.min(idx, 8) * 0.04 }}
            >
              {it.avatarName ? (
                <MandeUserAvatar name={it.avatarName} size={36} fontSize={14} />
              ) : (
                <span className="mjm-note__leaf">
                  <MjmIcon name="leaf" size={16} strokeWidth={1.75} />
                </span>
              )}
              <div className="mjm-note__main">
                <p className="mjm-note__msg">
                  {it.message}
                  {it.link ? (
                    <>
                      {" "}
                      <a href={it.link.href ?? "#"} className="mjm-note__link" onClick={() => mark(it.id)}>
                        {it.link.label}
                      </a>
                    </>
                  ) : null}
                </p>
                <span className="mjm-note__time">{it.timestamp}</span>
              </div>
              <span className={cx("mjm-note__dot", it.isRead && "is-read")} aria-hidden="true" />
              {!it.isRead ? <span className="mjm-sr">Unread</span> : null}
            </motion.li>
          ))}
        </ul>
      )}
      {footer}
    </div>
  );
}
