export type SocialCategory =
  | "criticism"
  | "rude_political"
  | "personal_insult"
  | "false_or_repeated_claim"
  | "threat"
  | "private_info"
  | "spam";

export type CommentStatus = "new" | "classified" | "needs_review" | "done";

export interface TriggerSpan {
  start: number;
  end: number;
  label: string;
}

export interface Classification {
  comment_id?: string | null;
  category: SocialCategory | string;
  evidence_quote?: string | null;
  reason: string;
  confidence: string;
  suggested_action: string;
  urgent: boolean;
  needs_review: boolean;
  rule_hits: string[];
  trigger_spans: TriggerSpan[];
  allowed_actions: string[];
  model?: string | null;
}

export interface Comment {
  id: string;
  page_name: string;
  page_url: string;
  post_url: string;
  author_name?: string | null;
  text: string;
  captured_at: string;
  source: string;
  status: CommentStatus | string;
}

export interface QueueItem {
  comment: Comment;
  classification: Classification | null;
  claim_group_id?: string | null;
}

export interface ClaimGroup {
  id: string;
  title: string;
  summary?: string | null;
  first_seen?: string | null;
  last_seen?: string | null;
  count: number;
  example_comment_ids: string[];
}

export interface FactProof {
  fact_id: string;
  title: string;
  statement: string;
  source: string;
  source_url?: string | null;
  document_ref?: string | null;
  checked_by?: string | null;
}

export interface TownFact {
  id: string;
  topic?: string | null;
  title: string;
  text: string;
  numbers: string[];
  source: string;
  source_url?: string | null;
  document_ref?: string | null;
  checked_by?: string | null;
  valid_from?: string | null;
}

export interface TownPack {
  town_name: string;
  official_page_url?: string | null;
  bulletin_url?: string | null;
  budget_url?: string | null;
  contracts_portal?: string | null;
  how_to_verify: string[];
  facts: TownFact[];
}

export interface ReplyDraft {
  id: string;
  claim_group_id?: string | null;
  text: string;
  tone: string;
  facts_used: string[];
  fact_proofs?: FactProof[];
  number_check_passed: boolean;
  blocked_numbers: string[];
  status: string;
  model?: string | null;
  created_at: string;
}

export interface AppliedReply {
  comment_id: string;
  author_name?: string | null;
  text: string;
  send_status: string;
  detail?: string | null;
  graph_id?: string | null;
  live?: boolean;
}

export interface ApproveDraftResult {
  draft: ReplyDraft;
  applied_count: number;
  skipped_count: number;
  applied: AppliedReply[];
  notes: string;
  facebook_live?: boolean;
}

export interface FacebookConnectStatus {
  connected: boolean;
  send_enabled: boolean;
  live_ready: boolean;
  page_id?: string | null;
  page_name?: string | null;
  demo_post_id?: string | null;
  graph_version: string;
  app_id_configured: boolean;
  webhook_verify_configured: boolean;
  token_present: boolean;
  token_hint?: string | null;
  detail: string;
  oauth_scopes: string[];
  oauth_url?: string | null;
}

export interface SocialSummary {
  date: string;
  total_comments: number;
  by_category: Record<string, number>;
  needs_review: number;
  urgent: number;
  replies_ready: number;
  headline: string;
}

export type EarlyThreatSeverity = "watch" | "rising" | "critical";

export interface EarlyThreatSignal {
  kind: string;
  severity: EarlyThreatSeverity;
  title: string;
  detail: string;
  page_name?: string | null;
  page_url?: string | null;
  comment_ids: string[];
  evidence_quotes: string[];
  why_future_risk: string;
  recommended_action: string;
}

export interface EarlyThreatReport {
  town_name: string;
  scanned_at: string;
  pages_watched: number;
  comments_scanned: number;
  critical: number;
  rising: number;
  watch: number;
  signals: EarlyThreatSignal[];
  headline: string;
  proof_ids: string[];
}

export interface ProofFile {
  id: string;
  title: string;
  comment_ids: string[];
  bundle_hash: string;
  report_text?: string | null;
  timeline: Array<{
    comment_id: string;
    author_name?: string | null;
    text: string;
    category?: string | null;
    reason?: string | null;
  }>;
  created_at: string;
  notes: string;
}

export interface CampaignReport {
  risk: string;
  clusters: Array<{
    title: string;
    summary: string;
    count: number;
    page_count: number;
    comment_ids: string[];
    examples: string[];
    cross_page: boolean;
  }>;
  notes: string;
}

export interface ItemList<T> {
  items: T[];
  total: number;
}
