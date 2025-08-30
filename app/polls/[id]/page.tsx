import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PollDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const poll = {
    id,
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