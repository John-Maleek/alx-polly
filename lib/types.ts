export interface Poll {
  id: string;
  title: string;
  description?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  expires_at?: string;
  allow_multiple_votes: boolean;
  is_public: boolean;
}

export interface PollOption {
  id: string;
  poll_id: string;
  text: string;
  created_at: string;
  order_index: number;
}

export interface Vote {
  id: string;
  poll_id: string;
  option_id: string;
  voter_id?: string;
  voter_email?: string;
  voter_name?: string;
  created_at: string;
  ip_address?: string;
  user_agent?: string;
}

export interface PollWithOptions extends Poll {
  options: PollOption[];
}

export interface PollResult {
  option_id: string;
  option_text: string;
  vote_count: number;
  percentage: number;
}

export interface CreatePollData {
  title: string;
  description?: string;
  options: string[];
  allow_multiple_votes?: boolean;
  is_public?: boolean;
  expires_at?: string;
}

export interface VoteData {
  poll_id: string;
  option_id: string;
  voter_name?: string;
  voter_email?: string;
} 