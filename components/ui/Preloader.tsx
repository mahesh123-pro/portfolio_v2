// First-load splash: MK monogram, then a CSS-driven fade out.
//
// Deliberately not a client component and deliberately not JS-driven. An
// earlier version removed itself in a useEffect, which meant the overlay
// covered the whole page until React hydrated — a black screen for anyone on
// a slow connection, and nothing at all if the bundle failed. The animation
// below runs from the stylesheet, so the page is reachable without JS.
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden>
      <div className="preloader-mark">
        <span className="font-display text-5xl font-bold tracking-tight text-gradient">MK</span>
        <span className="preloader-bar" />
      </div>
    </div>
  );
}
