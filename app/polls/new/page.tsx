'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useAuth } from "@/contexts/auth-context";
import ProtectedRoute from "@/components/auth/protected-route";

export default function NewPollPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState("");
  const [allowMultipleVotes, setAllowMultipleVotes] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!user) {
      setError("You must be logged in to create a poll");
      setLoading(false);
      return;
    }

    if (!title.trim()) {
      setError("Please enter a poll title");
      setLoading(false);
      return;
    }

    const optionsList = options
      .split('\n')
      .map(opt => opt.trim())
      .filter(opt => opt.length > 0);

    if (optionsList.length < 2) {
      setError("Please provide at least 2 options");
      setLoading(false);
      return;
    }

    if (optionsList.length > 10) {
      setError("Please provide no more than 10 options");
      setLoading(false);
      return;
    }

    const response = await fetch('/api/polls', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: title.trim(),
        description: description.trim(),
        options: optionsList,
        allow_multiple_votes: allowMultipleVotes,
      }),
    });

    const result = await response.json();

    if (result.success) {
      router.push(`/polls/${result.pollId}`);
    } else {
      setError(result.error || "Failed to create poll");
      setLoading(false);
    }
  };

  const optionCount = options
    .split('\n')
    .map(opt => opt.trim())
    .filter(opt => opt.length > 0).length;

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-2xl p-6">
        <Card>
          <CardHeader>
            <CardTitle>Create New Poll</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                  {error}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="title">Poll Question *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., What's your favorite programming language?"
                  required
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground">
                  {title.length}/200 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add more context about your poll..."
                  maxLength={500}
                />
                <p className="text-xs text-muted-foreground">
                  {description.length}/500 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="options">Poll Options *</Label>
                <Textarea
                  id="options"
                  value={options}
                  onChange={(e) => setOptions(e.target.value)}
                  placeholder="Enter one option per line&#10;e.g.,&#10;JavaScript&#10;Python&#10;TypeScript&#10;Rust"
                  required
                  rows={6}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{optionCount} options</span>
                  <span>Minimum 2, Maximum 10</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="allowMultipleVotes"
                    checked={allowMultipleVotes}
                    onChange={(e) => setAllowMultipleVotes(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="allowMultipleVotes" className="text-sm">
                    Allow multiple votes per user
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground">
                  If enabled, users can vote for multiple options
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  type="submit" 
                  disabled={loading || !title.trim() || optionCount < 2}
                  className="flex-1"
                >
                  {loading ? "Creating Poll..." : "Create Poll"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.back()}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
} 