"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <div className="mx-auto mb-8 h-32 w-32 rounded-full border border-red-500/20 bg-red-500/10 flex items-center justify-center">
          <svg 
            className="h-16 w-16 text-red-400" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4">Something went wrong!</h1>
        <p className="text-neutral-300 mb-8 max-w-md mx-auto">
          We encountered an unexpected error. Don&apos;t worry, our team has been notified.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
            <span className="relative text-white">Try again</span>
          </button>
          
          <Link 
            href="/" 
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/90 hover:bg-white/10 transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
