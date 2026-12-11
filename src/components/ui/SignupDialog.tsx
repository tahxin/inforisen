"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export function SignupDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a[href=\"#signup\"]") as HTMLAnchorElement | null;
      if (!link) return;
      e.preventDefault();
      setOpen(true);
    };
    const onHash = () => {
      if (window.location.hash === "#signup") setOpen(true);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal">
      <button className="modal__backdrop" aria-label="Close dialog" onClick={() => setOpen(false)} />
      <dialog className="modal__panel" open aria-label="Create your account">
        <div className="modal__head">
          <div>
            <p className="modal__eyebrow">Get started</p>
            <h2 className="modal__title">Create your Inforisen account</h2>
            <p className="modal__body">This is a demo signup form for the internship task. No account is created and no data is sent.</p>
          </div>
          <button className="modal__close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        </div>
        <form className="modal__form" onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
          <label className="modal__field">
            <span>Email</span>
            <input type="email" required placeholder="you@example.com" />
          </label>
          <label className="modal__field">
            <span>Password</span>
            <input type="password" required placeholder="Create a password" />
          </label>
          <Button type="submit" className="modal__submit">Sign Up</Button>
        </form>
      </dialog>
    </div>
  );
}
