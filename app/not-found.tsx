import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <p className="text-[var(--muted)]">This page drifted off into space.</p>
      <Link
        href="/"
        className="rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] px-6 py-3 text-sm text-white glow-primary"
      >
        Back to home
      </Link>
    </main>
  );
}
