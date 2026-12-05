"use client";

import Link from "next/link";
import { useRef } from "react";
import NavItemComponent from "@/components/nav-item";
import { useSelectedLayoutSegment } from "next/navigation";
import { Menu } from "lucide-react";
import useScroll from "@/hooks/use-scroll";
import RatiscrumLogo from "../components/ratiscrum-logo";
import { useOnClickOutside } from "@/hooks/use-on-click-outside";
import { useEventListener } from "@/hooks/use-event-handler";
import { useBoolean } from "@/hooks/use-boolean";
import { EventPreview } from "@/models/event-preview";
import { capitalize, displayDate } from "./utils";
import Badge from "@/components/badge";
import LanguageSwitcher from "@/components/language-switcher";
import { Locale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function Sidebar({
  events,
  locale,
}: {
  events: EventPreview[];
  locale: Locale;
}) {
  const t = getDictionary(locale);
  const segment = useSelectedLayoutSegment();

  const { value, toggle, setFalse } = useBoolean(false);

  const ref = useRef(null);

  const menuButton = useRef<HTMLButtonElement>(null);

  const nav = useRef<HTMLElement>(null);

  // A press inside the menu is not outside it: closing on mousedown would
  // hide the link before its click lands. The nav's onClick closes the menu
  // once a link is followed.
  useOnClickOutside(ref, (event) => {
    if (!nav.current?.contains(event.target as Node)) setFalse();
  });

  useEventListener("keydown", (event) => {
    if (!value || event.key !== "Escape") return;
    setFalse();
    menuButton.current?.focus();
  });

  const scrolled = useScroll(50);

  return (
    <>
      <div
        ref={ref}
        className={`z-50 fixed w-full flex items-center lg:-translate-y-full lg:invisible transition-all duration-500 ease-in-out 
      ${
        scrolled
          ? "bg-slate-200/60 dark:bg-slate-900/60 backdrop-blur-md border-b border-slate-300 dark:border-slate-700 shadow-xl"
          : "bg-white/0 border-white/0 shadow-none"
      }
      `}
      >
        <button
          ref={menuButton}
          aria-label={t.menu}
          aria-expanded={value}
          aria-controls="sidebar-nav"
          className="group p-4 hover:bg-slate-300 hover:dark:bg-white/20 transition-all rounded-br-xl"
          onClick={toggle}
        >
          <Menu className="dark:text-white text-slate-800 group-active:scale-90 transition" />
        </button>
        <Link href={localePath(locale)} onClick={setFalse}>
          <RatiscrumLogo size="md" />
        </Link>
        <div className="ml-auto pr-3 lg:hidden">
          <LanguageSwitcher locale={locale} />
        </div>
      </div>

      {/* Below lg the closed menu is hidden once it has slid out, so its links
          leave the tab order and the accessibility tree. */}
      <nav
        id="sidebar-nav"
        ref={nav}
        // Following one of its links, by keyboard or pointer, closes the
        // menu so the new page is not left under it.
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setFalse();
        }}
        className={`
        bg-slate-200 dark:bg-slate-800 
        max-lg:bg-slate-200/90 max-lg:dark:bg-slate-800/90 max-lg:backdrop-blur-lg
        border-r dark:border-slate-700 border-slate-300 
        shadow-lg transition-[color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,visibility] duration-300 motion-reduce:transition-none z-40
        w-72 max-lg:h-full max-lg:fixed 
        max-lg:pt-14
        ${value ? "" : "max-lg:-translate-x-full max-lg:invisible"}
      `}
      >
        <div className="flex items-center justify-between flex-col">
          {/* Scrolls when the editions do not fit the window's height. */}
          <div className="fixed top-0 max-lg:top-14 bottom-0 flex flex-col gap-3 p-5 w-72 overflow-y-auto overscroll-y-contain [scrollbar-color:theme(colors.slate.600)_transparent] [scrollbar-width:thin]">
            <div className="flex items-center justify-between max-lg:hidden">
              <Link className="w-48" href={localePath(locale)}>
                <RatiscrumLogo />
              </Link>
              <LanguageSwitcher locale={locale} />
            </div>
            <div className="flex-1 flex-col gap-2">
              <NavItemComponent
                title={t.home}
                url={localePath(locale)}
                isActive={segment === null}
              />
              {events.map((item, index) => (
                <NavItemComponent
                  title={item.name}
                  key={index}
                  subtitle={capitalize(displayDate(item.date, locale))}
                  info={
                    item.rewardsCount > 0 && (
                      <Badge>{t.awards(item.rewardsCount)}</Badge>
                    )
                  }
                  url={localePath(locale, item.slug)}
                  isActive={segment === item.slug}
                />
              ))}
            </div>
            {/* <SwitchTheme className="bottom-0" /> */}
          </div>
        </div>
      </nav>
    </>
  );
}
