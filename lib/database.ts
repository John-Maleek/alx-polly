import { createServerSupabaseClient } from '@/lib/supabase-server';
import type { PollWithOptions, PollResult } from '@/lib/types';

export async function getPollsServer() {
  const supabase = await createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from('polls')
    .select(`
      *,
      options:poll_options(*),
      votes:votes(count)
    `)
    .eq('is_active', true)
    .eq('is_public', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as PollWithOptions[];
}

export async function getPollServer(id: string) {
  const supabase = await createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from('polls')
    .select(`
      *,
      options:poll_options(*)
    `)
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error) throw error;
  return data as PollWithOptions;
}

export async function getUserPolls(userId: string) {
  const supabase = await createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from('polls')
    .select(`
      *,
      options:poll_options(*),
      votes:votes(count)
    `)
    .eq('created_by', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as PollWithOptions[];
}

export async function getPollResults(pollId: string): Promise<PollResult[]> {
  const supabase = await createServerSupabaseClient();
  
  const { data, error } = await supabase
    .rpc('get_poll_results', { poll_uuid: pollId });

  if (error) throw error;
  return data as PollResult[];
} 