"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const options = [
  { locale: "es", label: "Español", short: "ES" },
  { locale: "en", label: "English", short: "EN" },
] as const;

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const current = options.find((option) => option.locale === locale) ?? options[0];

  function close(focusButton = false) {
    if (!open) return;
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (focusButton) button.current?.focus();
    }, 160);
  }

  useEffect(() => {
    if (!open) return;
    let timer = 0;
    const onPointer = (event: PointerEvent) => {
      if (root.current?.contains(event.target as Node)) return;
      setClosing(true);
      timer = window.setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, 160);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.clearTimeout(timer);
    };
  }, [open]);

  function select(next: Locale) {
    setOpen(false);
    setClosing(false);
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  function onButtonKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setClosing(false);
      setOpen(true);
    }
  }

  function onMenuKey(event: KeyboardEvent<HTMLUListElement>) {
    const items = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button")];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = items[(index + direction + items.length) % items.length];
      next?.focus();
    }
    if (event.key === "Tab") close();
  }

  return (
    <div className="lang" ref={root}>
      <button
        ref={button}
        type="button"
        className="lang-button"
        aria-haspopup="listbox"
        aria-expanded={open && !closing}
        aria-controls={menuId}
        aria-label={`${t("language")}: ${current.short}`}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={onButtonKey}
      >
        <Globe size={15} aria-hidden="true" />
        {current.short}
      </button>
      {open && (
        <ul
          id={menuId}
          className="lang-menu"
          role="listbox"
          aria-label={t("language")}
          data-state={closing ? "closed" : "open"}
          onKeyDown={onMenuKey}
        >
          {options.map((option) => (
            <li key={option.locale} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={option.locale === locale}
                autoFocus={option.locale === locale}
                onClick={() => select(option.locale)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
