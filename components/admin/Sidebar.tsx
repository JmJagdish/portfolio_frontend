"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Search, UserRound, X } from "lucide-react";
import { adminMenu } from "@/lib/admin-menu";

const sidebarTransition = {
  type: "tween",
  duration: 0.38,
  ease: "easeInOut",
} as const;

const contentTransition = {
  duration: 0.2,
  ease: "easeOut",
} as const;

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [query, setQuery] = useState("");

  const visibleGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return adminMenu;

    return adminMenu
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(normalizedQuery),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <motion.aside
      layout
      initial={false}
      animate={{ width: isCollapsed ? 80 : 288 }}
      transition={sidebarTransition}
      className="sticky top-0 hidden h-screen max-h-screen shrink-0 overflow-hidden border-r border-slate-200 bg-background px-3 py-5 shadow-[10px_0_35px_rgba(15,23,42,0.04)] lg:flex lg:flex-col"
    >
      <div
        className={`flex items-center ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        <Link
          href="/admin/dashboard"
          aria-label="Go to admin dashboard"
          className="flex items-center gap-3 overflow-hidden"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-600 text-lg font-bold text-white shadow-lg shadow-cyan-500/20">
            J
          </span>
          <motion.span
            initial={false}
            animate={{
              maxWidth: isCollapsed ? 0 : 160,
              opacity: isCollapsed ? 0 : 1,
              x: isCollapsed ? -8 : 0,
            }}
            transition={contentTransition}
            className="overflow-hidden whitespace-nowrap text-xl font-bold tracking-tight text-text-primary"
          >
            Jagdish<span className="text-primary">.</span>
          </motion.span>
        </Link>

        <motion.button
          initial={false}
          animate={{
            width: isCollapsed ? 0 : 36,
            opacity: isCollapsed ? 0 : 1,
          }}
          transition={contentTransition}
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={() => setIsCollapsed(true)}
          aria-label="Collapse sidebar"
          tabIndex={isCollapsed ? -1 : 0}
          className={`grid h-9 shrink-0 place-items-center overflow-hidden rounded-lg text-text-light transition hover:bg-primary hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
            isCollapsed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <motion.span
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={contentTransition}
          >
            <ChevronLeft size={20} />
          </motion.span>
        </motion.button>
      </div>

      <div className="my-5 border-t border-slate-100" />

      <motion.div
        initial={false}
        animate={{
          height: isCollapsed ? 44 : 0,
          marginBottom: isCollapsed ? 20 : 0,
          opacity: isCollapsed ? 1 : 0,
        }}
        transition={contentTransition}
        className="overflow-hidden"
      >
        <motion.button
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={() => setIsCollapsed(false)}
          aria-label="Expand sidebar"
          tabIndex={isCollapsed ? 0 : -1}
          className="grid h-11 w-full place-items-center rounded-xl p-2 text-text-secondary transition hover:bg-primary hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <motion.span
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={contentTransition}
          >
            <ChevronLeft size={20} />
          </motion.span>
        </motion.button>
      </motion.div>

      <motion.div
        initial={false}
        animate={{
          height: isCollapsed ? 0 : 44,
          marginBottom: isCollapsed ? 0 : 20,
          opacity: isCollapsed ? 0 : 1,
        }}
        transition={contentTransition}
        className="overflow-hidden"
      >
        <label className="relative block h-11">
          <Search
            size={17}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search menu"
            className="h-11 w-full rounded-xl border border-slate-200 bg-background-50 pl-10 pr-9 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-primary focus:bg-background focus:ring-4 focus:ring-cyan-500/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear menu search"
              className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-text-primary hover:bg-background-100 hover:text-text-primary"
            >
              <X size={15} />
            </button>
          )}
        </label>
      </motion.div>

      <nav
        data-lenis-prevent
        className="min-h-0 basis-0 flex-1 overflow-y-auto overscroll-contain pr-1 [scrollbar-gutter:stable]"
        aria-label="Admin navigation"
      >
        <div className="space-y-6">
          {visibleGroups.map((group) => (
            <section key={group.title}>
              <motion.h2
                initial={false}
                animate={{
                  height: isCollapsed ? 0 : 16,
                  marginBottom: isCollapsed ? 0 : 8,
                  opacity: isCollapsed ? 0 : 1,
                }}
                transition={contentTransition}
                className="overflow-hidden whitespace-nowrap px-3 text-[10px] font-bold tracking-[0.14em] text-slate-400"
              >
                {group.title}
              </motion.h2>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/admin" &&
                      pathname.startsWith(`${item.href}/`));
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={isCollapsed ? item.title : undefined}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex h-11 items-center rounded-xl text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
                        isCollapsed ? "justify-center" : "gap-3 px-3"
                      } ${
                        isActive
                          ? "bg-cyan-500/15 text-primary"
                          : "text-text-secondary hover:bg-slate-100 hover:text-primary"
                      }`}
                    >
                      <Icon
                        size={20}
                        className="shrink-0"
                        strokeWidth={isActive ? 2.25 : 1.85}
                      />
                      <motion.span
                        initial={false}
                        animate={{
                          maxWidth: isCollapsed ? 0 : 160,
                          opacity: isCollapsed ? 0 : 1,
                          x: isCollapsed ? -8 : 0,
                        }}
                        transition={contentTransition}
                        className="overflow-hidden whitespace-nowrap"
                      >
                        {item.title}
                      </motion.span>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}

          <motion.p
            initial={false}
            animate={{
              height: !isCollapsed && visibleGroups.length === 0 ? 24 : 0,
              opacity: !isCollapsed && visibleGroups.length === 0 ? 1 : 0,
            }}
            transition={contentTransition}
            className="overflow-hidden whitespace-nowrap px-3 text-sm text-slate-400"
          >
            No menu items found.
          </motion.p>
        </div>
      </nav>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <Link
          href="/admin/profile"
          title={isCollapsed ? "Admin profile" : undefined}
          className={`flex items-center rounded-xl transition hover:bg-cyan-500/15 ${
            isCollapsed ? "justify-center p-2" : "gap-3 p-2"
          }`}
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white">
            J
          </span>
          <motion.span
            initial={false}
            animate={{
              maxWidth: isCollapsed ? 0 : 144,
              opacity: isCollapsed ? 0 : 1,
              x: isCollapsed ? -8 : 0,
            }}
            transition={contentTransition}
            className="min-w-0 overflow-hidden whitespace-nowrap"
          >
            <span className="block truncate text-sm font-semibold text-primary">
              Jagdish Kumar
            </span>
            <span className="block truncate text-xs text-text-primary">
              Administrator
            </span>
          </motion.span>
          <motion.span
            initial={false}
            animate={{
              width: isCollapsed ? 0 : 18,
              opacity: isCollapsed ? 0 : 1,
            }}
            transition={contentTransition}
            className="ml-auto shrink-0 overflow-hidden text-slate-400"
          >
            <UserRound size={18} />
          </motion.span>
        </Link>
      </div>
    </motion.aside>
  );
}
