"use client";

import { useEffect } from "react";

// The prototype's living background: a 3D scene (three.js + public/cipher/world.js) that moves
// its object into whatever element on the page has data-w="core|matrix|money|tarot|number|road",
// and the glowing star (public/cipher/star.js) drawn into canvas[data-fx]. Both are plain
// scripts that watch the DOM, so they're loaded once and keep working across page changes.
const SCRIPTS = ["/cipher/three.min.js", "/cipher/world.js", "/cipher/star.js"];

let started = false;

function load(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(src));
    document.body.appendChild(s);
  });
}

export default function CipherWorld() {
  useEffect(() => {
    if (started) return;
    started = true;
    // After the page is usable: the 3D library is large and only decorates.
    const run = () =>
      SCRIPTS.reduce((p, src) => p.then(() => load(src)), Promise.resolve()).catch(() => {
        document.documentElement.classList.add("no3d");
      });
    if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 1500 });
    else setTimeout(run, 300);

    // Gold sparks on tap for anything marked data-burst, as on the prototype's buttons and star.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-burst]");
      const burst = (window as unknown as { burst?: (el: Element) => void }).burst;
      if (el && burst && !(el as HTMLButtonElement).disabled) burst(el);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
