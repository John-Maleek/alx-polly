import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPollsServer } from "@/lib/database";
import { Suspense } from "react";

async function PollsList() {
  const polls = await getPollsServer();

  if (polls.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-muted-foreground mb-2">
          No polls yet
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Be the first to create a poll!
        </p>
        <Link href="/polls/new">
          <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background hover:opacity-90 px-4 py-2 text-sm font-medium">
            Create Your First Poll
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {polls.map((poll) => (
        <Link key={poll.id} href={`/polls/${poll.id}`}>
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-base line-clamp-2">{poll.title}</CardTitle>
              {poll.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {poll.description}
                </p>
              )}
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{poll.options.length} options</span>
                <span>{new Date(poll.created_at).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function PollsLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[...Array(4)].map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-3 bg-muted rounded w-1/2"></div>
          </CardHeader>
          <CardContent>
            <div className="h-3 bg-muted rounded w-1/4"></div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function PollsPage() {
  return (
    <div className="mx-auto max-w-5xl p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Polls</h1>
        <Link href="/polls/new">
          <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background hover:opacity-90 px-4 py-2 text-sm font-medium">
            Create Poll
          </button>
        </Link>
      </div>
      
      <Suspense fallback={<PollsLoading />}>
        <PollsList />
      </Suspense>
    </div>
  );
} 