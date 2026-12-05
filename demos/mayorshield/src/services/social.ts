import api from "./client";
import type {
  ApproveDraftResult,
  CampaignReport,
  ClaimGroup,
  Classification,
  EarlyThreatReport,
  FacebookConnectStatus,
  ItemList,
  ProofFile,
  QueueItem,
  ReplyDraft,
  SocialSummary,
  TownPack,
} from "../types/social";

export async function replayFlood(file = "stonarov_comments.json", speed = 1) {
  const { data } = await api.post("/social-media/replay/start", { file, speed });
  return data as { inserted: number; duplicates: number; comment_ids: string[]; notes: string };
}

export async function getTownFacts() {
  const { data } = await api.get<TownPack>("/social-media/facts");
  return data;
}

export async function listDrafts(claimGroupId?: string) {
  const { data } = await api.get<ItemList<ReplyDraft>>("/social-media/drafts", {
    params: claimGroupId ? { claim_group_id: claimGroupId } : undefined,
  });
  return data;
}

export async function getSummary() {
  const { data } = await api.get<SocialSummary>("/social-media/summary");
  return data;
}

export async function getQueue(tab: "urgent" | "review" | "all" = "review") {
  const { data } = await api.get<ItemList<QueueItem>>("/social-media/queue", { params: { tab } });
  return data;
}

export async function classifyText(text: string) {
  const { data } = await api.post<Classification>("/social-media/classify", { text });
  return data;
}

export async function listClaims() {
  const { data } = await api.get<ItemList<ClaimGroup>>("/social-media/claims");
  return data;
}

export async function createReplyDraft(groupId: string, tone: "neutral" | "warm" | "brief" = "neutral") {
  const { data } = await api.post<ReplyDraft>(`/social-media/claims/${groupId}/reply-draft`, { tone });
  return data;
}

export async function approveAndApply(draftId: string, finalText?: string) {
  const { data } = await api.post<ApproveDraftResult>(`/social-media/drafts/${draftId}/approve-and-apply`, {
    apply_to_group: true,
    final_text: finalText ?? null,
  });
  return data;
}

export async function getHealth() {
  const { data } = await api.get("/health");
  return data as { status: string; service: string };
}

export async function getEarlyThreats(prepareProofs = false) {
  const { data } = await api.get<EarlyThreatReport>("/social-media/early-threats", {
    params: { prepare_proofs: prepareProofs },
  });
  return data;
}

export async function getCampaigns() {
  const { data } = await api.get<CampaignReport>("/social-media/campaigns");
  return data;
}

export async function createProofFile(title: string, commentIds: string[]) {
  const { data } = await api.post<ProofFile>("/social-media/proof-files", {
    title,
    comment_ids: commentIds,
  });
  return data;
}

export async function getProofFile(proofId: string) {
  const { data } = await api.get<ProofFile>(`/social-media/proof-files/${proofId}`);
  return data;
}

export async function getProofText(proofId: string) {
  const { data } = await api.get<{ proof_id: string; title: string; bundle_hash: string; text: string }>(
    `/social-media/proof-files/${proofId}/text`,
  );
  return data;
}

export async function getFacebookStatus() {
  const { data } = await api.get<FacebookConnectStatus>("/social-media/facebook/status");
  return data;
}

export async function connectFacebook(payload: {
  page_access_token?: string;
  user_access_token?: string;
  page_id?: string;
  demo_post_id?: string;
  send_enabled?: boolean;
}) {
  const { data } = await api.post<FacebookConnectStatus>("/social-media/facebook/connect", payload);
  return data;
}

export async function listFacebookPosts() {
  const { data } = await api.get<{ items: Array<{ id: string; message?: string; permalink_url?: string }>; total: number }>(
    "/social-media/facebook/posts",
  );
  return data;
}

export async function syncFacebookComments(postId?: string) {
  const { data } = await api.post<{ inserted: number; duplicates: number; comment_ids: string[] }>(
    "/social-media/facebook/sync-comments",
    null,
    { params: postId ? { post_id: postId } : undefined },
  );
  return data;
}

export async function getFacebookSendLog() {
  const { data } = await api.get<{ items: Array<Record<string, unknown>>; total: number }>(
    "/social-media/facebook/send-log",
  );
  return data;
}
