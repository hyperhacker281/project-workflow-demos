const example = document.getElementById("site-workflow");
const site = window.careSites[example.dataset.site];
const [, role, , detail, list, flowName] = site;
const make = (tag,text) => {const e=document.createElement(tag);e.textContent=text;return e;};
const title = make("h2", role+" · sample workflow");
title.id = "sample-heading";
const status = make("p", "Start the example to see this organisation’s part of the network.");
status.className = "sample-result";
status.setAttribute("aria-live","polite");
const controls=make("div","");
controls.className="sample-action";
const advance=make("button",example.dataset.site==="hub"?"Sign in with sample CareID":"Start sample workflow");
advance.type="button";
const replay=make("button","Reset");
replay.type="button";
replay.disabled=true;
const walkthrough=make("a","Follow the full agent handoff");
walkthrough.href="/?flow="+encodeURIComponent(flowName)+"#walkthrough";
controls.append(advance,replay,walkthrough);
const steps=make("ol","");
const items=list.map(([name])=>make("li",name));
steps.append(...items);
let index=-1;
function update() {
  items.forEach((item,i)=>{
    if (i===index) item.setAttribute("aria-current","step");
    else item.removeAttribute("aria-current");
  });
  status.textContent=list[index]?.[1] || "Start the example to see this organisation’s part of the network.";
  advance.textContent=index<0?(example.dataset.site==="hub"?"Sign in with sample CareID":"Start sample workflow"):"Next step";
  advance.disabled=index===list.length-1;
  replay.disabled=index<0;
}
advance.onclick=()=>{index++;update();};
replay.onclick=()=>{index=-1;update();};
example.append(title,make("p",detail),steps,status,controls);
