"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Bell,
  User,
  Menu,
  X,
  Search,
  ChevronDown,
  LogOut,
  Settings,
  Package,
  Baby,
  Star,
  Sun,
  Moon,
  Palette,
  Check,
} from "lucide-react";
import { useBag } from "@/context/BagContext";
import { useTheme, ACCENT_THEMES } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/emergency", label: "Health Tips" },
  { href: "/about", label: "About" },
];

const profileMenu = [
  { icon: User, label: "My Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: Package, label: "My Orders", href: "/profile" },
  { icon: Baby, label: "My Baby", href: "/settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount, openBag } = useBag();
  const { mode, accent, setMode, toggleMode, setAccent } = useTheme();
  const { t } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navContainerRef.current) return;
    const rect = navContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    navContainerRef.current.style.setProperty("--mouse-x", `${x}%`);
    navContainerRef.current.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <>
      {/* SVG Optical Liquid Glass Distortion Filter */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="apple-liquid-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.header
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        className="fixed bottom-0 md:bottom-auto md:top-0 left-0 right-0 z-[1002] px-3 sm:px-6 pb-3 pt-0 md:pt-4 md:pb-0 pointer-events-none"
      >
        <motion.div
          ref={navContainerRef}
          onMouseMove={handleMouseMove}
          initial={false}
          animate={{
            maxWidth: scrolled && !searchOpen ? "60rem" : "72rem",
            paddingTop: scrolled ? "0.375rem" : "0.55rem",
            paddingBottom: scrolled ? "0.375rem" : "0.55rem",
            paddingLeft: scrolled ? "1.1rem" : "1.5rem",
            paddingRight: scrolled ? "1.1rem" : "1.5rem",
          }}
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 26,
            mass: 0.9,
          }}
          className={`liquid-glass-nav pointer-events-auto mx-auto w-full rounded-full ${
            scrolled ? "scrolled" : ""
          }`}
        >
          {/* Specular, Flowing Liquid & Chromatic Rim Layers */}
          <div className="liquid-glass-flow" />
          <div className="liquid-glass-specular" />
          <div className="liquid-glass-rim" />

          <motion.div
            initial={false}
            animate={{ height: scrolled ? 44 : 50 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative z-10 flex items-center justify-between gap-2"
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex shrink-0 items-center group py-1 pl-1 pr-1 sm:pr-2 rounded-full transition-transform duration-200 hover:scale-105"
              aria-label="Piwva Home"
            >
              <div className="relative h-7 sm:h-8 w-20 sm:w-24 lg:w-28">
                <Image
                  src="/logo/piwva.png"
                  alt="Piwva"
                  fill
                  className="object-contain object-left dark:brightness-0 dark:invert transition-all"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Liquid Nav Pills */}
            <nav
              className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-white/15 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/15 shadow-[inset_0_1px_2px_rgba(255,255,255,0.45)] min-w-0 shrink"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const isHovered = hoveredHref === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onMouseEnter={() => {
                      setHoveredHref(link.href);
                      router.prefetch(link.href);
                    }}
                    className={`relative z-0 rounded-full text-xs lg:text-sm font-medium transition-transform duration-150 active:scale-95 ${
                      searchOpen ? "px-2.5 lg:px-3 py-1.5" : "px-3 lg:px-4 py-1.5"
                    } ${
                      isActive
                        ? "text-gray-950 dark:text-white font-semibold"
                        : "text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white"
                    }`}
                  >
                    {/* Active Liquid Droplet Lens */}
                    {isActive && (
                      <motion.span
                        layoutId="liquid-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 22,
                          mass: 1.05,
                        }}
                        className="liquid-pill-active absolute inset-0 rounded-full z-0"
                      />
                    )}

                    {/* Hover Liquid Lens */}
                    {!isActive && isHovered && (
                      <motion.span
                        layoutId="liquid-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-full bg-white/20 dark:bg-white/8 border border-white/35 dark:border-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] z-0"
                      />
                    )}

                    <span className="relative z-10 whitespace-nowrap">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Liquid Capsules */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 lg:gap-2">
              {/* Dynamic Island Expandable Search */}
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0, scale: 0.9 }}
                    animate={{ width: "min(165px, 16vw)", opacity: 1, scale: 1 }}
                    exit={{ width: 0, opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="hidden md:block overflow-hidden"
                  >
                    <input
                      ref={searchRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t("খুঁজুন...", "Search...")}
                      className="w-full h-9 px-3.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-white/80 dark:border-white/20 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:bg-white/90 dark:focus:bg-white/20 shadow-inner transition-all"
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setSearchOpen(false);
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setSearchOpen((o) => !o)}
                className="liquid-glass-btn hidden md:flex w-9 h-9 rounded-full items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                aria-label="Search"
              >
                <Search size={16} />
              </button>

              {/* Theme Switcher (Dark/Light + Color Palettes) */}
              <div className="relative hidden md:block" ref={themeRef}>
                <button
                  onClick={() => {
                    setThemeOpen((o) => !o);
                    setProfileOpen(false);
                  }}
                  className="liquid-glass-btn flex w-9 h-9 rounded-full items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                  aria-label="Theme settings"
                  title="Change theme & color"
                >
                  <Palette size={16} />
                </button>

                <AnimatePresence>
                  {themeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className="liquid-glass-sheet absolute right-0 top-full mt-3 w-64 rounded-3xl overflow-hidden p-4 z-50"
                    >
                      {/* Light / Dark Mode Switch */}
                      <div className="mb-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                          Appearance
                        </p>
                        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-white/35 dark:bg-white/5 border border-white/50 dark:border-white/10">
                          <button
                            onClick={() => setMode("light")}
                            className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                              mode === "light"
                                ? "bg-white text-gray-800 shadow-sm"
                                : "text-gray-600 dark:text-gray-300 hover:bg-white/30"
                            }`}
                          >
                            <Sun size={14} />
                            {t("লাইট", "Light")}
                          </button>
                          <button
                            onClick={() => setMode("dark")}
                            className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                              mode === "dark"
                                ? "bg-gray-900 text-white shadow-sm"
                                : "text-gray-600 dark:text-gray-300 hover:bg-white/30"
                            }`}
                          >
                            <Moon size={14} />
                            {t("ডার্ক", "Dark")}
                          </button>
                        </div>
                      </div>

                      {/* Color Palette Picker */}
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
                          {t("থিম কালার", "Theme Color")}
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          {ACCENT_THEMES.map((item) => {
                            const selected = accent === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setAccent(item.id)}
                                title={item.label}
                                className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
                                  selected ? "ring-2 ring-offset-2 ring-gray-700 dark:ring-white scale-105" : ""
                                }`}
                                style={{ backgroundColor: item.swatch }}
                              >
                                {selected && <Check size={14} className="text-white stroke-[3]" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* AI Assistant Pill */}
              <Link
                href="/ai-assistant"
                className="hidden md:flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-gradient-to-r from-piwva-sage/90 to-piwva-green/90 backdrop-blur-md border border-white/40 text-white text-xs font-semibold shadow-md shadow-piwva-sage/25 hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <Star size={13} />
                <span>AI</span>
              </Link>

              {/* Notifications */}
              <button
                className="liquid-glass-btn relative w-9 h-9 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                aria-label="Notifications"
              >
                <Bell size={16} />
                <span className="absolute top-1.5 right-2 w-2 h-2 bg-piwva-peach rounded-full ring-2 ring-white/80" />
              </button>

              {/* Shopping Bag */}
              <button
                onClick={openBag}
                className="liquid-glass-btn hidden md:flex relative w-9 h-9 rounded-full items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                aria-label="Shopping bag"
              >
                <ShoppingBag size={16} />
                {totalCount > 0 && (
                  <motion.span
                    key={totalCount}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-piwva-peach text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-sm ring-2 ring-white"
                  >
                    {totalCount}
                  </motion.span>
                )}
              </button>

              {/* Profile */}
              <div className="relative hidden md:block" ref={profileRef}>
                <button
                  onClick={() => {
                    setProfileOpen((o) => !o);
                    setThemeOpen(false);
                  }}
                  className="liquid-glass-btn flex items-center gap-1.5 h-9 pl-1.5 pr-2.5 rounded-full"
                  aria-label="User profile"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-piwva-sage to-piwva-green flex items-center justify-center shadow-sm">
                    <User size={13} className="text-white" />
                  </div>
                  <ChevronDown
                    size={13}
                    className={`text-gray-500 dark:text-gray-300 transition-transform duration-200 ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className="liquid-glass-sheet absolute right-0 top-full mt-3 w-56 rounded-3xl overflow-hidden py-2"
                    >
                      <div className="px-4 py-3 border-b border-white/60 dark:border-white/10">
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{t("স্বাগতম!", "Welcome back!")}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">parent@piwva.com</p>
                      </div>
                      <div className="py-1">
                        {profileMenu.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 mx-2 px-3 py-2 rounded-2xl text-sm text-gray-700 dark:text-gray-200 hover:bg-white/70 dark:hover:bg-white/10 hover:text-piwva-sage transition-all"
                          >
                            <item.icon size={15} />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-white/60 dark:border-white/10 mt-1 pt-1">
                        <button className="flex items-center gap-3 mx-2 px-3 py-2 rounded-2xl text-sm text-red-500 hover:bg-red-50/80 dark:hover:bg-red-500/15 w-[calc(100%-16px)] transition-colors">
                          <LogOut size={15} />
                          {t("লগআউট", "Logout")}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="liquid-glass-btn md:hidden w-9 h-9 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Mobile Liquid Glass Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 inset-x-0 bottom-[78px] z-[1001] md:hidden bg-black/25 backdrop-blur-sm pt-4 px-4 pb-3 flex flex-col"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="liquid-glass-sheet mt-auto max-h-full overflow-y-auto rounded-3xl p-5 w-full max-w-md mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Search */}
              <div className="relative mb-5">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder={t("Products, Post খুঁজুন...", "Search products, posts...")}
                  className="w-full h-11 pl-10 pr-4 rounded-full bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/20 text-sm text-gray-800 dark:text-white outline-none focus:bg-white dark:focus:bg-white/20 shadow-inner"
                />
              </div>

              {/* Mobile Nav */}
              <nav className="space-y-1.5 mb-5">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-opacity active:opacity-60 ${
                          isActive
                            ? "text-piwva-sage font-semibold"
                            : "text-gray-700 dark:text-gray-200"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-piwva-sage" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Mobile Theme Quick Switch */}
              <div className="border-t border-white/60 dark:border-white/10 pt-4 pb-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Theme
                  </span>
                  <button
                    onClick={toggleMode}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/10 text-xs font-semibold text-gray-800 dark:text-white"
                  >
                    {mode === "dark" ? <Moon size={13} /> : <Sun size={13} />}
                    {mode === "dark" ? t("ডার্ক মোড", "Dark Mode") : t("লাইট মোড", "Light Mode")}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  {ACCENT_THEMES.map((item) => {
                    const selected = accent === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setAccent(item.id)}
                        title={item.label}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                          selected ? "ring-2 ring-offset-2 ring-gray-700 dark:ring-white scale-105" : ""
                        }`}
                        style={{ backgroundColor: item.swatch }}
                      >
                        {selected && <Check size={13} className="text-white stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-white/60 dark:border-white/10 pt-4 space-y-1">
                {profileMenu.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (navLinks.length + i) * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm text-gray-700 dark:text-gray-200 transition-opacity active:opacity-60"
                    >
                      <item.icon size={17} />
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <button className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm text-red-500 w-full transition-opacity active:opacity-60">
                  <LogOut size={17} />
                  {t("লগআউট", "Logout")}
                </button>
              </div>

              {/* AI Assistant Mobile */}
              <div className="mt-5">
                <Link
                  href="/ai-assistant"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white font-semibold shadow-lg shadow-piwva-sage/25"
                >
                  <Star size={18} />
                  {t("AI Baby Care সহায়তা", "AI Baby Care Assistant")}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
