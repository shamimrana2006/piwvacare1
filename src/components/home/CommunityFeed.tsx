"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Heart, MessageCircle, Share2, Bookmark, Flag, MoreHorizontal,
  Plus, Image as ImageIcon, Video, Tag, ChevronDown, BadgeCheck,
  Star, Filter, TrendingUp, Clock, Flame, X
} from "lucide-react";
import { COMMUNITY_POSTS, POST_CATEGORIES } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

const sourceFilters = ["All Posts", "Parents", "Authority", "Doctors"];
const categoryFilters = ["All", "Health", "Food", "Sleep", "Skin Care", "Development", "General"];
const sortFilters = [
  { label: "Latest", icon: Clock },
  { label: "Popular", icon: TrendingUp },
  { label: "Trending", icon: Flame },
];

type FeedPost = (typeof COMMUNITY_POSTS)[0] & {
  videoUrl?: string;
};

function PostCard({ post, index }: { post: FeedPost; index: number }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked((l) => !l);
    setLikeCount((c) => liked ? c - 1 : c + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="post-card"
    >
      {/* Post Header */}
      <div className="flex items-start justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 aspect-square shrink-0 rounded-full overflow-hidden ring-2 ring-piwva-beige ring-offset-1">
            <Image src={post.user.avatar} alt={post.user.name} fill className="object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-800 text-sm">{post.user.name}</span>
              {post.isVerified && (
                <span className={`verified-badge ${post.verifiedType === "authority" ? "verified-authority" : "verified-expert"}`}>
                  <BadgeCheck size={10} />
                  {post.verifiedType === "authority" ? "Authority" : "Doctor"}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400">{post.timestamp}</span>
              {post.babyAge && (
                <>
                  <span className="text-gray-200">•</span>
                  <span className="text-xs text-piwva-sage font-medium">Baby: {post.babyAge}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="hidden sm:inline-block text-xs px-2 py-1 rounded-full bg-piwva-warm text-piwva-brown font-medium">
            {post.category}
          </span>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-700 dark:hover:text-white transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-700 text-sm leading-relaxed">{post.content}</p>
      </div>

      {/* Media (Auto-adjusts to Landscape 16:9, Square 1:1, or Portrait 9:16 TikTok/Reels) */}
      {post.images.length > 0 && (
        <div className="mx-4 mb-3 rounded-2xl overflow-hidden bg-black/5 dark:bg-black/30 flex items-center justify-center">
          <img
            src={post.images[0]}
            alt="Post media"
            className="w-full h-auto max-h-[600px] object-contain mx-auto"
          />
        </div>
      )}

      {post.videoUrl && (
        <div className="mx-4 mb-3 rounded-2xl overflow-hidden bg-black/90 flex items-center justify-center">
          <video
            src={post.videoUrl}
            controls
            playsInline
            className="w-full h-auto max-h-[600px] object-contain mx-auto"
          />
        </div>
      )}

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs text-piwva-sage bg-piwva-sage/10 px-2.5 py-1 rounded-full cursor-pointer hover:bg-piwva-sage/20 transition-colors">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3 border-t border-piwva-beige/40 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleLike}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
              liked ? "text-red-500" : "text-gray-500 hover:text-gray-800 dark:hover:text-white"
            }`}
          >
            <Heart size={16} className={liked ? "fill-red-500 text-red-500" : ""} />
            <span>{likeCount}</span>
          </motion.button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors">
            <MessageCircle size={16} />
            <span>{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors">
            <Share2 size={16} />
            <span>{post.shares}</span>
          </button>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setSaved((s) => !s)}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl transition-colors ${
            saved ? "text-piwva-sage" : "text-gray-400 hover:text-piwva-sage"
          }`}
        >
          <Bookmark size={16} className={saved ? "fill-piwva-sage" : ""} />
        </motion.button>
      </div>
    </motion.div>
  );
}

function CreatePostBox({ onCreatePost }: { onCreatePost: (post: FeedPost) => void }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [showTagInput, setShowTagInput] = useState(false);
  const [mediaPreview, setMediaPreview] = useState<{ type: "image" | "video"; url: string } | null>(null);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExpanded(true);
    setMediaPreview({ type: "image", url: URL.createObjectURL(file) });
    e.target.value = "";
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExpanded(true);
    setMediaPreview({ type: "video", url: URL.createObjectURL(file) });
    e.target.value = "";
  };

  const handlePublish = () => {
    if (!content.trim() && !mediaPreview) return;
    const parsedTags = tagInput
      .split(",")
      .map((tag) => tag.trim().replace(/^#/, ""))
      .filter(Boolean);

    const newPost: FeedPost = {
      id: `user-${Date.now()}`,
      user: {
        name: "Sarah Parent",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop",
        role: "Parent",
      },
      timestamp: t("এইমাত্র", "Just now"),
      babyAge: "",
      category: category || "General Discussion",
      content: content.trim(),
      images: mediaPreview?.type === "image" ? [mediaPreview.url] : [],
      videoUrl: mediaPreview?.type === "video" ? mediaPreview.url : undefined,
      tags: parsedTags,
      likes: 0,
      comments: 0,
      shares: 0,
      saved: false,
      isVerified: false,
      verifiedType: "",
    };

    onCreatePost(newPost);
    setContent("");
    setCategory("");
    setTagInput("");
    setShowTagInput(false);
    setMediaPreview(null);
    setExpanded(false);
  };

  return (
    <motion.div
      layout
      className="liquid-card rounded-3xl overflow-hidden mb-5"
    >
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleVideoChange}
      />

      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 aspect-square rounded-full bg-gradient-to-br from-piwva-sage to-piwva-green flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex-1 h-10 px-4 rounded-xl bg-piwva-warm border border-piwva-beige text-gray-400 text-sm text-left hover:border-piwva-sage/50 transition-colors"
          >
            {t("আপনার Parenting অভিজ্ঞতা শেয়ার করুন...", "Share your parenting experience...")}
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 space-y-3"
            >
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t("আপনার Baby Care-এর অভিজ্ঞতা বা প্রশ্ন শেয়ার করুন...", "What's on your mind? Share your baby care experience...")}
                className="w-full p-3 rounded-xl bg-piwva-warm border border-piwva-beige text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-piwva-sage resize-none"
                rows={3}
                autoFocus
              />

              {/* Media Preview (Auto-adjusts size) */}
              {mediaPreview && (
                <div className="relative rounded-2xl overflow-hidden bg-black/5 dark:bg-black/30 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setMediaPreview(null)}
                    className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                    aria-label="Remove media"
                  >
                    <X size={15} />
                  </button>
                  {mediaPreview.type === "image" ? (
                    <img
                      src={mediaPreview.url}
                      alt="Upload preview"
                      className="w-full h-auto max-h-[420px] object-contain mx-auto"
                    />
                  ) : (
                    <video
                      src={mediaPreview.url}
                      controls
                      playsInline
                      className="w-full h-auto max-h-[420px] object-contain mx-auto"
                    />
                  )}
                </div>
              )}

              {showTagInput && (
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder={t("ট্যাগ লিখুন (কমা দিয়ে, যেমন: babycare, feeding)", "Add tags separated by commas (e.g. babycare, feeding)")}
                  className="w-full h-10 px-3 rounded-xl bg-piwva-warm border border-piwva-beige text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-piwva-sage"
                />
              )}

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-piwva-warm border border-piwva-beige text-sm text-gray-600 outline-none focus:border-piwva-sage"
              >
                <option value="">{t("Category সিলেক্ট করুন", "Select Category")}</option>
                {POST_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-piwva-sage bg-piwva-sage/10 hover:bg-piwva-sage/20 text-xs font-medium transition-colors"
                  >
                    <ImageIcon size={14} />
                    Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-piwva-brown bg-piwva-brown/10 hover:bg-piwva-brown/20 text-xs font-medium transition-colors"
                  >
                    <Video size={14} />
                    Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTagInput((s) => !s)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-blue-500 bg-blue-500/10 hover:bg-blue-500/20 text-xs font-medium transition-colors"
                  >
                    <Tag size={14} />
                    Tags
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setExpanded(false);
                      setMediaPreview(null);
                    }}
                    className="px-4 py-2 rounded-xl text-sm text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-white transition-colors"
                  >
                    {t("বাতিল", "Cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={handlePublish}
                    disabled={!content.trim() && !mediaPreview}
                    className="px-5 py-2 rounded-xl bg-piwva-sage text-white text-sm font-semibold hover:bg-piwva-green disabled:opacity-50 transition-colors"
                  >
                    {t("পোস্ট করুন", "Post")}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!expanded && (
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-piwva-beige/40">
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="flex items-center gap-1.5 flex-1 justify-center py-1.5 rounded-xl text-gray-500 hover:bg-piwva-sage/15 hover:text-piwva-sage text-xs font-medium transition-colors"
            >
              <ImageIcon size={14} className="text-piwva-sage" /> Photo
            </button>
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="flex items-center gap-1.5 flex-1 justify-center py-1.5 rounded-xl text-gray-500 hover:bg-piwva-peach/15 hover:text-piwva-peach text-xs font-medium transition-colors"
            >
              <Video size={14} className="text-piwva-brown" /> Video
            </button>
            <button
              type="button"
              onClick={() => {
                setExpanded(true);
                setShowTagInput(true);
              }}
              className="flex items-center gap-1.5 flex-1 justify-center py-1.5 rounded-xl text-gray-500 hover:bg-blue-500/15 hover:text-blue-500 dark:hover:text-blue-400 text-xs font-medium transition-colors"
            >
              <Tag size={14} className="text-blue-500" /> Tag
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function CommunityFeed() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<FeedPost[]>(COMMUNITY_POSTS);
  const [activeSource, setActiveSource] = useState("All Posts");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Latest");

  const filteredPosts = posts.filter((post) => {
    const matchSource =
      activeSource === "All Posts" ||
      (activeSource === "Parents" && post.user.role === "Parent") ||
      (activeSource === "Authority" &&
        (post.verifiedType === "authority" || post.user.role === "Authority")) ||
      (activeSource === "Doctors" &&
        (post.verifiedType === "expert" || post.user.role === "Verified Expert"));

    const matchCategory =
      activeCategory === "All" ||
      post.category.toLowerCase().includes(activeCategory.toLowerCase());

    return matchSource && matchCategory;
  }).sort((a, b) => {
    if (activeSort === "Popular") return b.likes - a.likes;
    if (activeSort === "Trending") return b.comments + b.shares - (a.comments + a.shares);
    return 0;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Feed */}
        <div className="flex-1 min-w-0">
          {/* Section Title */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-piwva-sage/15 flex items-center justify-center">
              <Star size={20} className="text-piwva-sage" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{t("Community Feed", "Community Feed")}</h2>
              <p className="text-sm text-gray-400">{t("Parents-দের সাথে শেয়ার করুন, জানুন ও কানেক্ট থাকুন", "Share, learn, and connect with parents")}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-5 space-y-3">
            {/* Source Filter */}
            <div className="flex items-center gap-2 overflow-x-auto py-1.5 scrollbar-hide">
              {sourceFilters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveSource(f)}
                  className={`filter-pill flex-shrink-0 ${activeSource === f ? "active" : ""}`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Category + Sort */}
            <div className="flex items-center gap-2 justify-between">
              <div className="flex items-center gap-2 overflow-x-auto py-1.5 scrollbar-hide flex-1">
                {categoryFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveCategory(f)}
                    className={`filter-pill flex-shrink-0 text-xs ${activeCategory === f ? "active" : ""}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {sortFilters.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => setActiveSort(s.label)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeSort === s.label
                        ? "bg-piwva-sage text-white"
                        : "text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-white"
                    }`}
                  >
                    <s.icon size={12} />
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Create Post */}
          <CreatePostBox onCreatePost={(newPost) => setPosts((prev) => [newPost, ...prev])} />

          {/* Posts */}
          <div className="flex flex-col gap-3">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, i) => (
                <PostCard key={post.id} post={post} index={i} />
              ))
            ) : (
              <div className="liquid-card rounded-3xl p-10 text-center text-gray-500 text-sm">
                {t("এই ফিল্টারে কোনো Post পাওয়া যায়নি।", "No posts found for this filter.")}
              </div>
            )}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="liquid-glass-btn flex items-center gap-2 mx-auto px-6 py-3 rounded-full text-gray-700 dark:text-gray-200 font-semibold hover:text-piwva-sage">
              {t("আরও Post দেখুন", "Load More Posts")}
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          {/* AI Assistant Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-piwva-sage/95 to-piwva-green/95 backdrop-blur-xl border border-white/40 rounded-3xl p-5 text-white mb-4 shadow-xl shadow-piwva-sage/25"
          >
            <div className="flex items-center gap-2 mb-3">
              <Star size={20} />
              <span className="font-bold">{t("AI Baby Assistant", "AI Baby Assistant")}</span>
            </div>
            <p className="text-sm text-white/85 mb-4">{t("AI-এর মাধ্যমে আপনার শিশুর বয়স অনুযায়ী Baby Care গাইড নিন।", "Get personalized baby care guidance powered by AI.")}</p>
            <input
              type="text"
              placeholder={t("Baby Care নিয়ে যেকোনো প্রশ্ন করুন...", "Ask anything about baby care...")}
              className="w-full h-9 px-3.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/35 text-sm text-white placeholder:text-white/65 outline-none focus:bg-white/30 mb-3"
            />
            <button className="w-full h-9 rounded-full bg-white text-piwva-sage font-semibold text-sm hover:bg-white/90 transition-colors shadow-sm">
              {t("AI-কে জিজ্ঞাসা করুন", "Ask AI Assistant")}
            </button>
          </motion.div>

          {/* Trending Topics */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="liquid-card rounded-3xl p-4 mb-4"
          >
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <TrendingUp size={16} className="text-piwva-peach" />
              {t("জনপ্রিয় টপিক", "Trending Topics")}
            </h3>
            {["#tummytime", "#breastfeeding", "#solidfoods", "#teething", "#sleeptraining"].map((tag) => (
              <div key={tag} className="flex items-center justify-between py-2 border-b border-piwva-beige/30 last:border-0">
                <span className="text-sm text-piwva-sage font-medium cursor-pointer hover:text-piwva-green">{tag}</span>
                <span className="text-xs text-gray-400">{Math.floor(Math.random() * 500 + 100)} posts</span>
              </div>
            ))}
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="liquid-card rounded-3xl p-4"
          >
            <h3 className="font-bold text-gray-800 mb-3">{t("দ্রুত অ্যাক্সেস", "Quick Access")}</h3>
            {[
              { emoji: "🛒", label: t("Baby Products দেখুন", "Shop Baby Products"), href: "/products" },
              { emoji: "🚨", label: t("Health ও Emergency গাইড", "Emergency Guide"), href: "/emergency" },
              { emoji: "👶", label: t("শিশুর বিকাশ (Milestones)", "Baby Milestones"), href: "/emergency?age=0-3" },
              { emoji: "🤖", label: "AI Assistant", href: "/ai-assistant" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="flex items-center gap-3 py-2.5 text-sm text-gray-600 hover:text-piwva-sage transition-colors border-b border-piwva-beige/30 last:border-0">
                <span>{item.emoji}</span>
                {item.label}
              </a>
            ))}
          </motion.div>
        </aside>
      </div>
    </section>
  );
}
