/**
 * A synchronous inline script that runs while the browser parses the HTML —
 * before the first paint, and before React is involved at all.
 *
 * This is the only way to settle client-only state (a stored theme, a
 * once-per-session splash flag) without a flash: `useEffect` runs after paint,
 * and even `useLayoutEffect` runs after hydration, which on a slow connection
 * is long after the server HTML has been painted.
 *
 * The type swap is the pattern from Next's "preventing flash before hydration"
 * guide. React warns in development whenever a component renders a `<script>`,
 * because scripts inserted through a DOM update never execute — so the script
 * is real JavaScript when the server writes it into the HTML, and inert
 * `text/plain` on the client where it could not have run anyway.
 * `suppressHydrationWarning` covers the resulting type mismatch.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
