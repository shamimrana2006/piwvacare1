"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let mounted = true;
    const startTime = Date.now();
    const minDuration = 700;
    const maxTimeout = 3500;

    document.body.style.overflow = "hidden";

    const finishLoading = () => {
      if (!mounted) return;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);

      setTimeout(() => {
        if (!mounted) return;
        setVisible(false);
        document.body.style.overflow = "";
      }, remaining);
    };

    const trackResources = async () => {
      try {
        if ("fonts" in document) {
          await document.fonts.ready.catch(() => undefined);
        }

        await new Promise<void>((resolve) => {
          if (document.readyState === "complete") {
            resolve();
          } else {
            window.addEventListener("load", () => resolve(), { once: true });
          }
        });

        const imgs = Array.from(document.images).slice(0, 8);
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((res) => {
                  img.addEventListener("load", () => res(), { once: true });
                  img.addEventListener("error", () => res(), { once: true });
                })
          )
        );
      } finally {
        finishLoading();
      }
    };

    trackResources();

    const safetyTimer = setTimeout(() => {
      finishLoading();
    }, maxTimeout);

    return () => {
      mounted = false;
      clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="piwva-minimal-liquid-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(16px)", scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#FDF8F0]/95 dark:bg-[#121916]/95 backdrop-blur-2xl overflow-hidden"
        >
          {/* Soft Liquid Glow Behind Logo */}
          <motion.div
            animate={{ scale: [0.92, 1.1, 0.92], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--piwva-accent-rgb) / 0.3) 0%, rgba(244, 168, 138, 0.14) 45%, transparent 72%)",
            }}
          />

          {/* Clean Logo with Soft Liquid Light Sweep */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative h-12 w-40">
              <Image
                src="/logo/piwva.png"
                alt="Piwva"
                fill
                className="object-contain dark:brightness-0 dark:invert"
                priority
              />
              {/* Soft Liquid Shimmer Masked Strictly to Logo Letters (No Square Clip) */}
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
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.35 }}
                  className="absolute inset-y-0 w-1/2 opacity-85 dark:opacity-50"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)",
                    transform: "skewX(-20deg)",
                  }}
                />
              </div>
            </div>

            {/* Ultra-thin Indeterminate Liquid Hairline */}
            <div className="relative w-32 h-[2.5px] rounded-full bg-black/10 dark:bg-white/10 overflow-hidden mt-5">
              <motion.div
                animate={{ x: ["-100%", "220%"] }}
                transition={{ duration: 1.25, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
                className="w-1/2 h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgb(var(--piwva-accent-rgb)), transparent)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
