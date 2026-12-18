"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, Users, ShieldCheck, Star, ArrowRight, Baby } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  const stats = [
    { icon: Users, value: "50K+", label: t("Parents", "Parents") },
    { icon: Heart, value: "200K+", label: t("শেয়ার করা Post", "Posts Shared") },
    { icon: ShieldCheck, value: "100%", label: t("নিরাপদ Products", "Safe Products") },
    { icon: Baby, value: "5K+", label: t("Baby Care গাইড", "Baby Guides") },
  ];

  return (
    <section className="relative overflow-hidden hero-gradient pt-8 pb-10 sm:pt-10 sm:pb-16 md:pt-32 md:pb-24">
      {/* Background Blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-piwva-sage/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 rounded-full bg-piwva-peach/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-piwva-beige/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          {/* Mobile Hero Piwva Logo with Liquid Shimmer */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden flex justify-center mb-5"
          >
            <div className="relative h-12 w-44">
              <Image
                src="/logo/piwva.png"
                alt="Piwva"
                fill
                className="object-contain dark:brightness-0 dark:invert transition-all"
                priority
              />
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  WebkitMaskImage: "url('/logo/piwva.png')",
                  maskImage: "url('/logo/piwva.png')",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                }}
              >
                <motion.div
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 0.8,
                  }}
                  className="absolute inset-y-0 w-1/2 opacity-80 dark:opacity-45"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)",
                    transform: "skewX(-20deg)",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-piwva-sage/15 border border-piwva-sage/30 text-piwva-sage text-sm font-medium mb-6"
          >
            <Star size={14} />
            <span>{t("সোনামণির কোমল ও প্রাকৃতিক যত্ন", "Gentle, Natural, Thoughtful Baby Care")}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-gray-800 leading-tight mb-4 sm:mb-6"
          >
            {t("প্রতিটি ছোট", "Caring for Every")}{" "}
            <span className="gradient-text">{t("শুরুর যত্নে", "Little Beginning")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-500 leading-relaxed mb-7 sm:mb-10 max-w-2xl mx-auto"
          >
            {t(
              "হাজারো Parents-এর সাথে আপনার অভিজ্ঞতা শেয়ার করুন, সেরা Quality-র Baby Products কিনুন এবং শিশুর বয়স অনুযায়ী নির্ভরযোগ্য Care Guide পান — সবকিছু এক জায়গায়।",
              "Join thousands of parents sharing experiences, discovering quality baby products, and accessing trusted age-based baby care guides — all in one place."
            )}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-16"
          >
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 h-12 px-6 sm:px-8 rounded-2xl sm:rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white font-semibold shadow-lg shadow-piwva-sage/30 border border-white/40 hover:shadow-xl hover:shadow-piwva-sage/40 transition-all hover:scale-105"
            >
              {t("Baby Products দেখুন", "Shop Baby Products")}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/emergency"
              className="liquid-glass-btn flex items-center justify-center gap-2 h-12 px-6 sm:px-8 rounded-2xl sm:rounded-full text-gray-800 dark:text-white font-semibold hover:text-piwva-sage"
            >
              <ShieldCheck size={18} />
              {t("Baby Care গাইড", "Baby Care Guide")}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="liquid-card flex flex-col items-center gap-2 p-4 sm:p-5 rounded-2xl sm:rounded-3xl hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-xl bg-piwva-sage/15 flex items-center justify-center">
                  <stat.icon size={20} className="text-piwva-sage" />
                </div>
                <span className="text-2xl font-bold text-gray-800 font-display">{stat.value}</span>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
