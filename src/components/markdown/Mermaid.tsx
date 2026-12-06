"use client";

import { useEffect } from "react";

/** 本文内の .mermaid 要素を図に変換する（mermaid はブラウザでのみ読み込む） */
export default function Mermaid() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      ".markdown .mermaid:not([data-processed])",
    );
    if (nodes.length === 0) return;

    const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    import("mermaid").then(({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: dark ? "dark" : "neutral",
        fontFamily: "inherit",
      });
      mermaid.run({ nodes });
    });
  }, []);

  return null;
}
