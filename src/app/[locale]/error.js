"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Surface to monitoring; intentional for runtime errors.
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-[60vh] flex items-center bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900 text-white">
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-xs uppercase tracking-[0.2em] text-brand-300 font-medium mb-4">
          Error
        </div>
        <h1 className="font-serif text-4xl md:text-6xl tracking-tight leading-[1.05] text-white mb-6">
          Something went wrong.
        </h1>
        <p className="text-brand-100/90 mb-8 leading-relaxed">
          Please try again. If the problem persists, contact us directly.
        </p>
        <button
          type="button"
          onClick={reset}
          className="bg-brand-700 hover:bg-brand-600 text-white px-6 py-3 text-sm font-medium transition-colors rounded-md border border-brand-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
