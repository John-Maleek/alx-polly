import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">ALX Polly</Link>
        <nav className="flex items-center gap-2">
          <Link href="/polls" className="text-sm">Polls</Link>
          <Link
            href="/polls/new"
            className="inline-flex items-center justify-center rounded-md border border-border bg-background hover:bg-muted h-9 px-3 text-sm"
          >
            New Poll
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex items-center justify-center rounded-md bg-foreground text-background hover:opacity-90 h-9 px-3 text-sm"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
} 