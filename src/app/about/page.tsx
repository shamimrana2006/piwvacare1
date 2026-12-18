"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, Shield, Users, BookOpen, MessageSquare, Award, Target, Eye, ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: Shield, title: t("Baby Safety সবার আগে", "Baby Safety First"), desc: t("প্রতিটি Product ও তথ্য নিরাপত্তার জন্য যাচাই করা।", "Every product and piece of information is vetted for safety."), color: "#7B9E87" },
    { icon: Heart, title: t("বিশ্বাস ও স্বচ্ছতা", "Trust & Transparency"), desc: t("আমরা যা জানি এবং যা জানি না — সবসময় সৎ থাকি।", "We're honest about what we know and what we don't."), color: "#F4A88A" },
    { icon: Users, title: t("Parents-দের ক্ষমতায়ন", "Parent Empowerment"), desc: t("সঠিক জ্ঞান দিয়ে Parents-দের আত্মবিশ্বাসী সিদ্ধান্ত নিতে সাহায্য করা।", "Giving parents the knowledge to make confident decisions."), color: "#A8C5D6" },
    { icon: Award, title: t("Quality ও যত্ন", "Quality & Care"), desc: t("আপনার সোনামণির জন্য শুধুমাত্র সেরা Products বাছাই করা।", "Curating only the best products for your little one."), color: "#E8D5B7" },
    { icon: BookOpen, title: t("নিরবচ্ছিন্ন শেখা", "Continuous Learning"), desc: t("নতুন Pediatric রিসার্চের সাথে সবসময় আপডেট থাকা।", "Staying updated with the latest pediatric research."), color: "#A8C5B0" },
  ];

  const offerings = [
    { emoji: "🛒", title: t("মানসম্মত Baby Products", "Quality Baby Products"), desc: t("বিশ্বস্ত ব্র্যান্ডের বয়স-উপযোগী নিরাপদ Products।", "Carefully curated, age-appropriate products from trusted brands.") },
    { emoji: "👥", title: t("Parenting Community", "Parenting Community"), desc: t("অন্যান্য Parents-দের সাথে যুক্ত হয়ে অভিজ্ঞতা শেয়ার করুন।", "Connect with parents, share experiences, and learn together.") },
    { emoji: "📋", title: t("বয়স অনুযায়ী Baby গাইড", "Age-Based Baby Guide"), desc: t("শিশুর প্রতিটি বয়সের জন্য পার্সোনালাইজড Care তথ্য।", "Personalized care information for every stage of development.") },
    { emoji: "⚕️", title: t("Medical সচেতনতা", "Medical Awareness"), desc: t("নির্ভরযোগ্য Medical সূত্র থেকে পাওয়া স্বাস্থ্য তথ্য।", "Evidence-based health information from reliable medical sources.") },
    { emoji: "🤖", title: t("AI Baby Care Assistant", "AI Baby Care Assistant"), desc: t("AI-এর মাধ্যমে ২৪/৭ তাৎক্ষণিক Baby Care গাইডলাইন।", "24/7 personalized baby care guidance powered by AI.") },
    { emoji: "💬", title: t("Parent Support সিস্টেম", "Parent Support System"), desc: t("যেকোনো প্রয়োজনে সরাসরি আমাদের Support টিমের সহায়তা।", "Direct access to our support team whenever you need help.") },
  ];

  const commitments = [
    t("শুধুমাত্র প্রমাণ-ভিত্তিক ও যাচাইকৃত Medical তথ্য প্রদান করা", "Providing only evidence-based, medically reviewed information"),
    t("দায়িত্বশীলভাবে নিরাপদ ও মানসম্মত Baby Products বাছাই করা", "Responsibly selecting safe, quality baby products"),
    t("একটি সহায়ক ও জাজমেন্ট-মুক্ত Parenting Community গড়ে তোলা", "Creating a supportive, judgment-free parenting community"),
    t("২৪/৭ Customer Support সুবিধা দেওয়া", "Offering 24/7 customer support"),
    t("Parents-দের মতামতের ভিত্তিতে নিয়মিত উন্নতি করা", "Continuously improving based on parent feedback"),
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-14 md:pt-32 md:pb-20 px-4 hero-gradient">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-piwva-sage blur-3xl" />
          <div className="absolute bottom-10 right-20 w-64 h-64 rounded-full bg-piwva-peach blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex h-12 w-40 relative mx-auto mb-6"
          >
            <Image src="/logo/piwva.png" alt="Piwva" fill className="object-contain dark:brightness-0 dark:invert transition-all" priority />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-5"
          >
            {t("Piwva", "About")} <span className="gradient-text">{t("সম্পর্কে", "Piwva")}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed"
          >
            {t(
              "একটি সম্পূর্ণ ডিজিটাল Baby Care ইকোসিস্টেম — যেখানে Community, Shopping ও Care একসাথে মিলেছে।",
              "A complete digital baby care ecosystem — where community, commerce, and care come together."
            )}
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-piwva-sage font-semibold text-sm uppercase tracking-widest">{t("আমাদের গল্প", "Our Story")}</span>
              <h2 className="text-3xl font-display font-bold text-gray-800 mt-2 mb-6">{t("Piwva-র শুরু যেভাবে", "How Piwva Began")}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t(
                  "Piwva-র জন্ম একটি সহজ উপলব্ধি থেকে: নতুন Parents-রা প্রায়ই বিভ্রান্ত হয়ে পড়েন। ঘরে নতুন অতিথি এলে চারপাশ থেকে নানা ধরনের পরামর্শ, অনির্ভরযোগ্য তথ্য আর অসংখ্য Product-এর ভিড়ে কোনটা নিরাপদ আর কোনটা কার্যকর তা বোঝা কঠিন হয়ে পড়ে।",
                  "Piwva was born from a simple observation: new parents are overwhelmed. When a baby arrives, parents are flooded with conflicting advice, unreliable information, and an endless array of products — with no way to know what's safe or what actually works."
                )}
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t(
                  "আমরা চেয়েছি ভিন্ন কিছু গড়ে তুলতে — এমন একটি প্ল্যাটফর্ম যেখানে Parents-রা নির্ভরযোগ্য গাইডলাইন পাবেন, একটি সাপোর্টিভ Community-তে যুক্ত হবেন এবং নিরাপদ Baby Products পাবেন এক জায়গাতেই।",
                  "We set out to create something different. A platform where parents could find trusted, evidence-based guidance, connect with a supportive community, and discover quality baby products — all in one gentle, thoughtful space."
                )}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t(
                  "আমাদের অনুপ্রেরণা এসেছে Parents-দের ভালোবাসা ও প্রশ্ন থেকেই। এটাই Piwva-র প্রতিটি কাজের মূল চালিকাশক্তি।",
                  "Our inspiration came from the parents themselves — their fears, their questions, and their incredible love for their little ones. That's what drives everything we do at Piwva."
                )}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative mt-2 md:mt-0"
            >
              <div className="bg-gradient-to-br from-piwva-sage/20 to-piwva-peach/20 rounded-3xl p-8 text-center">
                <div className="text-6xl mb-4">🍼</div>
                <p className="font-display font-bold text-2xl text-gray-800 italic mb-2">&ldquo;{t("প্রতিটি শিশুরই জীবনের সেরা শুরু পাওয়া উচিত।", "Every child deserves the best start in life.")}&rdquo;</p>
                <p className="text-piwva-sage font-semibold">— {t("Piwva টিম", "The Piwva Team")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-piwva-sage font-semibold text-sm uppercase tracking-widest">{t("আমাদের লক্ষ্য", "Our Purpose")}</span>
            <h2 className="text-3xl font-display font-bold text-gray-800 mt-2">{t("Mission ও Vision", "Mission & Vision")}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="liquid-card rounded-3xl p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-piwva-sage/15 flex items-center justify-center mb-5">
                <Target size={28} className="text-piwva-sage" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{t("আমাদের Mission", "Our Mission")}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t(
                  "প্রতিটি Parent-এর কাছে নির্ভরযোগ্য Baby Care তথ্য ও মানসম্মত Products সহজলভ্য করা — অভিজ্ঞতা নির্বিশেষে সবার জন্য।",
                  "To make reliable baby care information and quality products accessible to every parent — regardless of their background or experience level. We believe every parent deserves support, not judgment."
                )}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="liquid-card rounded-3xl p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-piwva-peach/25 flex items-center justify-center mb-5">
                <Eye size={28} className="text-piwva-peach" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{t("আমাদের Vision", "Our Vision")}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t(
                  "সবচেয়ে বিশ্বস্ত Parenting Community গড়ে তোলা — যেখানে Parents-রা একে অপরের কাছ থেকে শিখবেন এবং প্রতিটি শিশু নিরাপদে বেড়ে উঠবে।",
                  "To build the world's most trusted parenting community — a place where parents learn from each other, where babies thrive, and where every little beginning is celebrated and supported."
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-piwva-sage font-semibold text-sm uppercase tracking-widest">{t("আমাদের সেবাসমূহ", "What We Offer")}</span>
            <h2 className="text-3xl font-display font-bold text-gray-800 mt-2">{t("Parents-দের প্রয়োজনীয় সবকিছু", "Everything Parents Need")}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {offerings.map((o, i) => (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="liquid-card flex items-start gap-4 p-5 rounded-3xl hover:shadow-lg transition-all"
              >
                <div className="text-3xl flex-shrink-0">{o.emoji}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{o.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{o.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-piwva-sage font-semibold text-sm uppercase tracking-widest">{t("আমাদের আদর্শ", "What We Stand For")}</span>
            <h2 className="text-3xl font-display font-bold text-gray-800 mt-2">{t("আমাদের মূল মূল্যবোধ", "Our Core Values")}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="liquid-card flex flex-col items-center text-center p-6 rounded-3xl"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: v.color + "25" }}>
                  <v.icon size={26} style={{ color: v.color }} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-piwva-sage font-semibold text-sm uppercase tracking-widest">{t("আমাদের প্রতিশ্রুতি", "Our Promise")}</span>
            <h2 className="text-3xl font-display font-bold text-gray-800 mt-2">{t("আপনার প্রতি আমাদের অঙ্গীকার", "Our Commitment to You")}</h2>
          </div>
          <div className="bg-gradient-to-br from-piwva-sage/10 to-piwva-peach/10 rounded-3xl p-8 border border-piwva-sage/20">
            <ul className="space-y-4">
              {commitments.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-piwva-sage/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-piwva-sage text-sm font-bold">{i + 1}</span>
                  </div>
                  <p className="text-gray-700 font-medium">{c}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-4xl mb-5">👶</div>
          <h2 className="text-3xl font-display font-bold text-gray-800 mb-4">
            {t("Piwva Community-তে যোগ দিন", "Join the Piwva Community")}
          </h2>
          <p className="text-gray-500 mb-8">{t("হাজারো Parents-এর সাথে আপনার Baby Care যাত্রা শুরু করুন।", "Start your journey with thousands of parents who trust Piwva for baby care.")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="flex items-center justify-center gap-2 h-12 px-8 rounded-2xl bg-piwva-sage text-white font-semibold hover:bg-piwva-green transition-colors">
              <Users size={18} />
              {t("Community-তে যোগ দিন", "Join Community")}
            </Link>
            <Link href="/products" className="flex items-center justify-center gap-2 h-12 px-8 rounded-2xl liquid-glass-btn text-gray-700 dark:text-gray-200 font-semibold">
              {t("Products দেখুন", "Shop Products")}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
