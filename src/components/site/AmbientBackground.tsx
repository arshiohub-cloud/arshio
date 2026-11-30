/**
 * AmbientBackground — Restrained static radial accent for dark authority sections.
 * Oversized blurred animated blobs removed per Direction C design rules.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(6, 182, 212, 0.08), transparent 70%)",
      }}
    />
  );
}
