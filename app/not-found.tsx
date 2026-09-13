import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="display-1">404</p>
      <p className="text-[var(--muted)]">This page drifted off into space.</p>
      <Link
        href="/"
        className="btn btn-solid hl-group"
      >
        Back to home
      </Link>
    </main>
  );
}
