"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-6">
          <div className="text-center max-w-md">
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
            
            <h1 className="text-4xl font-bold mb-4">Application Error</h1>
            <p className="text-neutral-300 mb-8">
              Something went wrong with the application. Please try refreshing the page.
            </p>
            
            <button
              onClick={reset}
              className="rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
