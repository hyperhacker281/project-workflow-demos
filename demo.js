const projects = {
  clipvault: {
    name: "Clipvault",
    summary: "Move a snippet between your own devices over a private server.",
    scenario: "Windows → Android",
    from: ["▣", "Windows clipboard", "Meeting moved to 10:30."],
    to: ["▯", "Android inbox", "Waiting for a clip"],
    button: "Send sample clip",
    steps: ["Copy a snippet", "Send via private relay", "Open on Android"],
    messages: ["Sample text copied on Windows.", "Sending through the simulated private relay.", "Android received: “Meeting moved to 10:30.”"],
    complete: "1 clip received",
    color: "#b4f574"
  },
  jarvis: {
    name: "Jarvis",
    summary: "Use a natural-language request to trigger a built-in skill.",
    scenario: "Voice request → Reminder",
    from: ["◉", "Voice request", "Remind me to check the oven in 15 minutes."],
    to: ["◷", "Reminder", "Ready for a request"],
    button: "Run sample request",
    steps: ["Read the transcript", "Identify the reminder skill", "Confirm the reminder"],
    messages: ["Sample transcript received.", "Recognized a reminder with a 15-minute delay.", "“I’ll remind you to check the oven in 15 minutes.”"],
    complete: "Check the oven · in 15 min",
    color: "#c5a6ff"
  },
  devcon: {
    name: "DevCon",
    summary: "Pair two devices on a private network and transfer a file.",
    scenario: "Device pairing → File transfer",
    from: ["▯", "Android phone", "field-notes.txt"],
    to: ["▣", "Windows laptop", "Awaiting pairing"],
    button: "Pair and send sample file",
    steps: ["Compare the pairing code", "Confirm a trusted session", "Send the file"],
    messages: ["Both demo devices display the same pairing code.", "Pairing confirmed. The simulated private session is ready.", "field-notes.txt arrived on the Windows laptop."],
    complete: "field-notes.txt received",
    color: "#7edafa"
  },
  mayorshield: {
    name: "MayorShield",
    summary: "Review incoming municipal requests and prepare a reply with supporting facts.",
    scenario: "Office inbox → Draft review",
    from: ["✉", "New request", "When will the North Park path reopen?"],
    to: ["▤", "Review queue", "Awaiting triage"],
    button: "Triage sample request",
    steps: ["Open the incoming request", "Find a supporting record", "Prepare a draft for review"],
    messages: ["The sample request entered the office inbox.", "Found a match in the fictional parks works schedule.", "Draft: North Park path reopens Monday. Source: Parks works schedule. Pending human review."],
    complete: "Draft ready for review",
    color: "#ffc78a"
  },
  carerelay: {
    name: "CareRelay",
    summary: "Review items from a fictional clinic visit and choose which documents to send with a claim.",
    scenario: "Patient claim basket → Insurer",
    from: ["▤", "Patient claim basket", "Sample clinic visit · £48.00"],
    to: ["▣", "Insurer review", "Waiting for patient approval"],
    button: "Submit sample claim",
    steps: ["Review clinic visit", "Confirm selected documents", "Submit claim for review"],
    messages: ["The patient opens the clinic visit in their claim basket.", "Sharing only the documents selected by the patient.", "Sample claim submitted for insurer review."],
    complete: "Claim received · review pending",
    color: "#92e8ca"
  }
};

const get = id => document.getElementById(id);
const panel = get("demo");
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const play = get("play");
const claimScope = get("claim-scope");
const scopeInputs = Array.from(claimScope.querySelectorAll("input"));
function selectedDocuments() {
  return scopeInputs.filter(input => input.checked).map(input => input.parentElement.textContent.trim());
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let active;
let timer;

function activate(tab, focus = false) {
  clearTimeout(timer);
  active = projects[tab.dataset.demo];
  for (const candidate of tabs) {
    candidate.setAttribute("aria-selected", String(tab === candidate));
    candidate.tabIndex = tab === candidate ? 0 : -1;
  }
  if (focus) tab.focus();
  panel.setAttribute("aria-labelledby", tab.id);
  panel.style.setProperty("--accent", active.color);
  panel.dataset.phase = "idle";
  get("project-name").textContent = active.name;
  get("project-summary").textContent = active.summary;
  get("scenario").textContent = active.scenario;
  for (const [prefix, values] of [["source", active.from], ["target", active.to]]) {
    get(prefix + "-icon").textContent = values[0];
    get(prefix).textContent = values[1];
    get(prefix + "-detail").textContent = values[2];
  }
  get("steps").replaceChildren(...active.steps.map(label => {
    const item = document.createElement("li");
    item.textContent = label;
    return item;
  }));
  claimScope.hidden = active !== projects.carerelay;
  claimScope.disabled = false;
  get("result").textContent = "Ready to start.";
  play.textContent = active.button;
  play.disabled = false;
}

function advance(index) {
  [...get("steps").children].forEach((item, position) => {
    item.classList.toggle("done", position < index || index === 2);
    if (position === index && index < 2) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  const selected = selectedDocuments();
  const scope = selected.length ? selected.join(" and ") : "No attachments";
  const message = active === projects.carerelay && index === 1 ? `Selected for this claim: ${scope}.` : active.messages[index];
  get("result").textContent = message;
  panel.dataset.phase = ["source", "sending", "received"][index];
  if (index < 2) {
    timer = setTimeout(() => advance(index + 1), reduceMotion.matches ? 100 : 850);
  } else {
    get("target-detail").textContent = active === projects.carerelay ? `${active.complete}. ${scope}.` : active.complete;
    claimScope.disabled = false;
    play.disabled = false;
    play.textContent = "Replay demo";
  }
}

function choose(tab, focus = false) {
  history.replaceState(null, "", "#" + tab.dataset.demo);
  activate(tab, focus);
}

function openLinkedProject() {
  const tab = tabs.find(candidate => "#" + candidate.dataset.demo === location.hash);
  activate(tab || tabs[0]);
}

for (const tab of tabs) {
  tab.addEventListener("click", () => choose(tab));
  tab.addEventListener("keydown", event => {
    const index = tabs.indexOf(tab);
    const targets = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    choose(tabs[targets[event.key]], true);
  });
}

play.addEventListener("click", () => {
  get("target-detail").textContent = active.to[2];
  play.disabled = true;
  claimScope.disabled = true;
  advance(0);
});

window.addEventListener("hashchange", openLinkedProject);
openLinkedProject();
