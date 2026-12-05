const config = window.demoScenario;
const get = id => document.getElementById(id);
const panel = get("workspace");
const primary = get("action");
const secondary = get("alternate");
const transfer = get("transfer");
const media = matchMedia("(prefers-reduced-motion: reduce)");
let active;
let timer;
let alternate = false;
let complete = false;
let position = -1;
let paused = false;
const pace = get("pace");
const pauseButton = get("pause");
const previous = get("previous");
const advance = get("advance");

get("title").textContent = config.title;
get("subtitle").textContent = config.subtitle;
const tabs = config.features.map((feature, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.id = "feature-" + index;
  button.textContent = feature.label;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-controls", panel.id);
  button.addEventListener("click", () => select(index));
  button.addEventListener("keydown", event => {
    const n = config.features.length;
    const nav = {ArrowLeft:(index-1+n)%n, ArrowRight:(index+1)%n, Home:0, End:n-1};
    if (!Object.hasOwn(nav, event.key)) return;
    event.preventDefault();
    select(nav[event.key], true);
  });
  return button;
});
get("features").replaceChildren(...tabs);

function deviceCard(data, index, activeDevices) {
  const [name, type] = config.devices[index];
  const [symbol,title,detail,style] = data;
  const device = document.createElement("figure");
  device.className = "device";
  device.dataset.device = type;
  device.classList.toggle("active", activeDevices.includes(index));
  const frame = document.createElement("div");
  frame.className = "frame";
  const chrome = document.createElement("div");
  chrome.className = "chrome";
  const brand = document.createElement("span");
  brand.textContent = config.app;
  const dots = document.createElement("span");
  dots.textContent = "•••";
  dots.setAttribute("aria-hidden", "true");
  chrome.append(brand,dots);
  const screen = document.createElement("div");
  screen.className = "screen" + (style ? " "+style : "");
  const glyph = document.createElement("span");
  glyph.className = "symbol";
  glyph.textContent = symbol;
  glyph.setAttribute("aria-hidden","true");
  const heading = document.createElement("strong");
  heading.textContent = title;
  const body = document.createElement("p");
  body.textContent = detail;
  screen.append(glyph,heading,body);
  frame.append(chrome,screen);
  const caption = document.createElement("figcaption");
  caption.textContent = name;
  device.append(frame,caption);
  return device;
}

function render(frame) {
  get("devices").replaceChildren(...frame.devices.map((d,i)=>deviceCard(d,i,frame.highlight||[])));
  get("result").textContent = frame.status;
  transfer.classList.remove("go");
  if (frame.send && !media.matches) {
    requestAnimationFrame(() => { if (!complete) transfer.classList.add("go"); });
  }
}

function select(index, focus = false) {
  clearTimeout(timer);
  active = config.features[index];
  complete = false;
  alternate = false;
  position = -1;
  paused = false;
  tabs.forEach((tab,i) => {
    tab.setAttribute("aria-selected", String(i===index));
    tab.tabIndex = i===index ? 0 : -1;
  });
  if (focus) tabs[index].focus();
  panel.setAttribute("aria-labelledby",tabs[index].id);
  get("scenario-name").textContent=active.path;
  get("feature-title").textContent=active.title;
  get("detail").textContent=active.help;
  get("step-list").replaceChildren(...active.steps.map(step=>{
    const li=document.createElement("li");li.textContent=step;return li;
  }));
  primary.textContent=active.action;
  primary.disabled=false;
  secondary.hidden=true;
  render(active.initial);
  updatePlayback();
}

function updatePlayback() {
  const started = position >= 0;
  pauseButton.disabled = !started || complete || Number(pace.value) === 0;
  pauseButton.textContent = paused ? "Resume" : "Pause";
  previous.disabled = !started || position === 0;
  advance.disabled = !started || complete;
}

function schedule() {
  clearTimeout(timer);
  if (!complete && !paused && Number(pace.value) > 0) timer = setTimeout(() => next(position + 1), Number(pace.value));
}

function next(index) {
  position = index;
  complete = index === active.frames.length - 1;
  for (const [i,step] of [...get("step-list").children].entries()) {
    step.classList.toggle("done",i < index || complete);
    if (i === index && !complete) step.setAttribute("aria-current","step");
    else step.removeAttribute("aria-current");
  }
  render(active.frames[index]);
  primary.disabled = !complete;
  if (complete) primary.textContent = "Replay";
  secondary.hidden = !complete || !active.alternate;
  if (!secondary.hidden) secondary.textContent = active.alternate.label;
  updatePlayback();
  schedule();
}

primary.addEventListener("click", () => {
  paused = false;
  alternate = false;
  next(0);
});
pauseButton.addEventListener("click", () => {
  paused = !paused;
  updatePlayback();
  schedule();
});
pace.addEventListener("change", () => {
  updatePlayback();
  if (position >= 0) schedule();
});
previous.addEventListener("click", () => {
  paused = true;
  alternate = false;
  next(position - 1);
});
advance.addEventListener("click", () => next(position + 1));
secondary.addEventListener("click", () => {
  if (!complete || !active.alternate) return;
  alternate=!alternate;
  render(alternate ? active.alternate.frame : active.frames.at(-1));
  secondary.textContent=alternate ? active.alternate.back : active.alternate.label;
});
select(0);
