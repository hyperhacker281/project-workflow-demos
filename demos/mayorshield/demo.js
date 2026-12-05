(() => {
  const town = {id: 1, name: "Sluneční Lhota"};
  const user = {id: 1, full_name: "Ukázková starostka", role: "mayor", municipality: town};
  const source = {id: 1, name: "Sluneční Lhota · ukázková stránka obce", is_official: true};
  const day = offset => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
  const moment = offset => new Date(Date.now() - offset * 60000).toISOString();
  const fact = "Hřiště v Severním parku se po drobné opravě otevře v pondělí.";
  const factTitle = "Ukázkový harmonogram oprav";
  const requestEmail = "resident@example.invalid";
  const content = [
    {id: 11, kind: "post", text: "Oprava hřiště v Severním parku je naplánována na tento víkend.", is_new: true, posted_at: moment(85), author: {label: "Ukázkový obecní úřad", is_official: true}},
    {id: 12, kind: "comment", parent_id: 11, text: "Hřiště se už nikdy neotevře. Obec ho ruší.", is_new: true, posted_at: moment(56), author: {label: "Ukázkový obyvatel A"}},
    {id: 13, kind: "comment", parent_id: 11, text: "Slyšel jsem, že se hřiště ruší natrvalo. Je to pravda?", is_new: true, posted_at: moment(40), author: {label: "Ukázkový obyvatel B"}},
    {id: 14, kind: "comment", parent_id: 11, text: "Nesouhlasím s načasováním opravy. Obec měla termín oznámit dříve.", is_new: true, posted_at: moment(33), author: {label: "Ukázkový obyvatel C"}},
    {id: 15, kind: "comment", parent_id: 11, text: "Přestaňte rozhodovat o hřišti, jste neschopní.", is_new: true, posted_at: moment(19), author: {label: "Ukázkový obyvatel D"}}
  ].map(item => ({...item, source, flags: [], claims: [], media: [], reactions_count: 0, analysis_status: "done"}));
  const claim = {
    verdict: "contradicted", claim_text: "The playground is closing permanently.",
    evidence: [{quote: fact, document_title: factTitle, document_visibility: "public"}],
    explanation: "The sample maintenance schedule gives a reopening date."
  };
  const flags = [
    {id: 31, category: "false_or_repeated_claim", flag_type: "contradicts_official_data", reason: "The sample maintenance schedule gives a reopening date.", triggers: ["už nikdy neotevře"], content_id: 12, claim},
    {id: 32, category: "false_or_repeated_claim", flag_type: "contradicts_official_data", reason: "This repeats the same claim about a permanent closure.", triggers: ["ruší natrvalo"], content_id: 13, claim},
    {id: 33, category: "personal_insult", flag_type: "offensive", reason: "The highlighted wording directs a personal insult at the decision-makers.", triggers: ["neschopní"], content_id: 15}
  ].map(flag => ({...flag, status: "open", urgent: false, tier: "blue", severity: 2, on_connected_page: false, created_at: moment(1)}));
  const group = {
    id: 21, title: "Hřiště se ruší natrvalo", members: 2, accounts: 2, status: "open", verdict: "contradicted",
    first_at: moment(56), last_at: moment(40), tone: "neutral", answer: "",
    sources: [{quote: fact, title: factTitle}],
    drafts: {neutral: fact, warm: "Děkujeme za dotaz. " + fact, brief: "Hřiště se znovu otevře v pondělí."}
  };
  const alert = {id: 41, alert_type: "identical_text", status: "open", explanation: "Two sample accounts repeated the same claim about the playground.", metrics: {accounts: 2, items: 2}, content_ids: [12, 13]};
  const settings = {auto_send: false, auto_send_min_confidence: 0.95};
  const mail = {id: 61, request_id: 71, from_name: "Ukázkový žadatel", from_email: requestEmail, subject: "Rozpočet opravy hřiště", received_at: moment(35), category: "info_request", markers: [], pile: "today", summary: "Žádost o rozpočet opravy hřiště v Severním parku.", body: "Dobrý den, prosím o informaci, kolik stojí oprava hřiště.", reason: "The sample email asks for a budget figure.", marker_spans: []};
  const question = {id: 81, number: 1, text: "Kolik stojí oprava hřiště v Severním parku?", finding: "sourced", confidence: 0.98, answer: "Rozpočet opravy je 48 000 Kč.", answer_status: "draft", sources: [{title: factTitle}], matches: []};
  const draft = {id: 91, request_id: 71, kind: "reply", status: "draft", confidence: 0.98, to_email: requestEmail, subject: "Odpověď: rozpočet opravy hřiště", body: "Dobrý den,\nrozpočet opravy je 48 000 Kč podle ukázkového harmonogramu oprav.\n\nS pozdravem\nUkázkový obecní úřad", blockers: []};
  const request = {id: 71, reference: "DEMO-106/01", subject: mail.subject, requester_name: mail.from_name, requester_email: requestEmail, received_on: day(0), answer_deadline: day(3), misuse_window_ends: day(7), days_left: 3, status: "in_progress", confidence: 0.98, questions: 1, answered: 0, question_list: [question], drafts: [draft], settings, email: mail, worklog: []};
  const evidence = [];
  const views = new Set(["overview", "review", "rumours", "alerts", "feed", "content", "evidence", "flags", "a106", "a106mail", "a106req", "a106new", "a106drafts"]);
  const verdicts = {confirm: "confirmed", dismiss: "dismissed", escalate: "escalated", reopen: "open"};
  const itemById = id => content.find(item => item.id === Number(id));
  const stateOf = item => ({...item, flags: flags.filter(flag => flag.content_id === item.id), claims: flags.filter(flag => flag.content_id === item.id && flag.claim).map(flag => flag.claim)});
  const completeFlag = flag => ({...flag, content: itemById(flag.content_id)});
  const copy = value => structuredClone(value);

  function overview() {
    const open = flags.filter(flag => flag.status === "open");
    const count = (rows, key) => rows.reduce((totals, flag) => ({...totals, [flag[key]]: (totals[flag[key]] || 0) + 1}), {});
    return {
      municipality: town,
      flags: {open: open.length, open_by_type: count(open, "flag_type"), open_by_tier: {blue: open.length}},
      categories: {open: count(open, "category"), all: {...count(flags, "category"), criticism: 1}, urgent_open: 0},
      items: {last_24h: content.length, pending_analysis: 0, total: content.length},
      alerts_open: Number(alert.status === "open"), account_reviews_open: 0,
      claim_groups_open: Number(group.status === "open"), last_run: {finished_at: moment(10), items_scanned: content.length, items_flagged: flags.length}
    };
  }
  function informationQueue() {
    return {settings, piles: {today: Number(mail.pile === "today"), this_week: Number(mail.pile === "this_week"), can_wait: Number(mail.pile === "can_wait"), done: Number(mail.pile === "done")}, open_requests: Number(request.status === "in_progress"), new_questions: 0, drafts_waiting: Number(draft.status === "draft"), batches_open: 0, overdue: 0, due_in_3_days: Number(request.status === "in_progress"), mailboxes: 1, auto_sent: 0};
  }
  async function prepareProof(body) {
    const items = (body.content_ids || [flags[0].content_id]).map(itemById).filter(Boolean);
    const text = items.map(i => i.text).join("\n");
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
    const sha256 = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
    const record = {id: Date.now(), title: body.title || "Ukázkový důkazní soubor", items: items.length, pdf: true, sha256, created_at: moment(0), text};
    evidence.unshift(record);
    return copy(record);
  }
  function proof(id) {
    const record = evidence.find(item => item.id === Number(id));
    if (!record) throw new Error("Sample proof file unavailable.");
    const dialog = document.getElementById("sample-proof");
    dialog.querySelector("h2").textContent = record.title;
    dialog.querySelector("blockquote").textContent = record.text;
    dialog.querySelector("code").textContent = record.sha256;
    dialog.showModal();
  }
  async function api(method, raw, body = {}) {
    const url = new URL(raw, location.origin);
    if (url.origin !== location.origin) throw new Error("The demo uses fictional records only.");
    const path = url.pathname;
    const q = key => url.searchParams.get(key);
    if (path === "/api/demo") return {enabled: false};
    if (path === "/api/health") return {ok: true};
    if (path === "/api/overview") return overview();
    if (path === "/api/flags" && method === "GET") {
      const rows = flags.filter(f => (!q("status") || q("status") === f.status) && (!q("category") || q("category") === f.category)
        && (!q("tier") || q("tier") === f.tier) && (!q("urgent") || f.urgent));
      return {items: rows.map(completeFlag), total: rows.length};
    }
    let match = path.match(/^\/api\/flags\/(\d+)\/(confirm|dismiss|escalate|reopen|category)$/);
    if (match) {
      const f = flags.find(flag => flag.id === Number(match[1]));
      if (match[2] === "category") {
        f.category = body.category;
        if (["criticism", "rude_political"].includes(f.category)) f.status = "dismissed";
      } else f.status = verdicts[match[2]];
      return completeFlag(f);
    }
    if (path === "/api/claim-groups") return {items: !q("status") || group.status === q("status") ? [copy(group)] : [], send_enabled: false};
    if (path === "/api/claim-groups/21" && method === "PATCH") { group.status = body.status; return copy(group); }
    if (path === "/api/claim-groups/21/approve") { Object.assign(group, {answer: body.text, tone: body.tone, status: "answered"}); return {posted: 0, not_posted: 0}; }
    if (path === "/api/claim-groups/21/redraft") { group.answer = ""; return copy(group); }
    if (path === "/api/claim-groups/21") return {...copy(group), comments: content.slice(1, 3).map(i => ({content_id: i.id, quote: i.text, posted_at: i.posted_at, source: source.name}))};
    if (path === "/api/alerts") return !q("status") || q("status") === alert.status ? [copy(alert)] : [];
    if (path === "/api/alerts/41/acknowledge") { alert.status = "acknowledged"; return copy(alert); }
    if (path === "/api/alerts/41/dismiss") { alert.status = "dismissed"; return copy(alert); }
    if (path === "/api/content") return {items: content.filter(i => !q("q") || i.text.toLowerCase().includes(q("q").toLowerCase())).map(stateOf), total: content.length};
    match = path.match(/^\/api\/content\/(\d+)(\/actions)?$/);
    if (match) {
      if (match[2]) return {group_id: [12, 13].includes(Number(match[1])) ? group.id : null, actions: [], connected: false, send_enabled: false};
      const found = itemById(match[1]);
      return {...stateOf(found), thread: content.map(stateOf)};
    }
    if (path === "/api/sources") return [source];
    if (path === "/api/data-range") return {earliest: day(0), latest: day(0)};
    if (path === "/api/mirror") {
      const comments = content.slice(1).map(stateOf).filter(i => !q("flagged") || i.flags.some(flag => flag.status === "open"));
      return {groups: [{source, posts_total: 1, posts: [{...stateOf(content[0]), comments}]}], totals: {posts: 1, comments: comments.length, new_comments: comments.length, flagged: flags.length}};
    }
    if (path === "/api/evidence" && method === "GET") return copy(evidence);
    if (path === "/api/evidence/pack" || /^\/api\/flags\/\d+\/evidence$/.test(path)) return prepareProof(body);
    match = path.match(/^\/api\/evidence\/(\d+)$/);
    if (match && method === "DELETE") {
      const i = evidence.findIndex(item => item.id === Number(match[1]));
      if (i !== -1) evidence.splice(i, 1);
      return {ok: true};
    }
    if (path === "/api/act106/overview") return informationQueue();
    if (path === "/api/act106/emails" && method === "GET") return !q("pile") || mail.pile === q("pile") ? [copy(mail)] : [];
    if (path === "/api/act106/emails/61" && method === "PATCH") { Object.assign(mail, body); return copy(mail); }
    if (path === "/api/act106/emails/61") return copy(mail);
    if (path === "/api/act106/requests") return !q("status") || q("status") === request.status || (q("status") === "open" && request.status === "in_progress") ? [copy(request)] : [];
    if (path === "/api/act106/requests/71" && method === "PATCH") { Object.assign(request, body); return copy(request); }
    if (path === "/api/act106/requests/71") return copy(request);
    if (/^\/api\/act106\/requests\/71\/(analyse|split|draft|clarify)$/.test(path)) return copy(request);
    if (path === "/api/act106/requests/71/misuse") return {notice: "Fictional request. No indicators recorded.", can_refuse: false, indicators: [], alternatives: [], law: []};
    if (path === "/api/act106/requests/71/worklog") { request.worklog.push({...body, created_at: moment(0)}); return copy(request); }
    if (path === "/api/act106/drafts") return !q("status") || draft.status === q("status") ? [copy(draft)] : [];
    if (path === "/api/act106/questions/81") {
      Object.assign(question, {...body, answer_status: body.answer ? "approved" : question.answer_status});
      request.answered = Number(question.answer_status === "approved");
      return copy(question);
    }
    if (path === "/api/act106/questions/81/publish") return {ok: true};
    if (path === "/api/act106/drafts/91" && method === "PATCH") { Object.assign(draft, body); return copy(draft); }
    if (path === "/api/act106/drafts/91/send") {
      Object.assign(draft, {status: "sent", sent_at: moment(0)});
      request.status = "answered";
      return copy(draft);
    }
    if (path === "/api/act106/drafts/91/discard") { draft.status = "discarded"; return copy(draft); }
    if (path === "/api/act106/new-questions") return [];
    if (path === "/api/analysis/run" || path === "/api/analysis/run-now") return {items_scanned: content.length, items_flagged: flags.length, status: "ok"};
    throw new Error("This action requires an operator-owned Strážce instance.");
  }
  window.CivShieldDemo = {api, user, views, proof};
})();
