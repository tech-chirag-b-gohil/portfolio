"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Copy } from "lucide-react";
import styles from "./CopyMenu.module.scss";

const HOLD_MS = 550;

function selectedText(link) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || (link && !selection.containsNode(link, true))) return "";
  return selection.toString();
}

export default function CopyMenu() {
  const [menu, setMenu] = useState(null);
  const [notice, setNotice] = useState(null);
  const popup = useRef(null);

  async function copy(text, dialog) {
    setMenu(null);
    try {
      await navigator.clipboard.writeText(text);
      setNotice({ message: "Copied to clipboard", dialog });
    } catch {
      setNotice({ message: "Couldn’t copy to clipboard", dialog });
    }
  }

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 1800);
    return () => clearTimeout(timer);
  }, [notice]);

  useLayoutEffect(() => {
    if (!menu) return;
    const node = popup.current;
    const { width, height } = node.getBoundingClientRect();
    node.style.left = Math.max(8, Math.min(menu.x + 4, window.innerWidth - width - 8)) + "px";
    node.style.top = Math.max(8, Math.min(menu.y + 6, window.innerHeight - height - 8)) + "px";
    (node.querySelector("button:enabled") || node).focus({ preventScroll: true });
  }, [menu]);

  useEffect(() => {
    let press;
    let heldLink;
    let origin;
    function cancelPress() {
      clearTimeout(press?.timer);
      press = null;
    }
    function dismiss() {
      cancelPress();
      setMenu(null);
    }
    function openMenu(x, y, text, dialog) {
      origin = document.activeElement;
      setNotice(null);
      setMenu({ x, y, text, dialog });
    }
    function onHold() {
      clearTimeout(press.timer);
      heldLink = press.link;
      const dialog = heldLink.closest("dialog");
      if (press.text.trim()) return openMenu(press.clientX, press.clientY, press.text, dialog);
      // Some touch browsers only grant clipboard access on release.
      if (navigator.userActivation?.isActive) {
        copy(heldLink.href, dialog);
      } else {
        press.copyOnRelease = true;
      }
    }
    function onPointerDown(event) {
      heldLink = null;
      if (popup.current?.contains(event.target)) return;
      dismiss();
      const link = event.target.closest("a[href]");
      if (!link || !event.isPrimary || event.pointerType === "mouse" || event.button !== 0) return;
      const { clientX, clientY, pointerId } = event;
      // Snapshot before a long press can trigger native text selection.
      press = { link, clientX, clientY, pointerId, text: selectedText(link), timer: setTimeout(onHold, HOLD_MS) };
    }
    function onMove(event) {
      if (!press || event.pointerId !== press.pointerId) return;
      if (Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY) > 10) cancelPress();
    }
    function onPointerUp(event) {
      if (!press || event.pointerId !== press.pointerId) return;
      if (press.copyOnRelease) copy(press.link.href, press.link.closest("dialog"));
      cancelPress();
    }
    function onClick(event) {
      // A long press can produce a synthetic click after the finger lifts.
      if (heldLink?.contains(event.target) && event.detail !== 0) {
        event.preventDefault();
        event.stopPropagation();
        heldLink = null;
      }
    }
    function onContextMenu(event) {
      const link = event.target.closest("a[href]");
      if (!link && event.pointerType === "touch") return;
      event.preventDefault();
      if (popup.current?.contains(event.target)) return;
      const dialog = event.target.closest("dialog");
      if (link && link === heldLink) return;
      if (link && press?.link === link) return onHold();
      const text = selectedText(link);
      if (link && !text.trim()) return copy(link.href, dialog);
      openMenu(event.clientX, event.clientY, text, dialog);
    }
    function onKeyDown(event) {
      if (!popup.current) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        dismiss();
        origin?.focus({ preventScroll: true });
      } else if (event.key === "Tab") dismiss();
    }

    const controller = new AbortController();
    const options = { signal: controller.signal, capture: true };
    document.addEventListener("pointerdown", onPointerDown, options);
    document.addEventListener("pointermove", onMove, options);
    document.addEventListener("pointerup", onPointerUp, options);
    document.addEventListener("pointercancel", cancelPress, options);
    document.addEventListener("click", onClick, options);
    document.addEventListener("contextmenu", onContextMenu, options);
    document.addEventListener("keydown", onKeyDown, options);
    document.addEventListener("close", dismiss, options);
    document.addEventListener("scroll", dismiss, options);
    window.addEventListener("resize", dismiss, options);
    window.addEventListener("blur", dismiss, { signal: controller.signal });
    return () => {
      cancelPress();
      controller.abort();
    };
  }, []);

  // Native modal dialogs sit above the page and make other controls inert.
  const host = menu?.dialog || notice?.dialog;
  const ui = <>
    {menu && (
      <section className={styles.menu} ref={popup} role="menu" aria-label="Text actions" tabIndex={-1}>
        <button className={styles.copy} role="menuitem" disabled={!menu.text.trim()} onClick={() => copy(menu.text, menu.dialog)}>
          <Copy size={16} aria-hidden="true" /> Copy
        </button>
      </section>
    )}
    <span className={styles.notice} role="status">{notice?.message}</span>
  </>;
  return host ? createPortal(ui, host) : ui;
}
