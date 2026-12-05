import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileWarning,
  Loader2,
  Play,
  RefreshCw,
  Shield,
  Sparkles,
} from "lucide-react";
import {
  approveAndApply,
  connectFacebook,
  createProofFile,
  createReplyDraft,
  getCampaigns,
  getEarlyThreats,
  getFacebookStatus,
  getHealth,
  getProofText,
  getQueue,
  getSummary,
  getTownFacts,
  listClaims,
  listDrafts,
  listFacebookPosts,
  replayFlood,
  syncFacebookComments,
} from "../services/social";
import type {
  ApproveDraftResult,
  CampaignReport,
  ClaimGroup,
  EarlyThreatReport,
  FacebookConnectStatus,
  QueueItem,
  ReplyDraft,
  SocialSummary,
  TownPack,
} from "../types/social";

type Step = 1 | 2 | 3 | 4 | 5;

const CATEGORY_LABEL: Record<string, string> = {
  criticism: "Criticism (OK)",
  rude_political: "Rude politics",
  personal_insult: "Personal insult",
  false_or_repeated_claim: "False / repeated claim",
  threat: "Threat",
  private_info: "Private / family info",
  spam: "Spam",
};

function categoryClass(category: string, urgent?: boolean) {
  if (urgent || category === "threat" || category === "private_info") {
    return "bg-red-100 text-red-800";
  }
  if (category === "false_or_repeated_claim") return "bg-amber-100 text-amber-900";
  if (category === "criticism") return "bg-slate-100 text-slate-700";
  return "bg-sky-100 text-sky-900";
}

export default function MayorSocialDemo() {
  const [step, setStep] = useState<Step>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiOk, setApiOk] = useState<boolean | null>(null);
  const [summary, setSummary] = useState<SocialSummary | null>(null);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [tab, setTab] = useState<"urgent" | "review" | "all">("review");
  const [claims, setClaims] = useState<ClaimGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<ClaimGroup | null>(null);
  const [draft, setDraft] = useState<ReplyDraft | null>(null);
  const [drafts, setDrafts] = useState<ReplyDraft[]>([]);
  const [draftText, setDraftText] = useState("");
  const [result, setResult] = useState<ApproveDraftResult | null>(null);
  const [floodNote, setFloodNote] = useState<string | null>(null);
  const [townPack, setTownPack] = useState<TownPack | null>(null);
  const [earlyThreats, setEarlyThreats] = useState<EarlyThreatReport | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignReport | null>(null);
  const [evidenceNote, setEvidenceNote] = useState<string | null>(null);
  const [fbStatus, setFbStatus] = useState<FacebookConnectStatus | null>(null);
  const [fbToken, setFbToken] = useState("");
  const [fbPageId, setFbPageId] = useState("");
  const [fbDemoPostId, setFbDemoPostId] = useState("");
  const [fbNote, setFbNote] = useState<string | null>(null);
  const [fbPosts, setFbPosts] = useState<Array<{ id: string; message?: string }>>([]);

  const refreshSummary = useCallback(async () => {
    setSummary(await getSummary());
  }, []);

  const refreshQueue = useCallback(async (nextTab = tab) => {
    const data = await getQueue(nextTab);
    setQueue(data.items);
  }, [tab]);

  const refreshClaims = useCallback(async () => {
    const data = await listClaims();
    setClaims(data.items);
    if (data.items.length && !selectedGroup) {
      setSelectedGroup(data.items[0]);
    }
    return data.items;
  }, [selectedGroup]);

  const loadLatestDraft = useCallback(async (groupId?: string) => {
    const data = await listDrafts(groupId);
    if (!groupId) {
      setDrafts(data.items);
    } else {
      setDrafts((prev) => {
        const others = prev.filter((d) => d.claim_group_id !== groupId);
        return [...others, ...data.items];
      });
    }
    const open = data.items.filter((d) => d.status === "draft" || d.status === "pending_approval");
    const latest = open[open.length - 1] || data.items[data.items.length - 1] || null;
    if (latest) {
      setDraft(latest);
      setDraftText(latest.text);
    }
    return latest;
  }, []);

  const refreshEarlyThreats = useCallback(async () => {
    const [threats, camps] = await Promise.all([getEarlyThreats(false), getCampaigns()]);
    setEarlyThreats(threats);
    setCampaigns(camps);
    return threats;
  }, []);

  const refreshFacebook = useCallback(async () => {
    const status = await getFacebookStatus();
    setFbStatus(status);
    if (status.page_id) setFbPageId(status.page_id);
    if (status.demo_post_id) setFbDemoPostId(status.demo_post_id);
    return status;
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        await getHealth();
        if (!cancelled) setApiOk(true);
      } catch {
        if (!cancelled) setApiOk(false);
      }
      try {
        const pack = await getTownFacts();
        if (!cancelled) setTownPack(pack);
      } catch {
        if (!cancelled) setTownPack(null);
      }
      try {
        const status = await getFacebookStatus();
        if (!cancelled) {
          setFbStatus(status);
          if (status.page_id) setFbPageId(status.page_id);
          if (status.demo_post_id) setFbDemoPostId(status.demo_post_id);
        }
      } catch {
        if (!cancelled) setFbStatus(null);
      }
    }
    void boot();
    const timer = window.setInterval(() => {
      getHealth()
        .then(() => {
          if (!cancelled) setApiOk(true);
        })
        .catch(() => {
          if (!cancelled) setApiOk(false);
        });
    }, 8000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  async function saveFacebookConnection() {
    setBusy(true);
    setError(null);
    setFbNote(null);
    try {
      const status = await connectFacebook({
        page_access_token: fbToken.trim() || undefined,
        page_id: fbPageId.trim() || undefined,
        demo_post_id: fbDemoPostId.trim() || undefined,
        send_enabled: true,
      });
      setFbStatus(status);
      setFbToken("");
      setFbNote(
        status.live_ready
          ? `Live Facebook send ON${status.page_name ? ` as ${status.page_name}` : ""}. Approve will post to your Page.`
          : status.detail,
      );
      if (status.live_ready) {
        try {
          const posts = await listFacebookPosts();
          setFbPosts(posts.items);
        } catch {
          setFbPosts([]);
        }
      }
    } catch (err: unknown) {
      const detail =
        typeof err === "object" && err && "response" in err
          ? (err as { response?: { data?: { detail?: string } } }).response?.data?.detail
          : null;
      setError(detail || "Could not connect Facebook. Check the Page access token.");
    } finally {
      setBusy(false);
    }
  }

  async function pullLiveComments() {
    setBusy(true);
    setError(null);
    try {
      const synced = await syncFacebookComments(fbDemoPostId.trim() || undefined);
      setFbNote(`Synced ${synced.inserted} live comments from your Page (duplicates: ${synced.duplicates}).`);
      await Promise.all([refreshSummary(), refreshQueue("all"), refreshClaims(), refreshEarlyThreats()]);
    } catch (err: unknown) {
      const detail =
        typeof err === "object" && err && "response" in err
          ? (err as { response?: { data?: { detail?: string } } }).response?.data?.detail
          : null;
      setError(detail || "Could not sync comments from Facebook.");
    } finally {
      setBusy(false);
    }
  }

  async function runFlood() {
    setBusy(true);
    setError(null);
    setResult(null);
    setDraft(null);
    setEvidenceNote(null);
    try {
      const flood = await replayFlood();
      setFloodNote(
        `Loaded ${flood.inserted} comments (duplicates skipped: ${flood.duplicates}). ${flood.notes || ""}`,
      );
      const groups = await refreshClaims();
      await Promise.all([refreshSummary(), refreshQueue("all"), refreshEarlyThreats()]);
      const allDrafts = await listDrafts();
      setDrafts(allDrafts.items);
      const groupId = groups[0]?.id;
      if (groupId) {
        setSelectedGroup(groups[0]);
        const forGroup = allDrafts.items.filter((d) => d.claim_group_id === groupId);
        const ready = forGroup[forGroup.length - 1] || allDrafts.items[0] || null;
        if (ready) {
          setDraft(ready);
          setDraftText(ready.text);
          setStep(4);
        } else setStep(2);
      } else {
        setStep(2);
      }
      setTab("all");
    } catch {
      setError("Backend not reachable. Start municipal-backend on :8000 first.");
      setApiOk(false);
    } finally {
      setBusy(false);
    }
  }

  async function buildEvidence(commentIds: string[], title: string) {
    if (!commentIds.length) return;
    setBusy(true);
    setError(null);
    try {
      const proof = await createProofFile(title, commentIds.slice(0, 40));
      const pack = await getProofText(proof.id);
      setEvidenceNote(
        `Evidence pack ready · ${pack.title} · bundle ${pack.bundle_hash.slice(0, 12)}… (${commentIds.length} items)`,
      );
      // Offer download of the plain-text police/lawyer report.
      const blob = new Blob([pack.text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `stonarov-evidence-${proof.id.slice(0, 8)}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      await refreshEarlyThreats();
    } catch {
      setError("Could not build evidence pack.");
    } finally {
      setBusy(false);
    }
  }

  async function loadTab(next: "urgent" | "review" | "all") {
    setTab(next);
    setBusy(true);
    setError(null);
    try {
      await refreshQueue(next);
      setStep(2);
    } catch {
      setError("Could not load the queue.");
    } finally {
      setBusy(false);
    }
  }

  async function openClaims() {
    setBusy(true);
    setError(null);
    try {
      const groups = await refreshClaims();
      if (groups[0]) {
        await loadLatestDraft(groups[0].id);
      }
      setStep(3);
    } catch {
      setError("Could not load claim groups.");
    } finally {
      setBusy(false);
    }
  }

  async function makeDraft() {
    if (!selectedGroup) return;
    setBusy(true);
    setError(null);
    try {
      const created = await createReplyDraft(selectedGroup.id, "neutral");
      setDraft(created);
      setDraftText(created.text);
      await refreshSummary();
      setStep(4);
    } catch {
      setError("Could not create a reply draft.");
    } finally {
      setBusy(false);
    }
  }

  async function approveGroupReply() {
    if (!draft) return;
    setBusy(true);
    setError(null);
    try {
      const applied = await approveAndApply(draft.id, draftText);
      setResult(applied);
      setDraft(applied.draft);
      const refreshed = await listDrafts();
      setDrafts(refreshed.items);
      await Promise.all([refreshSummary(), refreshQueue("all"), refreshClaims()]);
      setStep(5);
    } catch (err: unknown) {
      const detail =
        typeof err === "object" && err && "response" in err
          ? (err as { response?: { data?: { detail?: string } } }).response?.data?.detail
          : null;
      setError(detail || "Approve failed. Is the draft blocked by the number check?");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-lake">
          CivicShield · Městys Stonařov · 1 085 residents
        </p>
        <h1 className="font-display text-3xl text-ink">Answer once, reuse everywhere</h1>
        <p className="max-w-2xl text-ink/70">
          Real product demo for{" "}
          <span className="font-medium text-ink">{townPack?.town_name || "Městys Stonařov"}</span>.
          Comments are invented; facts and links are from{" "}
          <a className="text-lake underline" href="/sample-records.html" target="_blank" rel="noreferrer">
            stonarov.cz
          </a>
          . Replies use only verified Stonařov facts from the main + extra packs (always with a
          source link). Early-threat watch flags pages that may become dangerous to the mayor.
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
              apiOk === true
                ? "bg-emerald-100 text-emerald-800"
                : apiOk === false
                  ? "bg-red-100 text-red-800"
                  : "bg-slate-100 text-slate-600"
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            API {apiOk === true ? "connected" : apiOk === false ? "offline" : "checking…"}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
              fbStatus?.live_ready
                ? "bg-sky-100 text-sky-900"
                : fbStatus?.connected
                  ? "bg-amber-100 text-amber-900"
                  : "bg-slate-100 text-slate-600"
            }`}
          >
            Facebook{" "}
            {fbStatus?.live_ready
              ? `live${fbStatus.page_name ? ` · ${fbStatus.page_name}` : ""}`
              : fbStatus?.connected
                ? "token saved (send off)"
                : "not connected"}
          </span>
          {summary ? (
            <span className="text-ink/60">{summary.headline}</span>
          ) : (
            <span className="text-ink/40">No comments loaded yet</span>
          )}
        </div>
      </header>

      <section className="rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 to-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">Connect Facebook (your account)</h2>
            <p className="mt-1 max-w-2xl text-sm text-ink/65">
              Paste a <span className="font-medium text-ink">Page access token</span> from Meta Graph
              API Explorer and a Demo Post ID from your Page. After Approve, the official reply is
              posted live as that Page (Stonařov invent-comments share one demo post).
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void refreshFacebook().catch(() => setError("Could not refresh Facebook status."))}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm text-sky-900 hover:bg-sky-50 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <label className="block text-sm md:col-span-3">
            <span className="text-ink/60">Page access token</span>
            <input
              type="password"
              value={fbToken}
              onChange={(e) => setFbToken(e.target.value)}
              placeholder={fbStatus?.token_hint ? `Saved ${fbStatus.token_hint}` : "EAAB…"}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 font-mono text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="text-ink/60">Page ID (optional)</span>
            <input
              value={fbPageId}
              onChange={(e) => setFbPageId(e.target.value)}
              placeholder="1234567890"
              className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 font-mono text-sm"
            />
          </label>
          <label className="block text-sm md:col-span-2">
            <span className="text-ink/60">Demo Post ID (required for invent Stonařov flood)</span>
            <input
              value={fbDemoPostId}
              onChange={(e) => setFbDemoPostId(e.target.value)}
              placeholder="PagePost id from /{page-id}/posts"
              className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 font-mono text-sm"
            />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy || (!fbToken.trim() && !fbStatus?.token_present)}
            onClick={() => void saveFacebookConnection()}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 disabled:opacity-50"
          >
            Enable live send
          </button>
          <button
            type="button"
            disabled={busy || !fbStatus?.live_ready}
            onClick={() => void pullLiveComments()}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-white px-4 py-2 text-sm text-sky-900 hover:bg-sky-50 disabled:opacity-50"
          >
            Sync comments from demo post
          </button>
          {fbStatus?.oauth_url ? (
            <a
              href={fbStatus.oauth_url}
              className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-4 py-2 text-sm text-ink hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4" />
              OAuth login
            </a>
          ) : null}
        </div>
        {fbNote ? <p className="mt-3 text-sm text-moss">{fbNote}</p> : null}
        {fbStatus ? <p className="mt-2 text-xs text-ink/50">{fbStatus.detail}</p> : null}
        {fbPosts.length > 0 ? (
          <ul className="mt-3 max-h-32 space-y-1 overflow-y-auto text-xs text-ink/70">
            {fbPosts.map((post) => (
              <li key={post.id}>
                <button
                  type="button"
                  className="text-left text-sky-800 underline"
                  onClick={() => setFbDemoPostId(post.id)}
                >
                  {post.id}
                </button>
                {post.message ? ` — ${post.message.slice(0, 80)}` : ""}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <ol className="grid gap-2 sm:grid-cols-5">
        {[
          "1. Flood",
          "2. Review",
          "3. Claims",
          "4. Draft",
          "5. Approve",
        ].map((label, index) => {
          const n = (index + 1) as Step;
          return (
            <li
              key={label}
              className={`rounded-lg border px-3 py-2 text-sm ${
                step === n
                  ? "border-lake bg-lake/10 font-medium text-lake"
                  : step > n
                    ? "border-moss/30 bg-moss/5 text-moss"
                    : "border-ink/10 text-ink/50"
              }`}
            >
              {label}
            </li>
          );
        })}
      </ol>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      ) : null}

      {/* Early threats on mayor */}
      <section className="rounded-xl border border-red-200/70 bg-gradient-to-br from-red-50/80 to-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">Early threats on the mayor</h2>
            <p className="mt-1 max-w-2xl text-sm text-ink/65">
              Scans Stonařov pages and comments for unofficial lookalikes, personal targeting,
              escalating tone, and cross-page false agendas — mark them as future risk before they
              become a crisis.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void refreshEarlyThreats().catch(() => setError("Could not scan early threats."))}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm text-red-900 hover:bg-red-50 disabled:opacity-50"
          >
            <Eye className="h-4 w-4" />
            Rescan
          </button>
        </div>

        {earlyThreats ? (
          <>
            <p className="mt-3 text-sm font-medium text-ink">{earlyThreats.headline}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              <Stat label="Pages watched" value={earlyThreats.pages_watched} />
              <Stat label="Critical" value={earlyThreats.critical} hot />
              <Stat label="Rising" value={earlyThreats.rising} />
              <Stat label="Watch" value={earlyThreats.watch} />
            </div>
            {evidenceNote ? <p className="mt-3 text-sm text-moss">{evidenceNote}</p> : null}
            <div className="mt-4 max-h-96 space-y-3 overflow-y-auto">
              {earlyThreats.signals.length === 0 ? (
                <p className="text-sm text-ink/50">No signals yet — run the Facebook flood first.</p>
              ) : (
                earlyThreats.signals.map((signal) => (
                  <article
                    key={`${signal.kind}-${signal.title}-${signal.page_url || ""}`}
                    className={`rounded-lg border px-3 py-3 ${
                      signal.severity === "critical"
                        ? "border-red-300 bg-red-50/80"
                        : signal.severity === "rising"
                          ? "border-amber-200 bg-amber-50/70"
                          : "border-ink/10 bg-white/80"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`rounded-full px-2 py-0.5 font-medium uppercase ${
                          signal.severity === "critical"
                            ? "bg-red-200 text-red-900"
                            : signal.severity === "rising"
                              ? "bg-amber-200 text-amber-900"
                              : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {signal.severity}
                      </span>
                      <span className="rounded-full bg-ink/5 px-2 py-0.5 text-ink/60">{signal.kind}</span>
                      <span className="rounded-full bg-ink/5 px-2 py-0.5 text-ink/60">
                        {signal.recommended_action}
                      </span>
                    </div>
                    <p className="mt-2 font-medium text-ink">{signal.title}</p>
                    <p className="mt-1 text-sm text-ink/70">{signal.detail}</p>
                    {signal.page_name ? (
                      <p className="mt-1 text-xs text-ink/50">
                        Page: {signal.page_name}
                        {signal.page_url ? ` · ${signal.page_url}` : ""}
                      </p>
                    ) : null}
                    <p className="mt-2 text-xs text-ink/55">
                      <span className="font-medium">Why future risk:</span> {signal.why_future_risk}
                    </p>
                    {signal.evidence_quotes.length ? (
                      <ul className="mt-2 space-y-1 text-xs text-ink/60">
                        {signal.evidence_quotes.slice(0, 3).map((q) => (
                          <li key={q}>“{q}”</li>
                        ))}
                      </ul>
                    ) : null}
                    <button
                      type="button"
                      disabled={busy || signal.comment_ids.length === 0}
                      onClick={() =>
                        void buildEvidence(signal.comment_ids, `Early threat — ${signal.title}`)
                      }
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
                    >
                      <FileWarning className="h-3.5 w-3.5" />
                      Build evidence pack
                    </button>
                  </article>
                ))
              )}
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-ink/50">Run the flood to scan for early mayor threats.</p>
        )}

        {campaigns && campaigns.clusters.length > 0 ? (
          <div className="mt-5 border-t border-ink/10 pt-4">
            <h3 className="text-sm font-medium text-ink">Campaign / repeated-agenda clusters</h3>
            <p className="mt-1 text-xs text-ink/55">
              Risk: {campaigns.risk}. Near-duplicate hostile or false claims across pages.
            </p>
            <ul className="mt-2 space-y-2">
              {campaigns.clusters.map((cluster) => (
                <li key={cluster.title} className="rounded-lg border border-ink/10 bg-white/70 px-3 py-2 text-sm">
                  <p className="font-medium text-ink">{cluster.title}</p>
                  <p className="text-xs text-ink/60">{cluster.summary}</p>
                  <p className="mt-1 text-xs text-ink/45">
                    {cluster.count} comments · {cluster.page_count} page(s)
                    {cluster.cross_page ? " · cross-page" : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {townPack ? (
        <section className="rounded-xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl text-ink">
            {townPack.town_name} — {townPack.facts.length} verified facts
          </h2>
          <p className="mt-1 text-sm text-ink/65">
            Ukázková data – skutečná fakta z webu městyse, vymyšlené komentáře. Every reply must cite
            source_page; PDF is secondary.
          </p>
          <ul className="mt-3 space-y-1 text-sm text-ink/75">
            {townPack.how_to_verify.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            {townPack.contracts_portal ? (
              <a className="inline-flex items-center gap-1 text-lake underline" href={townPack.contracts_portal} target="_blank" rel="noreferrer">
                Registr smluv <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {townPack.bulletin_url ? (
              <a className="inline-flex items-center gap-1 text-lake underline" href={townPack.bulletin_url} target="_blank" rel="noreferrer">
                Úřední deska <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {townPack.budget_url ? (
              <a className="inline-flex items-center gap-1 text-lake underline" href={townPack.budget_url} target="_blank" rel="noreferrer">
                Rozpočet <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
          <div className="mt-4 grid max-h-80 gap-3 overflow-y-auto md:grid-cols-3">
            {townPack.facts.map((fact) => (
              <article key={fact.id} className="rounded-lg border border-ink/10 bg-sand/40 px-3 py-3 text-sm">
                <p className="text-[10px] uppercase tracking-wide text-ink/40">{fact.document_ref || fact.topic}</p>
                <p className="font-medium text-ink">{fact.title}</p>
                <p className="mt-1 line-clamp-4 text-ink/70">{fact.text}</p>
                <p className="mt-2 text-xs text-ink/55">{fact.source}</p>
                {fact.source_url ? (
                  <a
                    className="mt-1 inline-flex items-center gap-1 text-xs text-lake underline"
                    href={fact.source_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open source page <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* Step 1 */}
      <section className="rounded-xl border border-ink/10 bg-white/70 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl text-ink">1. Morning: the flood arrives</h2>
            <p className="mt-1 text-sm text-ink/65">
              Simulate comments landing from Facebook (invented demo data only — no real names). After
              the flood, an AI draft is prepared from town facts with proof links.
            </p>
            {floodNote ? <p className="mt-2 text-sm text-moss">{floodNote}</p> : null}
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void runFlood()}
            className="inline-flex items-center gap-2 rounded-lg bg-lake px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            Simulate Facebook flood
          </button>
        </div>
      </section>

      {/* Step 2 */}
      <section className="rounded-xl border border-ink/10 bg-white/70 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">2. Review queue</h2>
            <p className="mt-1 text-sm text-ink/65">
              Criticism stays neutral. Threats and private info are urgent. False claims wait for a
              calm reply.
            </p>
          </div>
          <div className="flex gap-2">
            {(["urgent", "review", "all"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => void loadTab(t)}
                className={`rounded-lg px-3 py-1.5 text-sm capitalize ${
                  tab === t ? "bg-ink text-white" : "bg-ink/5 text-ink/70"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {summary ? (
          <div className="mb-4 grid gap-3 sm:grid-cols-4">
            <Stat label="Comments" value={summary.total_comments} />
            <Stat label="Urgent" value={summary.urgent} hot />
            <Stat label="Needs review" value={summary.needs_review} />
            <Stat label="Drafts ready" value={summary.replies_ready} />
          </div>
        ) : null}

        <div className="max-h-80 space-y-2 overflow-y-auto">
          {queue.length === 0 ? (
            <p className="text-sm text-ink/50">Queue empty — run the flood first.</p>
          ) : (
            queue.slice(0, 40).map((item) => {
              const c = item.classification;
              return (
                <article
                  key={item.comment.id}
                  className="rounded-lg border border-ink/10 bg-sand/40 px-3 py-2"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-ink/70">
                      {item.comment.author_name || "Account"}
                    </span>
                    {c ? (
                      <span className={`rounded-full px-2 py-0.5 ${categoryClass(c.category, c.urgent)}`}>
                        {c.urgent ? <AlertTriangle className="mr-1 inline h-3 w-3" /> : null}
                        {CATEGORY_LABEL[c.category] || c.category}
                      </span>
                    ) : (
                      <span className="text-ink/40">unclassified</span>
                    )}
                    <span className="text-ink/40">{item.comment.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink">{item.comment.text}</p>
                  {c?.reason ? <p className="mt-1 text-xs text-ink/55">{c.reason}</p> : null}
                </article>
              );
            })
          )}
        </div>

        <button
          type="button"
          disabled={busy || queue.length === 0}
          onClick={() => void openClaims()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5 disabled:opacity-50"
        >
          <RefreshCw className="h-4 w-4" />
          Continue to repeated claims
        </button>
      </section>

      {/* Step 3–5 — master/detail inbox (one list, one editor) */}
      <section className="rounded-xl border border-ink/10 bg-white/70 p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">3–5. Reply inbox</h2>
            <p className="mt-1 text-sm text-ink/65">
              Pick a situation, review the fact reply, approve once for that group only.
            </p>
          </div>
          <p className="text-sm text-ink/50">
            {drafts.filter((d) => d.status === "draft" || d.status === "pending_approval").length} waiting ·{" "}
            {drafts.filter((d) => d.status === "approved").length} sent
          </p>
        </div>

        <div className="mt-4 grid gap-0 overflow-hidden rounded-xl border border-ink/10 lg:grid-cols-[minmax(240px,320px)_1fr]">
          <aside className="max-h-[32rem] overflow-y-auto border-b border-ink/10 bg-sand/30 lg:border-b-0 lg:border-r">
            {claims.length === 0 ? (
              <p className="p-4 text-sm text-ink/50">Run the flood to fill the inbox.</p>
            ) : (
              <ul className="divide-y divide-ink/10">
                {claims.map((group) => {
                  const item =
                    drafts.find(
                      (d) =>
                        d.claim_group_id === group.id &&
                        (d.status === "draft" || d.status === "pending_approval"),
                    ) ||
                    drafts.find((d) => d.claim_group_id === group.id);
                  const active = selectedGroup?.id === group.id;
                  const shortTitle = group.title.replace(/\s*\(Městys Stonařov\)\s*$/i, "");
                  return (
                    <li key={group.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGroup(group);
                          setResult(null);
                          if (item) {
                            setDraft(item);
                            setDraftText(item.text);
                            setStep(4);
                          } else {
                            void loadLatestDraft(group.id);
                            setStep(3);
                          }
                        }}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                          active ? "bg-white" : "hover:bg-white/70"
                        }`}
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            item?.status === "approved"
                              ? "bg-moss"
                              : item?.status === "blocked"
                                ? "bg-red-500"
                                : item
                                  ? "bg-amber-400"
                                  : "bg-ink/20"
                          }`}
                          aria-hidden
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-ink">{shortTitle}</span>
                          <span className="mt-0.5 block text-xs text-ink/50">
                            {group.count} comments
                            {item ? ` · ${item.status}` : " · no draft"}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>

          <div className="flex min-h-[28rem] flex-col bg-white p-4 sm:p-5">
            {!selectedGroup && !draft ? (
              <div className="flex flex-1 items-center justify-center text-sm text-ink/45">
                Select a situation from the list.
              </div>
            ) : (
              <>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-ink">
                      {(selectedGroup?.title || "Reply").replace(/\s*\(Městys Stonařov\)\s*$/i, "")}
                    </h3>
                    {selectedGroup?.summary ? (
                      <p className="mt-1 line-clamp-2 text-xs text-ink/50">{selectedGroup.summary}</p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!selectedGroup || busy}
                      onClick={() => void makeDraft()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 px-3 py-1.5 text-xs font-medium hover:bg-ink/5 disabled:opacity-50"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Regenerate
                    </button>
                    <button
                      type="button"
                      disabled={busy || !draft?.number_check_passed || draft?.status === "approved"}
                      onClick={() => void approveGroupReply()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve → {selectedGroup?.count ?? "…"} comments
                    </button>
                  </div>
                </div>

                {!draft ? (
                  <p className="text-sm text-ink/50">No draft for this situation yet.</p>
                ) : (
                  <div className="flex flex-1 flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink/55">
                      <span
                        className={
                          draft.number_check_passed ? "text-emerald-700" : "font-medium text-red-700"
                        }
                      >
                        Numbers {draft.number_check_passed ? "OK" : "blocked"}
                      </span>
                      <span>·</span>
                      <span>{draft.model || "rules"}</span>
                      <span>·</span>
                      <span>{draft.status}</span>
                    </div>

                    <label className="block flex-1">
                      <span className="sr-only">Reply text</span>
                      <textarea
                        className="min-h-44 w-full flex-1 resize-y rounded-lg border border-ink/15 bg-sand/40 px-3 py-3 text-sm leading-relaxed text-ink focus:border-lake focus:outline-none focus:ring-1 focus:ring-lake"
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                      />
                    </label>

                    {draft.fact_proofs && draft.fact_proofs.length > 0 ? (
                      <details className="rounded-lg border border-ink/10 bg-sand/20 open:bg-sand/30">
                        <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-ink">
                          Sources ({draft.fact_proofs.length})
                        </summary>
                        <ul className="space-y-3 border-t border-ink/10 px-3 py-3">
                          {draft.fact_proofs.map((proof) => (
                            <li key={proof.fact_id} className="text-sm">
                              <p className="font-medium text-ink">
                                {proof.document_ref ? `${proof.document_ref} · ` : ""}
                                {proof.title}
                              </p>
                              <p className="mt-1 text-ink/65">{proof.statement}</p>
                              {proof.source_url ? (
                                <a
                                  className="mt-1 inline-flex items-center gap-1 text-xs text-lake underline"
                                  href={proof.source_url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Open on stonarov.cz <ExternalLink className="h-3 w-3" />
                                </a>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : null}

                    {result ? (
                      <div
                        className={`rounded-lg border px-3 py-3 text-sm ${
                          result.facebook_live
                            ? "border-sky-300 bg-sky-50"
                            : "border-moss/25 bg-moss/5"
                        }`}
                      >
                        <p className={`font-medium ${result.facebook_live ? "text-sky-900" : "text-moss"}`}>
                          {result.facebook_live
                            ? `Posted LIVE to Facebook · applied to ${result.applied_count} comments`
                            : `Applied to ${result.applied_count} comments (simulated)`}
                        </p>
                        <p className="mt-1 text-xs text-ink/60">{result.notes}</p>
                        <ul className="mt-2 max-h-28 space-y-1 overflow-y-auto text-xs text-ink/60">
                          {result.applied.map((item) => (
                            <li key={item.comment_id}>
                              <span className="font-medium">{item.author_name || "Account"}</span>
                              {" · "}
                              <code>{item.send_status}</code>
                              {item.graph_id ? ` · ${item.graph_id}` : ""}
                              {item.detail ? ` — ${item.detail}` : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <p className="text-xs text-ink/45">
        Facts: <code>stonarov-facts.json</code> + <code>stonarov-facts-extra.json</code> (X01–X20).
        Comments invented unless synced from your Page. Without a connected Page token, Approve stays{" "}
        <code>sent_demo</code>; with live send + Demo Post ID it posts as your Page.
      </p>
    </div>
  );
}

function Stat({ label, value, hot }: { label: string; value: number; hot?: boolean }) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${hot ? "border-red-200 bg-red-50" : "border-ink/10"}`}>
      <p className="text-xs text-ink/50">{label}</p>
      <p className="font-display text-2xl text-ink">{value}</p>
    </div>
  );
}
