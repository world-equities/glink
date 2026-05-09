/**
 * Per-segment loading.js. Rendered briefly during route navigation.
 * Spinner only — no visible text node ("Loading" was leaking into the DOM).
 */
export default function Loading() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-surface"
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full border-2 border-ink-300/60 border-t-brand-700 animate-spin"
      />
      <span className="sr-only">Loading</span>
    </div>
  );
}
