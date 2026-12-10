"use client";

import { useLayoutEffect } from "react";

export function LocaleHtmlLang({ locale }: { locale: string }) {
  useLayoutEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "es-CR";
  }, [locale]);

  return null;
}
