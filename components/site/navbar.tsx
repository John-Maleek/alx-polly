'use client'

import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

export default function Navbar() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="w-full border-b border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">ALX Polly</Link>
        <nav className="flex items-center gap-2">
          <Link href="/polls" className="text-sm">Polls</Link>
          {user ? (
            <>
              <Link
                href="/polls/new"
                className="inline-flex items-center justify-center rounded-md border border-border bg-background hover:bg-muted h-9 px-3 text-sm"
              >
                New Poll
              </Link>
              <span className="text-sm text-muted-foreground">
                {user.user_metadata?.name || user.email}
              </span>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center justify-center rounded-md bg-foreground text-background hover:opacity-90 h-9 px-3 text-sm"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="inline-flex items-center justify-center rounded-md bg-foreground text-background hover:opacity-90 h-9 px-3 text-sm"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
} 