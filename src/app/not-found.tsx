"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-6 md:pt-20">
      <div className="liquid-card rounded-3xl p-8 max-w-md w-full text-center">
        <div className="text-5xl mb-4">🍼</div>
        <h1 className="text-2xl font-display font-bold text-gray-800 mb-2">Page Not Found</h1>
        <p className="text-sm text-gray-500 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-piwva-sage to-piwva-green text-white text-sm font-semibold shadow-md hover:scale-105 transition-transform"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
