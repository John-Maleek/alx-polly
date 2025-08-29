import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const demoPolls = [
  { id: "1", title: "Best JavaScript framework?", votes: 123 },
  { id: "2", title: "Light or Dark theme?", votes: 87 },
];

export default function PollsPage() {
  return (
    <div className="mx-auto max-w-5xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Polls</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {demoPolls.map((poll) => (
          <Link key={poll.id} href={`/polls/${poll.id}`}>
            <Card className="hover:bg-muted/50">
              <CardHeader>
                <CardTitle className="text-base">{poll.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{poll.votes} votes</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
} 