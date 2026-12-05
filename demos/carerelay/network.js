const $ = id => document.getElementById(id);
const sites = window.careSites;
const flows = window.careFlows;
const flow = $("flow"), pace = $("pace"), beam = $("beam");
let current;
let position = -1;
let timer;
let paused = false;
let approved = new Set();

function element(tag, text, className) {
  const item = document.createElement(tag);
  item.textContent = text;
  if (className) item.className = className;
  return item;
}

function node(id, role) {
  const [name,type,symbol] = sites[id];
  const link = element("a","Open site");
  link.href = "/sites/"+id+"/";
  return [element("span",symbol,"symbol"),element("small",role+" · "+type),element("strong",name),link];
}

for (const name of Object.keys(flows)) flow.append(new Option(name,name));
for (const [id,[name,role,symbol,detail]] of Object.entries(sites)) {
  const link = element("a","");
  link.href = "/sites/"+id+"/";
  link.append(element("span",symbol,"symbol"),element("strong",name),element("small",role+" · "+detail));
  $("site-cards").append(link);
}
const requested = new URLSearchParams(location.search).get("flow");
if (Object.hasOwn(flows,requested)) flow.value = requested;

function done() { return position === current.steps.length-1 && !waiting(); }
function waiting() { return Boolean(current.steps[position]?.gate && !approved.has(position)); }

function render() {
  const step = current.steps[position];
  $("prompt").textContent = current.prompt;
  $("sender").replaceChildren(...node(step?.from || "hub","Sender"));
  $("receiver").replaceChildren(...node(step?.to || "registry","Receiver"));
  $("step-title").textContent = step?.label || "Ready to send";
  $("step-note").textContent = step?.note || "Start with the selected sample message. The activity list shows each handoff.";
  $("message").textContent = step ? JSON.stringify(waiting() ? {status:"waiting for confirmation", action:step.message} : step.message,null,2) : "The sample message has not been sent.";
  $("message").parentElement.hidden = !step;
  $("step-list").replaceChildren(...current.steps.map((item,index) => {
    const row=element("li",item.label,index<position || done() ? "done" : "");
    if (index===position) row.setAttribute("aria-current","step");
    return row;
  }));
  $("approve").hidden = !waiting();
  $("approve").textContent = step?.gate || "";
  $("play").disabled = position >= 0 && !done();
  $("play").textContent = done() ? "Replay walkthrough" : "Send sample message";
  $("pause").disabled = position < 0 || done() || waiting() || Number(pace.value)===0;
  $("pause").textContent = paused ? "Resume" : "Pause";
  $("back").disabled = position <= 0;
  $("next").disabled = position < 0 || done() || waiting();
  beam.classList.remove("travel");
  if (step && !waiting()) requestAnimationFrame(() => { if (!waiting()) beam.classList.add("travel"); });
}
function schedule() {
  clearTimeout(timer);
  if (!paused && !done() && !waiting() && Number(pace.value)>0) {
    timer=setTimeout(() => { position++; render(); schedule(); },Number(pace.value));
  }
}
function choose() {
  clearTimeout(timer);
  current=flows[flow.value];
  position=-1;
  paused=false;
  approved=new Set();
  render();
}
flow.onchange=choose;
$("play").onclick=()=>{position=0;approved.clear();paused=false;render();schedule();};
$("approve").onclick=()=>{approved.add(position);render();schedule();};
$("pause").onclick=()=>{paused=!paused;render();schedule();};
$("back").onclick=()=>{position--;paused=true;render();schedule();};
$("next").onclick=()=>{position++;render();schedule();};
pace.onchange=()=>{render();if(position>=0) schedule();};
choose();
