"use client";

import { useEffect } from "react";

// hjkl, gg and G move focus between the project links in the list with the
// given id. Enter then opens the focused link natively; Escape lets go of it.
export default function VimKeys({ listId }: { listId: string }) {
  useEffect(() => {
    let lastG = 0;

    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement) return;
      const list = document.getElementById(listId);
      if (!list) return;
      const links = [...list.querySelectorAll<HTMLElement>("h3 a")];
      const current = links.indexOf(document.activeElement as HTMLElement);
      const last = links.length - 1;

      function go(index: number, scroll?: "top" | "bottom") {
        const link = links[index];
        if (!link) return;
        e.preventDefault();
        link.focus({ preventScroll: true });
        if (scroll) {
          const top = scroll === "top" ? 0 : document.body.scrollHeight;
          window.scrollTo({ top });
          // In a small window the page's end may be past the last project.
          link.closest("h3")?.scrollIntoView({ block: "nearest" });
        } else {
          link.closest("li")?.scrollIntoView({ block: "nearest" });
        }
      }

      if (e.key === "Escape") {
        if (current >= 0) links[current].blur();
        return;
      }
      if (e.key === "G") return go(last, "bottom");
      if (e.key === "g") {
        if (e.repeat) return;
        const double = e.timeStamp - lastG < 500;
        lastG = double ? 0 : e.timeStamp;
        if (double) go(0, "top");
        return;
      }
      if (!["h", "j", "k", "l"].includes(e.key)) return;

      // Nothing selected yet: start at the first project on screen.
      if (current < 0) {
        const visible = links.findIndex(
          (link) => link.getBoundingClientRect().top >= 0
        );
        return go(visible < 0 ? last : visible);
      }

      // Move by where the links are on screen, as a group can end in a gap. j and
      // k go to the nearest row, and there to the link closest across.
      const from = links[current].getBoundingClientRect();
      const horizontal = e.key === "h" || e.key === "l";
      const direction = e.key === "j" || e.key === "l" ? 1 : -1;
      let best = -1;
      let bestDistance = Infinity;
      links.forEach((link, i) => {
        const to = link.getBoundingClientRect();
        const down = Math.round(to.top - from.top);
        const across = Math.round(to.left - from.left);
        const along = (horizontal ? across : down) * direction;
        if (along <= 0 || (horizontal && down !== 0)) return;
        const distance = along * 10000 + Math.abs(horizontal ? 0 : across);
        if (distance < bestDistance) {
          best = i;
          bestDistance = distance;
        }
      });
      go(best);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [listId]);

  return null;
}
