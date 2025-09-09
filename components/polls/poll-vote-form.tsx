'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import type { PollWithOptions } from '@/lib/types';

export default function PollVoteForm({ poll }: { poll: PollWithOptions }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOption) {
      setError('Please select an option to vote.');
      return;
    }
    setLoading(true);
    setError('');

    const response = await fetch(`/api/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        poll_id: poll.id,
        option_id: selectedOption,
      }),
    });

    if (response.ok) {
      router.refresh();
    } else {
      const data = await response.json();
      setError(data.error || 'Failed to submit vote.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-2">
      {error && <p className="text-red-500">{error}</p>}
      {poll.options.map((option) => (
        <Button
          key={option.id}
          variant={selectedOption === option.id ? 'default' : 'outline'}
          className="justify-start"
          onClick={() => setSelectedOption(option.id)}
          type="button"
        >
          {option.text}
        </Button>
      ))}
      <Button type="submit" disabled={loading || !selectedOption}>
        {loading ? 'Voting...' : 'Vote'}
      </Button>
    </form>
  );
}
