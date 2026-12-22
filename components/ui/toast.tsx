/** A small, non-blocking message that sits at the bottom of the screen. */
export function Toast({ message }: { message: string }) {
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      {message && (
        <p className="rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-3)] px-4 py-2 text-sm shadow-lg">
          {message}
        </p>
      )}
    </div>
  );
}
