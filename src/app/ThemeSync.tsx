"use client";
import { useEffect } from "react";

// Ana sayfadaki tema mantığıyla uyumlu: localStorage("theme") varsa onu,
// yoksa tarayıcının tercihini (prefers-color-scheme) uygular.
// Hukuk sayfalarına doğrudan gelindiğinde metin zeminle uyumlu kalır.
export default function ThemeSync() {
  useEffect(() => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", dark);
  }, []);
  return null;
}
