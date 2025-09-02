'use server'

import { createServerSupabaseClient } from '@/lib/supabase-server';
import { revalidatePath } from 'next/cache';
import type { CreatePollData, VoteData } from '@/lib/types';

export async function createPollAction(data: CreatePollData, userId: string) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .insert({
        title: data.title,
        description: data.description,
        created_by: userId,
        allow_multiple_votes: data.allow_multiple_votes || false,
        is_public: data.is_public !== false,
        expires_at: data.expires_at,
      })
      .select()
      .single();

    if (pollError) throw pollError;

    const optionsData = data.options.map((text, index) => ({
      poll_id: poll.id,
      text,
      order_index: index,
    }));

    const { error: optionsError } = await supabase
      .from('poll_options')
      .insert(optionsData);

    if (optionsError) throw optionsError;

    revalidatePath('/polls');
    return { success: true, pollId: poll.id };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function submitVoteAction(voteData: VoteData, userId?: string) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { error } = await supabase
      .from('votes')
      .insert({
        poll_id: voteData.poll_id,
        option_id: voteData.option_id,
        voter_id: userId,
        voter_name: voteData.voter_name,
        voter_email: voteData.voter_email,
      });

    if (error) throw error;

    revalidatePath(`/polls/${voteData.poll_id}`);
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
} 