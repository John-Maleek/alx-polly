import { createServerSupabaseClient } from '@/lib/supabase-server';
import { type CreatePollData } from '@/lib/types';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const pollData: CreatePollData = await request.json();

    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .insert({
        title: pollData.title,
        description: pollData.description,
        created_by: user.id,
        allow_multiple_votes: pollData.allow_multiple_votes || false,
        is_public: pollData.is_public !== false,
        expires_at: pollData.expires_at,
      })
      .select()
      .single();

    if (pollError) throw pollError;

    const optionsData = pollData.options.map((text, index) => ({
      poll_id: poll.id,
      text,
      order_index: index,
    }));

    const { error: optionsError } = await supabase
      .from('poll_options')
      .insert(optionsData);

    if (optionsError) throw optionsError;

    return NextResponse.json({ success: true, pollId: poll.id });
  } catch (error) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
