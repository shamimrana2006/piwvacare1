"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Info,
  ChevronRight,
  X,
  Phone,
  PhoneCall,
  Shield,
  Baby,
  Bot,
  Stethoscope,
  Send,
  CheckCircle2,
  HeartPulse,
} from "lucide-react";
import { EMERGENCY_INFO, AGE_GROUPS } from "@/lib/data";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";

const emergencyTopics = [
  {
    title: "Breathing Difficulty",
    emoji: "🫁",
    severity: "critical",
    signs: [
      "Blue or pale skin",
      "Rapid or labored breathing",
      "Nostrils flaring or ribs pulling in",
    ],
    action:
      "Call emergency services immediately. Keep baby calm and upright if possible.",
  },
  {
    title: "High Fever",
    emoji: "🌡️",
    severity: "warning",
    signs: [
      "Temperature above 38°C in newborns",
      "Above 39°C in older infants",
      "Stiff neck or rash with fever",
    ],
    action:
      "Under 3 months: call a doctor immediately. Older babies: monitor closely and consult your pediatrician.",
  },
  {
    title: "Seizures",
    emoji: "⚡",
    severity: "critical",
    signs: [
      "Uncontrolled shaking or jerking",
      "Body stiffening",
      "Temporary unresponsiveness",
    ],
    action:
      "Call emergency services immediately. Place baby on a flat surface on their side. Do not restrain.",
  },
  {
    title: "Severe Allergic Reaction",
    emoji: "⚠️",
    severity: "critical",
    signs: [
      "Swelling of face, lips, or throat",
      "Difficulty swallowing or breathing",
      "Rapidly spreading hives",
    ],
    action:
      "Call emergency services immediately. Use prescribed epinephrine auto-injector if available.",
  },
  {
    title: "Dehydration",
    emoji: "💧",
    severity: "warning",
    signs: [
      "No wet diapers for 6+ hours",
      "Sunken soft spot (fontanelle)",
      "No tears when crying & dry mouth",
    ],
    action:
      "Offer breast milk or formula frequently. Seek immediate medical care if symptoms persist.",
  },
  {
    title: "Choking",
    emoji: "🚨",
    severity: "critical",
    signs: [
      "Cannot cry, cough, or make sound",
      "Difficulty breathing",
      "Face turning red or blue",
    ],
    action:
      "For infants: 5 back blows + 5 chest thrusts. Call emergency services immediately.",
  },
];

const detailedInfo: Record<
  string,
  {
    whatIsIt: string;
    whyHappens: string;
    whatToDo: string[];
    whatToAvoid: string[];
    whenMedical: string;
    additional: string;
  }
> = {
  ei1: {
    whatIsIt:
      "Newborns sleep 16–18 hours per day in short 2–4 hour stretches. Safe sleep practices are critical for preventing Sudden Infant Death Syndrome (SIDS).",
    whyHappens:
      "Babies have underdeveloped sleep cycles and need frequent feeding. Their nervous systems require constant regulation.",
    whatToDo: [
      "Always place baby on their BACK to sleep",
      "Use a firm, flat sleep surface",
      "Keep the sleep area free of soft objects",
      "Maintain room temperature at 20–22°C",
      "Room-share (without bed-sharing) for the first 6 months",
    ],
    whatToAvoid: [
      "Never use soft bedding, pillows, or crib bumpers",
      "Avoid overheating",
      "Never leave baby unattended on adult beds or sofas",
    ],
    whenMedical:
      "If baby sleeps more than 5 hours without feeding in the first month, has difficulty breathing, or shows color changes.",
    additional:
      "The AAP recommends offering a pacifier at nap and bedtime once breastfeeding is established.",
  },
};

function InfoCardModal({
  info,
  onClose,
}: {
  info: (typeof EMERGENCY_INFO)["0-3"][0];
  onClose: () => void;
}) {
  const detail = detailedInfo[info.id];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 modal-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 350, damping: 26 }}
        className="liquid-glass-sheet rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 backdrop-blur-xl bg-white/60 dark:bg-[#161D1A]/75 flex items-center justify-between p-5 border-b border-white/40 dark:border-white/10 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{info.icon}</span>
            <div>
              <h3 className="font-bold text-gray-800">{info.title}</h3>
              <span className="text-xs text-piwva-sage font-semibold">{info.category}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {detail ? (
            <>
              <div>
                <h4 className="font-bold text-gray-800 mb-1.5 text-sm">What is it?</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{detail.whatIsIt}</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1.5 text-sm">Why does it happen?</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{detail.whyHappens}</p>
              </div>
              <div>
                <h4 className="font-bold mb-2 text-sm text-emerald-600 dark:text-emerald-400">
                  ✅ What Parents Should Do
                </h4>
                <ul className="space-y-1.5">
                  {detail.whatToDo.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2 text-sm text-rose-600 dark:text-rose-400">
                  ❌ What Parents Should Avoid
                </h4>
                <ul className="space-y-1.5">
                  {detail.whatToAvoid.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-rose-500 mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl p-4 bg-amber-500/10 border border-amber-500/25">
                <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-1 text-sm">
                  🏥 When to Seek Medical Help
                </h4>
                <p className="text-sm text-amber-700/90 dark:text-amber-200/90">{detail.whenMedical}</p>
              </div>
              <div className="rounded-2xl p-4 bg-piwva-sage/10 border border-piwva-sage/25 text-sm text-gray-700 dark:text-gray-200">
                <p className="font-semibold mb-1 text-piwva-sage">💡 Additional Note</p>
                <p>{detail.additional}</p>
              </div>
            </>
          ) : (
            <p className="text-gray-600 text-sm">
              Detailed guidance for this topic is coming soon. Always consult your pediatrician for personalized care.
            </p>
          )}

          <div className="rounded-2xl p-4 text-xs text-gray-500 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
            ⚕️ <strong>Disclaimer:</strong> This information is for educational purposes only and is not a substitute for professional medical advice.
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AiChatModal({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; content: string; time: string; suggestions?: string[] }[]
  >([
    {
      role: "ai",
      content: t(
        "👋 হাই! আমি Piwva AI। আপনার Baby-র Feeding, ঘুম, জ্বর বা প্রতিদিনের যত্ন নিয়ে যেকোনো প্রশ্ন করতে পারেন।\n\n⚠️ জরুরি অবস্থায় দেরি না করে সাথে সাথে 999-এ কল করুন।",
        "👋 Hi! I'm Piwva AI. Ask me anything about baby feeding, sleep, fever, hygiene, or daily care.\n\n⚠️ For life-threatening emergencies, please call 999 immediately."
      ),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      suggestions: [
        t("নবজাতকের Feeding গাইড", "Newborn feeding guide"),
        t("নিরাপদ ঘুমের টিপস", "Safe sleep tips"),
        t("বেশি জ্বর হলে কী করবো?", "What to do for high fever?"),
        t("Dehydration-এর লক্ষণ", "Signs of dehydration"),
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getAiReply = (text: string) => {
    const q = text.toLowerCase();
    if (q.includes("feed") || q.includes("milk") || q.includes("breast")) {
      return {
        content:
          "🍼 Feeding Guide:\n• Breastfeed on demand every 2–3 hours for newborns.\n• Look for 6+ wet diapers/day and steady weight gain.\n• Sterilize bottles for babies under 3 months.\n\nAlways consult your pediatrician for personalized feeding advice.",
        suggestions: ["Safe sleep tips", "Signs of dehydration", "Burping tips"],
      };
    }
    if (q.includes("sleep") || q.includes("nap") || q.includes("night")) {
      return {
        content:
          "😴 Safe Sleep Tips (AAP):\n• Always place baby on their BACK to sleep.\n• Use a firm, flat mattress with no pillows or loose blankets.\n• Room-share (without bed-sharing) for the first 6 months.\n• Keep room temperature around 20–22°C.",
        suggestions: ["Newborn feeding guide", "Colic soothing tips"],
      };
    }
    if (q.includes("fever") || q.includes("temp") || q.includes("hot")) {
      return {
        content:
          "🌡️ Fever Guidance:\n• Under 3 months with temp ≥ 38°C: contact a doctor immediately.\n• Keep baby hydrated with breast milk or formula.\n• Dress baby in light clothing.\n\n🚨 Seek urgent care if fever comes with rash, stiff neck, or trouble breathing.",
        suggestions: ["Signs of dehydration", "When to call 999?"],
      };
    }
    if (q.includes("dehydrat") || q.includes("water") || q.includes("diaper")) {
      return {
        content:
          "💧 Signs of Dehydration:\n• No wet diapers for 6+ hours\n• Dry mouth or crying without tears\n• Sunken soft spot (fontanelle) or unusual drowsiness\n\nOffer feeds frequently and contact a doctor if symptoms continue.",
        suggestions: ["What to do for high fever?", "Newborn feeding guide"],
      };
    }
    if (q.includes("999") || q.includes("breath") || q.includes("chok") || q.includes("emergency")) {
      return {
        content:
          "🚨 Emergency Warning:\nIf your baby has trouble breathing, turns blue/pale, has seizures, or is unresponsive — call 999 immediately and seek emergency medical help.",
        suggestions: ["What to do for high fever?", "Safe sleep tips"],
      };
    }
    return {
      content:
        "Thank you for your question! I can help with general baby care, feeding, sleep, fever, and hygiene guidance.\n\n⚕️ This is educational information only — please consult a pediatrician for diagnosis or treatment.",
      suggestions: [
        "Newborn feeding guide",
        "Safe sleep tips",
        "What to do for high fever?",
      ],
    };
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: trimmed,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAiReply(trimmed);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: reply.content,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          suggestions: reply.suggestions,
        },
      ]);
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 modal-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 18 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 18 }}
        transition={{ type: "spring", stiffness: 350, damping: 26 }}
        className="liquid-glass-sheet rounded-3xl max-w-lg w-full h-[80vh] max-h-[640px] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-piwva-sage to-piwva-green text-white flex items-center justify-center shadow-sm">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm sm:text-base">{t("Piwva AI Assistant", "Piwva AI Assistant")}</h3>
              <p className="text-[11px] text-white/80 font-medium">{t("Baby Care ও Health গাইড", "Baby Care & Health Guidance")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/15 text-white/85"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-piwva-sage to-piwva-green text-white rounded-br-sm"
                    : "bg-white/15 text-white border border-white/25 rounded-bl-sm"
                }`}
              >
                {msg.content}
              </div>
              <span className="text-[10px] text-white/65 mt-1 px-1">{msg.time}</span>

              {msg.role === "ai" && msg.suggestions && idx === messages.length - 1 && !isTyping && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {msg.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSend(s)}
                      className="text-[11px] px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start">
              <div className="bg-white/15 border border-white/25 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [-3, 0, -3] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                    className="w-1.5 h-1.5 rounded-full bg-white"
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-3 sm:p-4 border-t border-white/20 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("Feeding, ঘুম বা জ্বর নিয়ে প্রশ্ন লিখুন...", "Ask about feeding, sleep, fever...")}
            className="flex-1 px-4 py-2.5 rounded-full bg-white/15 border border-white/25 text-sm text-white placeholder:text-white/65 focus:outline-none focus:border-white/50"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white flex items-center justify-center disabled:opacity-50 hover:opacity-95 transition-opacity flex-shrink-0"
          >
            <Send size={16} />
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function EmergencyPage() {
  const { t } = useLanguage();
  const [selectedAge, setSelectedAge] = useState("0-3");
  const [selectedCard, setSelectedCard] = useState<(typeof EMERGENCY_INFO)["0-3"][0] | null>(null);
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [doctorSent, setDoctorSent] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showLogo, setShowLogo] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const infoCards = EMERGENCY_INFO[selectedAge as keyof typeof EMERGENCY_INFO] || EMERGENCY_INFO["0-3"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient min-h-[calc(100dvh-76px)] md:min-h-screen flex flex-col justify-center pt-8 md:pt-24 pb-10 px-4">
        <div className="max-w-5xl mx-auto text-center">
          {/* Large Animated Piwva Logo <-> Support Icon */}
          <div className="h-20 sm:h-24 flex items-center justify-center mb-4">
            <AnimatePresence mode="wait">
              {showLogo ? (
                <motion.div
                  key="piwva-logo"
                  initial={{ opacity: 0, scale: 0.75, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.75, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-32 h-14 sm:w-40 sm:h-16"
                >
                  <Image
                    src="/logo/piwva.png"
                    alt="Piwva"
                    fill
                    className="object-contain dark:brightness-0 dark:invert"
                    priority
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="support-icon"
                  initial={{ opacity: 0, scale: 0.75, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.75, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-piwva-sage"
                >
                  <HeartPulse size={60} className="sm:w-16 sm:h-16 animate-pulse" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-800 mb-3"
          >
            {t("Baby Health টিপস ও", "Baby Health Tips &")}{" "}
            <span className="text-piwva-sage">{t("Emergency Care", "Emergency Care")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-8"
          >
            {t(
              "তাৎক্ষণিক AI Baby Care পরামর্শ নিন, Pediatrician Doctor-এর সাথে যোগাযোগ করুন অথবা সরাসরি সরকারি জরুরি সেবায় কল করুন।",
              "Get instant AI baby care guidance, connect with a pediatrician, or reach government emergency services right away."
            )}
          </motion.p>

          {/* 3 Big Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto mb-6"
          >
            {/* 1. Ask AI */}
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className="group w-full min-w-0 liquid-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center text-center gap-3 border border-piwva-sage/30 hover:border-piwva-sage/60 hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-piwva-sage to-piwva-green text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Bot size={28} />
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-gray-800 [overflow-wrap:anywhere]">{t("Ask AI (AI চ্যাট)", "Ask AI")}</div>
                <div className="text-xs text-gray-500 mt-0.5 [overflow-wrap:anywhere]">
                  {t("তাৎক্ষণিক Baby Care গাইড", "Instant baby care guidance")}
                </div>
              </div>
            </button>

            {/* 2. Contact Doctor */}
            <button
              type="button"
              onClick={() => {
                setDoctorSent(false);
                setShowDoctorModal(true);
              }}
              className="group w-full min-w-0 liquid-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center text-center gap-3 border border-sky-500/25 hover:border-sky-500/55 hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Stethoscope size={28} />
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-gray-800 [overflow-wrap:anywhere]">{t("Contact Doctor", "Contact Doctor")}</div>
                <div className="text-xs text-gray-500 mt-0.5 [overflow-wrap:anywhere]">
                  {t("Pediatrician-এর পরামর্শ নিন", "Consult a pediatrician")}
                </div>
              </div>
            </button>

            {/* 3. Call Emergency (Govt) */}
            <a
              href="tel:999"
              className="group w-full min-w-0 liquid-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center text-center gap-3 border border-rose-500/30 hover:border-rose-500/65 bg-rose-500/5 dark:bg-rose-500/10 hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <PhoneCall size={26} />
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-rose-600 dark:text-rose-400 [overflow-wrap:anywhere]">
                  {t("Call Emergency (Govt)", "Call Emergency (Govt)")}
                </div>
                <div className="text-xs text-gray-500 mt-0.5 [overflow-wrap:anywhere]">
                  {t("সাথে সাথে 999-এ কল করুন", "Dial 999 immediately")}
                </div>
              </div>
            </a>
          </motion.div>

          {/* Subtle Emergency Note */}
          <p className="text-xs text-gray-500 flex items-center justify-center gap-1.5">
            <AlertTriangle size={13} className="text-rose-500 flex-shrink-0" />
            <span>
              {t(
                "জীবন-ঝুঁকিপূর্ণ জরুরি অবস্থায় সাথে সাথে 999-এ কল করুন। ওয়েবসাইট বা AI উত্তরের জন্য অপেক্ষা করবেন না।",
                "In a life-threatening emergency, call 999 immediately. Do not wait for website or AI responses."
              )}
            </span>
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        {/* Simple Age Filter Pills */}
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Baby size={18} className="text-piwva-sage" />
            {t("শিশুর বয়স সিলেক্ট করুন", "Select Baby Age Group")}
          </h2>
          <div className="flex items-center gap-2 overflow-x-auto py-1.5 scrollbar-hide">
            {AGE_GROUPS.map((ag) => (
              <button
                key={ag.id}
                onClick={() => setSelectedAge(ag.id)}
                className={`filter-pill flex-shrink-0 text-xs ${
                  selectedAge === ag.id ? "active" : ""
                }`}
              >
                <span>{ag.emoji}</span>
                <span>{ag.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Care Guide Cards */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              {t("Care গাইড", "Care Guide")} —{" "}
              <span className="text-piwva-sage">
                {AGE_GROUPS.find((a) => a.id === selectedAge)?.label}
              </span>
            </h2>
            <span className="text-xs text-gray-500">{infoCards.length} topics</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {infoCards.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="info-card cursor-pointer"
                onClick={() => setSelectedCard(card)}
              >
                <div className="info-card-icon w-11 h-11 rounded-2xl bg-piwva-sage/15 border border-piwva-sage/20 flex items-center justify-center text-2xl mb-3">
                  {card.icon}
                </div>
                <span className="text-[11px] font-semibold text-piwva-sage uppercase tracking-wider">
                  {card.category}
                </span>
                <h3 className="font-bold text-gray-800 mt-1 mb-1.5 text-base">{card.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">{card.shortDesc}</p>
                <div className="flex items-center gap-1 text-piwva-sage text-xs font-semibold">
                  Read More <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Simple Adaptive Emergency Situations */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-1 flex items-center gap-2">
            <AlertTriangle size={18} className="text-rose-500" />
            Emergency Situations – What to Do
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            Recognize warning signs and take immediate action
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyTopics.map((topic, i) => {
              const isCritical = topic.severity === "critical";
              return (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`liquid-card rounded-3xl p-5 border-l-4 ${
                    isCritical ? "border-l-rose-500" : "border-l-amber-500"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{topic.emoji}</span>
                    <div>
                      <h3 className="font-bold text-gray-800 text-base">{topic.title}</h3>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wide ${
                          isCritical
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {isCritical ? "Critical" : "Warning"}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1 mb-3">
                    {topic.signs.map((sign, si) => (
                      <li key={si} className="text-xs text-gray-600 flex items-start gap-1.5">
                        <span className={isCritical ? "text-rose-500" : "text-amber-500"}>•</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`p-3 rounded-2xl text-xs border ${
                      isCritical
                        ? "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-300"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    <span className="font-bold">Immediate Action: </span>
                    {topic.action}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Simple Help Box */}
        <div className="liquid-card rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-gray-800 text-lg mb-1">{t("পার্সোনালাইজড সাহায্য দরকার?", "Need Personalized Help?")}</h3>
            <p className="text-gray-500 text-sm">
              {t("শিশুর বয়স অনুযায়ী দ্রুত গাইড পেতে আমাদের AI Baby Care Assistant-কে জিজ্ঞাসা করুন।", "Ask our AI Baby Care Assistant for quick age-based guidance.")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white font-semibold text-sm shadow-md hover:scale-105 transition-transform"
          >
            <Info size={16} />
            {t("AI Assistant-কে জিজ্ঞাসা করুন", "Ask AI Assistant")}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedCard && (
          <InfoCardModal info={selectedCard} onClose={() => setSelectedCard(null)} />
        )}
      </AnimatePresence>

      {/* Contact Doctor Modal */}
      <AnimatePresence>
        {showDoctorModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 modal-overlay"
            onClick={() => setShowDoctorModal(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 350, damping: 26 }}
              className="liquid-glass-sheet rounded-3xl max-w-md w-full p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <Stethoscope size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Contact a Doctor</h3>
                    <p className="text-xs text-gray-500">Pediatrician Consultation</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDoctorModal(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
                >
                  <X size={18} />
                </button>
              </div>

              {doctorSent ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 size={40} className="text-piwva-sage mx-auto" />
                  <h4 className="font-bold text-gray-800">Request Submitted</h4>
                  <p className="text-xs text-gray-500">
                    An on-call pediatrician will reach out to you shortly. For urgent symptoms, please call 999.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowDoctorModal(false)}
                    className="px-5 py-2 rounded-full bg-piwva-sage text-white text-xs font-semibold"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDoctorSent(true);
                  }}
                  className="space-y-3"
                >
                  <a
                    href="tel:16263"
                    className="flex items-center justify-between p-3 rounded-2xl bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-semibold hover:bg-sky-500/15 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Phone size={14} />
                      Govt. Health Helpline (Shastho Batayon)
                    </span>
                    <span className="font-bold">16263</span>
                  </a>

                  <input
                    type="text"
                    required
                    placeholder="Baby's age (e.g. 6 months)"
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-piwva-sage"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Your phone number"
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-piwva-sage"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Briefly describe baby's symptoms or question..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-piwva-sage resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity"
                  >
                    <Send size={15} />
                    Send to Pediatrician
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAiModal && <AiChatModal onClose={() => setShowAiModal(false)} />}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
