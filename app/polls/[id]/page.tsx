import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PollDetailPage({ params }: { params: { id: string } }) {
  const poll = {
    id: params.id,
    title: "Best JavaScript framework?",
    options: ["React", "Vue", "Svelte", "Angular"],
  };

  return (
    <div className="mx-auto max-w-2xl p-6 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{poll.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            {poll.options.map((opt) => (
              <Button key={opt} variant="outline" className="justify-start">
                {opt}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 