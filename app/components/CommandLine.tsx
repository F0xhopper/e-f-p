"use client";

import { useEffect, useRef, useState } from "react";
import { POKE } from "./useScene";

const DRAWINGS: Record<string, string> = {
  cat: "cat",
  sail: "ship",
  sword: "sword",
  flip: "hourglass",
  gate: "castle",
};

const REPLIES: Record<string, string> = {
  q: "E37: No write since last change (add ! to override)",
  "q!": "Nice try. The tab has its own close button.",
  w: "E45: 'readonly' option is set (add ! to override)",
  "w!": "E212: Can't open file for writing",
  help: ":cat  :sail  :sword  :flip  :gate  :1 to :13  :q",
  emacs: "E492: Not an editor command. Not an editor, either.",
  sudo: "You are not in the sudoers file. This incident will be reported.",
};
REPLIES.wq = REPLIES.x = REPLIES.w;
REPLIES["wq!"] = REPLIES["x!"] = REPLIES["w!"];
REPLIES.qa = REPLIES.q;
REPLIES["qa!"] = REPLIES["q!"];
REPLIES.h = REPLIES.help;

// Vim's command line, for people who try typing a colon.
export default function CommandLine({ listId }: { listId: string }) {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("");
  const before = useRef<HTMLElement | null>(null);

  useEffect(() => {
    console.log(" /\\_/\\\n( o.o )  You read consoles too. Press : on the page.\n > ^ <");
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === ":") {
        e.preventDefault();
        before.current = document.activeElement as HTMLElement | null;
        setReply("");
        setOpen(true);
      } else if (e.key !== "Shift") {
        setReply("");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function close() {
    setOpen(false);
    before.current?.focus({ preventScroll: true });
  }

  function run(command: string) {
    close();
    if (!command) return;
    if (/^\d+$/.test(command)) {
      const links = document.querySelectorAll<HTMLElement>(`#${listId} h3 a`);
      // Like Vim, a line past the end goes to the last one.
      links[Math.min(Math.max(Number(command), 1), links.length) - 1]?.focus();
      return;
    }
    if (Object.hasOwn(DRAWINGS, command)) {
      window.dispatchEvent(
        new CustomEvent(POKE, { detail: DRAWINGS[command] })
      );
      return;
    }
    setReply(
      Object.hasOwn(REPLIES, command)
        ? REPLIES[command]
        : `E492: Not an editor command: ${command}`
    );
  }

  if (!open) {
    return (
      <div role="status" className={reply ? "cmdline" : "sr-only"}>
        {reply}
      </div>
    );
  }
  return (
    <form
      className="cmdline flex"
      onSubmit={(e) => {
        e.preventDefault();
        const typed = new FormData(e.currentTarget).get("command");
        run(String(typed).trim());
      }}
    >
      :
      <input
        name="command"
        aria-label="Command"
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        onKeyDown={(e) => {
          const empty = e.key === "Backspace" && !e.currentTarget.value;
          if (e.key === "Escape" || empty) {
            e.preventDefault();
            close();
          }
        }}
        onBlur={() => setOpen(false)}
      />
    </form>
  );
}
