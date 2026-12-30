"use client";

import { useEffect } from "react";

// hjkl, gg and G move focus between the project links in the list with the
// given id. Enter then opens the focused link natively; Escape lets go of it.
export default function VimKeys({ listId }: { listId: string }) {
  useEffect(() => {
    let lastG = 0;

    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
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

      const columns =
        getComputedStyle(list).gridTemplateColumns.split(" ").length;
      const column = current % columns;
      if (e.key === "j" && current < last) go(Math.min(current + columns, last));
      if (e.key === "k") go(current - columns);
      if (e.key === "l" && column < columns - 1) go(current + 1);
      if (e.key === "h" && column > 0) go(current - 1);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [listId]);

  return null;
}
