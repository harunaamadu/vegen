import { Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-200/30 dark:bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-200/30 dark:bg-red-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Main content */}
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        {/* Broken logo pieces */}
        <div className="relative mb-3 flex justify-center">
          <div className="relative w-32 h-32">
            {/* Scattered diamond pieces */}
            <svg
              width="128"
              height="128"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0"
            >
              {/* Top diamond - tilted and offset */}
              <g className="animate-float-piece-1">
                <path
                  d="M16 4L20 8L16 12L12 8L16 4Z"
                  fill="#FF6B35"
                  opacity="0.7"
                  transform="translate(-2, -3) rotate(-15 16 8)"
                />
              </g>

              {/* Right diamond - drifting right */}
              <g className="animate-float-piece-2">
                <path
                  d="M20 8L24 12L20 16L16 12L20 8Z"
                  fill="#FF8C5A"
                  opacity="0.7"
                  transform="translate(3, 0) rotate(10 20 12)"
                />
              </g>

              {/* Left diamond - drifting left */}
              <g className="animate-float-piece-3">
                <path
                  d="M12 8L16 12L12 16L8 12L12 8Z"
                  fill="#FF8C5A"
                  opacity="0.7"
                  transform="translate(-3, 0) rotate(-10 12 12)"
                />
              </g>

              {/* Center diamond - slightly down */}
              <g className="animate-float-piece-4">
                <path
                  d="M16 12L20 16L16 20L12 16L16 12Z"
                  fill="#FFA07A"
                  opacity="0.7"
                  transform="translate(0, 2)"
                />
              </g>

              {/* Bottom stem - falling */}
              <g className="animate-fall-piece">
                <path
                  d="M16 20L18 22L16 28L14 22L16 20Z"
                  fill="#2E7D32"
                  opacity="0.5"
                  transform="translate(0, 4) rotate(5 16 24)"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* 404 Text */}
        <div className="mb-3">
          <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary via-red-500 to-primary mb-2 animate-linear">
            404
          </h1>
          <div className="h-1 w-24 mx-auto bg-linear-to-r from-orange-500 to-red-500 rounded-full" />
        </div>

        {/* Message */}
        <h2 className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
          Page Not Found
        </h2>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for seems to have scattered into pieces.
          Let's get you back on track.
        </p>

        {/* Action buttons */}
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 gap-2 py-3 rounded-lg bg-linear-to-r from-primary to-red-500 text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          <Home size={14} />
          Go Home
        </Link>

        {/* Helpful links */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-500 mb-3">
            Looking for something specific?
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-sm">
            <a
              href="/about"
              className="text-orange-600 dark:text-orange-400 hover:underline"
            >
              About
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href="/contact"
              className="text-orange-600 dark:text-orange-400 hover:underline"
            >
              Contact
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href="/help"
              className="text-orange-600 dark:text-orange-400 hover:underline"
            >
              Help Center
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
