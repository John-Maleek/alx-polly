import { createServerSupabaseClient } from '@/lib/supabase-server';
import { type VoteData } from '@/lib/types';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    const voteData: VoteData = await request.json();

    const { error } = await supabase
      .from('votes')
      .insert({
        poll_id: voteData.poll_id,
        option_id: voteData.option_id,
        voter_id: user?.id,
        voter_name: voteData.voter_name,
        voter_email: voteData.voter_email,
      });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
