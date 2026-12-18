"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Bell, Star, ShieldCheck, Leaf } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductsPage() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [notified, setNotified] = useState(false);

  const upcomingSlides = [
    {
      id: 1,
      badge: t("শীঘ্রই আসছে", "Upcoming Launch"),
      title: t("Piwva জেন্টল কেয়ার কালেকশন", "Piwva Gentle Care Essentials"),
      subtitle: t(
        "আমাদের নিজস্ব Organic Baby Care কালেকশন খুব শীঘ্রই আসছে। শিশুর কোমল ত্বকের জন্য সম্পূর্ণ প্রাকৃতিক ও Dermatologically টেস্টেড।",
        "Our signature organic baby care collection is thoughtfully crafted and arriving soon. Pure, natural, and dermatologically tested for every little beginning."
      ),
      image:
        "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=900&h=600&fit=crop",
      tag: t("শীঘ্রই আসছে", "Coming Soon"),
      icon: Star,
    },
    {
      id: 2,
      badge: t("১০০% Baby-Safe", "100% Baby-Safe"),
      title: t("খাঁটি প্রাকৃতিক উপাদানে তৈরি", "Crafted with Pure Natural Ingredients"),
      subtitle: t(
        "কোনো ক্ষতিকর কেমিক্যাল ছাড়া, সুপার-সফট Organic উপাদান এবং Pediatrician-অনুমোদিত যত্ন—বিশেষ করে নবজাতকের সংবেদনশীল ত্বকের জন্য।",
        "Zero harsh chemicals, ultra-soft organic materials, and pediatrician-approved care designed specifically for sensitive newborn skin."
      ),
      image:
        "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&h=600&fit=crop",
      tag: t("Organic ফর্মুলা", "Organic Formula"),
      icon: Leaf,
    },
    {
      id: 3,
      badge: t("লিমিটেড ফার্স্ট ড্রপ", "Limited First Drop"),
      title: t("সবার আগে Piwva-র অভিজ্ঞতা নিন", "Be the First to Experience Piwva"),
      subtitle: t(
        "আমাদের প্রথম কালেকশনের জন্য অপেক্ষায় থাকুন। ভালোবাসা আর নিরাপত্তাকে সবার আগে রেখে তৈরি সেরা Baby Care Products।",
        "Stay tuned for our inaugural release. Quality baby care essentials curated with love and safety first."
      ),
      image:
        "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&h=600&fit=crop",
      tag: t("খুব শীঘ্রই লঞ্চ হচ্ছে", "Launching Soon"),
      icon: ShieldCheck,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % upcomingSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + upcomingSlides.length) % upcomingSlides.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % upcomingSlides.length);

  const slide = upcomingSlides[current];
  const SlideIcon = slide.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 pt-6 sm:pt-8 md:pt-36 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-6xl mx-auto w-full min-w-0 overflow-x-clip">
          {/* Single Upcoming Product Banner Slider */}
          <div className="liquid-card relative rounded-[2rem] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full min-w-0 md:grid-cols-2 items-center min-h-0 md:min-h-[440px]"
              >
                {/* Left Content */}
                <div className="w-full min-w-0 p-5 sm:p-10 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex max-w-full items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-piwva-sage/15 border border-piwva-sage/30 text-piwva-sage text-xs font-semibold mb-5">
                    <SlideIcon size={13} />
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="min-w-0 text-2xl sm:text-4xl md:text-5xl font-display font-bold text-gray-800 leading-tight mb-4 [overflow-wrap:anywhere]">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-7 max-w-lg">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setNotified(true)}
                      className={`inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-semibold transition-all ${
                        notified
                          ? "bg-piwva-green text-white shadow-md"
                          : "bg-gradient-to-r from-piwva-sage to-piwva-green text-white shadow-lg shadow-piwva-sage/25 hover:scale-105 active:scale-95"
                      }`}
                    >
                      <Bell size={15} />
                      <span>{notified ? t("আপনাকে জানানো হবে!", "We'll Notify You!") : t("লঞ্চ হলে আমাকে জানান", "Notify Me on Launch")}</span>
                    </button>

                    <span className="px-4 py-2.5 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 bg-white/50 dark:bg-white/10 border border-white/70 dark:border-white/15">
                      {slide.tag}
                    </span>
                  </div>
                </div>

                {/* Right Image */}
                <div className="w-full min-w-0 p-3 sm:p-4 md:p-6 md:h-full">
                  <div className="relative h-56 sm:h-80 md:h-full min-h-[220px] md:min-h-[280px] overflow-hidden rounded-2xl sm:rounded-3xl">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-white/75 dark:bg-black/50 backdrop-blur-md text-xs font-semibold text-gray-800 dark:text-white border border-white/60">
                      Upcoming Collection
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="flex items-center justify-between px-5 sm:px-10 md:px-12 pb-5 sm:pb-6 pt-2">
              {/* Dots */}
              <div className="flex items-center gap-2">
                {upcomingSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrent(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      current === idx
                        ? "w-7 bg-piwva-sage"
                        : "w-2 bg-gray-400/40 hover:bg-piwva-sage/60"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="liquid-glass-btn w-9 h-9 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="liquid-glass-btn w-9 h-9 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-piwva-sage"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
