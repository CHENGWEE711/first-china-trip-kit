"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { TrackedLink } from "@/components/TrackedLink";
import { navItems, siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  function closeMenu(returnFocus = true) {
    setOpen(false);
    if (returnFocus) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const frame = window.requestAnimationFrame(() => {
      mobileNavRef.current?.querySelector<HTMLElement>(focusableSelector)?.focus();
    });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        mobileNavRef.current?.querySelectorAll<HTMLElement>(focusableSelector) || [],
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable.at(-1)!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/10 bg-[#183b2f] text-white">
      <div className="editorial-wide-container flex h-16 items-center justify-between gap-3 lg:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-white" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/brand/first-china-trip-kit-logo.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0"
          />
          <span className="font-editorial text-base sm:text-xl">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-0 xl:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`whitespace-nowrap border-b-2 px-2.5 py-[21px] text-sm font-medium transition ${active ? "border-white text-white" : "border-transparent text-white/90 hover:border-white/50 hover:text-white"}`}>{item.label}</Link>;
          })}
        </nav>
        <div className="flex items-center gap-2">
          <TrackedLink
            href="/#free-checklist"
            eventName="checklist_opened"
            eventParams={{ item_name: "Free China First Trip Checklist", section: "header" }}
            className="hidden min-h-11 items-center rounded-md bg-ember px-4 py-2 text-sm font-semibold text-white transition hover:bg-ember-hover min-[1400px]:inline-flex"
          >
            Get the Free Checklist
          </TrackedLink>
          <button ref={menuButtonRef} type="button" className="grid h-11 w-11 place-items-center rounded-md border border-white/35 text-white transition hover:border-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 xl:hidden" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => open ? closeMenu() : setOpen(true)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <>
          <button type="button" aria-label="Close navigation menu overlay" onClick={() => closeMenu()} className="fixed inset-x-0 bottom-0 top-16 z-30 bg-ink/45 xl:hidden" />
          <nav ref={mobileNavRef} id="mobile-navigation" aria-label="Mobile navigation" className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/10 bg-paper text-ink px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-4 shadow-editorial xl:hidden">
          <div className="editorial-container grid gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return <Link key={item.href} href={item.href} onClick={() => closeMenu()} aria-current={active ? "page" : undefined} className={`rounded-md px-4 py-3 text-base font-semibold ${active ? "bg-mist text-jade" : "text-ink/72 hover:bg-sand hover:text-ink"}`}>{item.label}</Link>;
            })}
            <TrackedLink
              href="/#free-checklist"
              eventName="checklist_opened"
              eventParams={{ item_name: "Free China First Trip Checklist", section: "mobile_header" }}
              onClick={() => closeMenu(false)}
              className="mt-3 inline-flex min-h-11 items-center justify-center rounded-md bg-ember px-4 py-2 font-semibold text-white hover:bg-ember-hover"
            >
              Get the Free Checklist
            </TrackedLink>
          </div>
          </nav>
        </>
      ) : null}
    </header>
  );
}
