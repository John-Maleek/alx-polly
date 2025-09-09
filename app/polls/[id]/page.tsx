import PollVoteForm from "@/components/polls/poll-vote-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPollServer } from "@/lib/database";
import { notFound } from "next/navigation";

export default async function PollDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  try {
    const poll = await getPollServer(id);

    return (
      <div className="mx-auto max-w-2xl p-6 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>{poll.title}</CardTitle>
            {poll.description && (
              <p className="text-muted-foreground">{poll.description}</p>
            )}
          </CardHeader>
          <CardContent>
            <PollVoteForm poll={poll} />
          </CardContent>
        </Card>
      </div>
    );
  } catch {
    notFound();
  }
} 