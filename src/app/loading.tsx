export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Animated background linear orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-linear-to-br from-orange-100/20 to-transparent dark:from-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-linear-to-tl from-green-100/20 to-transparent dark:from-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Main content */}
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated Logo */}
        <div className="relative">
          {/* Outer glow ring */}
          <div className="absolute inset-0 -m-8 rounded-full bg-linear-to-r from-orange-500/20 via-orange-400/20 to-green-500/20 blur-xl animate-spin-slow" />
          
          {/* Logo container with pulse */}
          <div className="relative animate-float">
            <svg
              width="80"
              height="80"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-2xl"
            >
              {/* Top diamond - pulses first */}
              <path
                d="M16 4L20 8L16 12L12 8L16 4Z"
                fill="#FF6B35"
                className="animate-pulse-diamond"
                style={{ animationDelay: '0ms' }}
              />
              
              {/* Right diamond - pulses second */}
              <path
                d="M20 8L24 12L20 16L16 12L20 8Z"
                fill="#FF8C5A"
                className="animate-pulse-diamond"
                style={{ animationDelay: '150ms' }}
              />
              
              {/* Left diamond - pulses second */}
              <path
                d="M12 8L16 12L12 16L8 12L12 8Z"
                fill="#FF8C5A"
                className="animate-pulse-diamond"
                style={{ animationDelay: '150ms' }}
              />
              
              {/* Center diamond - pulses third */}
              <path
                d="M16 12L20 16L16 20L12 16L16 12Z"
                fill="#FFA07A"
                className="animate-pulse-diamond"
                style={{ animationDelay: '300ms' }}
              />
              
              {/* Bottom stem - pulses last */}
              <path
                d="M16 20L18 22L16 28L14 22L16 20Z"
                fill="#2E7D32"
                className="animate-pulse-diamond"
                style={{ animationDelay: '450ms' }}
              />
            </svg>
          </div>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-orange-300 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>

        {/* Loading text */}
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}