"use strict";
/* Wyrd Studio Home — sample data + screens.
   Every screen is composed from the design-system components in styles.css. */

const MODULES = [
  {id:"home",     label:"Home",     icon:"🏠"},
  {id:"projects", label:"Projects", icon:"🎬"},
  {id:"clients",  label:"Clients",  icon:"👥"},
  {id:"finance",  label:"Finance",  icon:"₹"},
  {id:"hiring",   label:"Hiring",   icon:"🌱"},
  {id:"sales",    label:"Sales",    icon:"📈"},
];
const PERSONAS = {
  all:      {label:"Studio lead", modules:["projects","clients","finance","hiring","sales"],
             note:"You see all five tools. Switch persona to see a trimmed home."},
  editor:   {label:"Editor", modules:["projects","clients"],
             note:"Editor view: only Projects + Clients. Finance, Hiring and Sales are hidden — not greyed out, gone."},
  producer: {label:"Producer", modules:["projects","clients","hiring"],
             note:"Producer view: Projects, Clients and Hiring. No money or pipeline noise."},
  ops:      {label:"Ops", modules:["clients","finance","sales"],
             note:"Ops view: Clients, Finance and Sales. Delivery boards stay out of the way."},
};

/* waiting: "us" = ball is in our court (act now) · "client" = ball is in theirs (chase gently) */
const ATTENTION = [
  {id:"a1", module:"projects", icon:"🎬", title:"Lumen launch film — final cut v4 needs your sign-off", meta:"Projects · due today 4 PM · Mira is waiting to see it on the call", waiting:"us"},
  {id:"a2", module:"clients",  icon:"☎️", title:"Call with Mira Solace (Lumen Skincare) in 10 minutes", meta:"Clients · open the call brief — last message, invoice and open asks in one place", waiting:"us", go:"call"},
  {id:"a3", module:"finance",  icon:"🧾", title:"Invoice #1042 · Lumen Skincare ₹2,40,000 — 6 days overdue", meta:"Finance · polite chase drafted, not sent. Raise it gently on the call?", waiting:"client"},
  {id:"a4", module:"hiring",   icon:"🌱", title:"Senior editor candidate Ananya Rao — portfolio review due", meta:"Hiring · final round Thursday; two reviewers still to score", waiting:"us"},
  {id:"a5", module:"sales",    icon:"📈", title:"Kite & Co. proposal — no reply in 4 days", meta:"Sales · ₹6.5L brand film · a short nudge usually unblocks this", waiting:"client"},
  {id:"a6", module:"projects", icon:"🖼️", title:"Fern Hotels — homepage hero images awaiting client pick", meta:"Projects · 3 options shared Friday · delivery slips if no pick by Wednesday", waiting:"client"},
  {id:"a7", module:"finance",  icon:"💸", title:"Freelancer payouts for December — approve ₹84,500", meta:"Finance · 5 editors/colourists · pay run closes tomorrow", waiting:"us"},
  {id:"a8", module:"sales",    icon:"🤝", title:"Atlas Fitness — discovery call booked, prep notes empty", meta:"Sales · tomorrow 11 AM · inbound from the Lumen case study", waiting:"us"},
];

const CLIENTS = [
  {id:"lumen", name:"Lumen Skincare", person:"Mira Solace", role:"Head of Brand", initials:"MS",
   health:"Healthy", healthTag:"tag-ok", since:"Client since Mar 2025", value:"₹18.4L this year",
   lastSaid:"“The v3 cut is lovely — can we see the final with the new end-card before Thursday’s launch meeting? And please don’t worry about the invoice, finance is processing it.”",
   lastWhen:"WhatsApp · today 9:41 AM", waiting:"us",
   project:{name:"Launch film + 6 social cutdowns", status:"Final cut v4 in review", progress:85, next:"Share v4 on today’s call; launch Thursday"},
   finance:{line:"Invoice #1042 · ₹2,40,000 · 6 days overdue", note:"Mira says finance is processing it — acknowledge, don’t chase hard."},
   hiring:{line:"Freelance colourist booked for Thursday grade", note:"Depends on v4 sign-off today."},
   sales:{line:"Q1 retainer renewal — verbal yes, paperwork pending", note:"₹4.5L/quarter. Ask Mira who signs."},
   asksUs:["Show final cut v4 with new end-card","Confirm Thursday launch timings","Send Q1 retainer paperwork"],
   asksThem:["Sign off v4 (or one consolidated note)","Finance to release invoice #1042","Name the retainer signatory"]},
  {id:"fern", name:"Fern Hotels", person:"Devika Nair", role:"Marketing Lead", initials:"DN",
   health:"Needs attention", healthTag:"tag-client", since:"Client since Aug 2025", value:"₹7.2L this year",
   lastSaid:"“We loved option B for the hero. Legal is just checking the property shots — I’ll confirm by Wednesday, promise.”",
   lastWhen:"Email · yesterday 6:12 PM", waiting:"client",
   project:{name:"Website refresh + photo direction", status:"Waiting on hero image pick", progress:60, next:"Build homepage once legal clears option B"},
   finance:{line:"Invoice #1038 · ₹1,15,000 · paid", note:"All clear. Next milestone bills on homepage delivery."},
   hiring:{line:"No open roles tied to Fern", note:"Photographer on standby for reshoot if legal objects."},
   sales:{line:"Wedding-season campaign — interest, no brief yet", note:"Mention the October slot scarcity."},
   asksUs:["Keep homepage build ready to start Wednesday","Share wedding campaign one-pager"],
   asksThem:["Legal clearance on hero option B","Confirm Wednesday decision"]},
  {id:"kite", name:"Kite & Co.", person:"Rohan Mehta", role:"Founder", initials:"RM",
   health:"At risk", healthTag:"tag-us", since:"Prospect → first project", value:"₹6.5L proposal open",
   lastSaid:"“Proposal looks good. I need to run the budget past my co-founder — give me till Friday?”",
   lastWhen:"Call notes · 4 days ago", waiting:"client",
   project:{name:"Brand film (not started)", status:"Waiting on proposal sign-off", progress:10, next:"Kickoff within 48h of signature"},
   finance:{line:"No invoices yet · 50% advance in proposal", note:"Advance protects the January shoot dates."},
   hiring:{line:"Director shortlist ready if Kite signs", note:"Two directors held soft for January."},
   sales:{line:"Proposal ₹6.5L · silent 4 days", note:"Nudge today; Friday was his own deadline."},
   asksUs:["Send a short, warm nudge today","Hold January shoot dates till Friday"],
   asksThem:["Co-founder budget approval","Sign proposal + advance"]},
  {id:"atlas", name:"Atlas Fitness", person:"Sara Iqbal", role:"Growth Manager", initials:"SI",
   health:"New lead", healthTag:"tag-info", since:"Inbound · this week", value:"Discovery tomorrow",
   lastSaid:"“Saw the Lumen launch film — we want that energy for our January challenge. Can we talk tomorrow?”",
   lastWhen:"Instagram DM · today 8:05 AM", waiting:"us",
   project:{name:"January challenge campaign (scoping)", status:"Discovery call tomorrow 11 AM", progress:5, next:"Prep 3 reference films + rough budget bands"},
   finance:{line:"No invoices yet", note:"Share rate card after discovery, not before."},
   hiring:{line:"Motion designer may be needed in January", note:"Depends on Atlas scope."},
   sales:{line:"Inbound lead · high intent", note:"Fast reply wins this — Lumen film did the selling."},
   asksUs:["Prep discovery notes + references","Confirm tomorrow 11 AM on email"],
   asksThem:["Share January challenge goals + dates"]},
];

const PROJECTS = [
  {name:"Lumen — launch film + cutdowns", client:"Lumen Skincare", stage:"In review", due:"Thu launch", progress:85, waiting:"us", owner:"Editor · you"},
  {name:"Fern — website refresh", client:"Fern Hotels", stage:"Waiting on client", due:"Next Wed", progress:60, waiting:"client", owner:"Design · Priya"},
  {name:"Kite — brand film", client:"Kite & Co.", stage:"Proposal", due:"Jan shoot", progress:10, waiting:"client", owner:"Producer · Arjun"},
  {name:"Atlas — January challenge", client:"Atlas Fitness", stage:"Discovery", due:"Tomorrow", progress:5, waiting:"us", owner:"Sales · you"},
  {name:"Moss & Stone — packaging shoot", client:"Moss & Stone", stage:"In production", due:"Fri", progress:45, waiting:"us", owner:"Photo · Kabir"},
  {name:"Lumen — Q1 retainer content", client:"Lumen Skincare", stage:"Planning", due:"January", progress:20, waiting:"client", owner:"Producer · Arjun"},
];
const INVOICES = [
  {no:"#1042", client:"Lumen Skincare", amount:"₹2,40,000", status:"Overdue 6 days", waiting:"client"},
  {no:"#1045", client:"Moss & Stone", amount:"₹96,000", status:"Due in 3 days", waiting:"client"},
  {no:"#1038", client:"Fern Hotels", amount:"₹1,15,000", status:"Paid", waiting:"none"},
  {no:"Payouts", client:"5 freelancers (December)", amount:"₹84,500", status:"Approve by tomorrow", waiting:"us"},
  {no:"#1046", client:"Fern Hotels — milestone 2", amount:"₹1,40,000", status:"Draft, ready to send", waiting:"us"},
  {no:"#1031", client:"Lumen Skincare", amount:"₹1,80,000", status:"Paid", waiting:"none"},
];
const CANDIDATES = [
  {name:"Ananya Rao", role:"Senior Editor", stage:"Final round Thu", note:"Portfolio review due — 2 scores pending", waiting:"us"},
  {name:"Vikram Sethi", role:"Motion Designer", stage:"Portfolio sent", note:"Waiting on his availability for a test task", waiting:"client"},
  {name:"Isha Kapoor", role:"Producer (contract)", stage:"Interview done", note:"Reference check is ours to finish", waiting:"us"},
  {name:"Rahul Verma", role:"Colourist (freelance)", stage:"Booked Thu", note:"Booked for Lumen grade, pending v4 sign-off", waiting:"client"},
  {name:"Meera Joshi", role:"Junior Designer", stage:"Applied", note:"Screen portfolio this week", waiting:"us"},
];
const DEALS = [
  {name:"Kite & Co. — brand film", value:"₹6.5L", stage:"Proposal sent", note:"Silent 4 days · nudge today", waiting:"client"},
  {name:"Atlas Fitness — January campaign", value:"TBD", stage:"Discovery tomorrow", note:"Inbound, high intent", waiting:"us"},
  {name:"Lumen — Q1 retainer renewal", value:"₹4.5L/qtr", stage:"Verbal yes", note:"Paperwork + signatory pending", waiting:"client"},
  {name:"Fern — wedding-season campaign", value:"₹3L est.", stage:"Interest", note:"One-pager not yet sent", waiting:"us"},
  {name:"Northwind Retail — Diwali film", value:"₹9L", stage:"Closed won", note:"Delivered October · case study live", waiting:"none"},
];

/* ---------- state ---------- */
const state = {
  route: (location.hash || "#home").slice(1),
  persona: localStorage.getItem("wyrd-persona") || "all",
  filter: "all",            // all | us | client
  done: new Set(),
  callClient: "lumen",
  prep: new Set(),
  dsTab: "components",
};
let callAt = Date.now() + 10 * 60 * 1000; // "call in 10 minutes" from page load

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const allowed = () => PERSONAS[state.persona].modules;
const waitTag = w => w === "us" ? '<span class="tag tag-us">● Waiting on us</span>'
  : w === "client" ? '<span class="tag tag-client">● Waiting on client</span>'
  : '<span class="tag tag-ok">✓ Done / clear</span>';
const moduleLabel = id => (MODULES.find(m => m.id === id) || {}).label || id;
const plural = (n, one, many) => `${n} ${n===1?one:(many||one+"s")}`;
function moduleCounts(m){
  const src = {projects:PROJECTS, clients:CLIENTS, finance:INVOICES, hiring:CANDIDATES, sales:DEALS}[m] || [];
  return {us:src.filter(x=>x.waiting==="us").length, client:src.filter(x=>x.waiting==="client").length};
}
let toastTimer;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.hidden=true, 3200); }

/* ---------- navigation ---------- */
function renderNav(){
  const usCount = m => moduleCounts(m).us;
  let html = `<a href="#home" data-nav="home" class="${state.route==="home"?"active":""}">🏠 Home</a>
              ${state.persona==="editor"?"":`<a href="#call" data-nav="call" class="${state.route==="call"?"active":""}">📞 Before the client call</a>`}
              <p class="nav-label">Your tools</p>`;
  html += MODULES.filter(m=>allowed().includes(m.id)).map(m =>
    `<a href="#${m.id}" data-nav="${m.id}" class="${state.route===m.id?"active":""}">${m.icon} ${m.label}
       ${usCount(m.id)?`<span class="count">${usCount(m.id)} on us</span>`:""}</a>`).join("");
  html += `<p class="nav-label">System</p>
           <a href="#design" data-nav="design" class="${state.route==="design"?"active":""}">🎨 Design system</a>`;
  $("#main-nav").innerHTML = html;
  const activeNav = $("#main-nav a.active");
  if (activeNav && window.innerWidth <= 900) activeNav.scrollIntoView({block:"nearest",inline:"center"});
  $("#persona").value = state.persona;
  $("#persona-note").textContent = PERSONAS[state.persona].note;
  const topCall = document.querySelector('.top-actions a[data-nav="call"]');
  if (topCall) topCall.style.display = state.persona==="editor" ? "none" : "";
}
function go(route){
  if (MODULES.some(m=>m.id===route) && route!=="home" && !allowed().includes(route)){
    toast(`That tool is hidden in the ${PERSONAS[state.persona].label} view — switch persona to open it.`);
    route = "home";
  }
  state.route = route; state.filter = "all";
  if (location.hash !== "#"+route) history.replaceState(null,"","#"+route);
  render();
  $("#main").focus({preventScroll:true}); window.scrollTo({top:0});
}

/* ---------- shared bits ---------- */
function filterChips(){
  const f = [["all","Everything"],["us",'<span style="color:var(--red)">●</span> Waiting on us'],["client",'<span style="color:var(--amber)">●</span> Waiting on client']];
  return `<div class="chip-row" role="group" aria-label="Filter by who we are waiting on">
    ${f.map(([v,l])=>`<button class="chip ${state.filter===v?"active":""}" data-filter="${v}">${l}</button>`).join("")}</div>`;
}
const byFilter = items => items.filter(i => state.filter==="all" || i.waiting===state.filter);
function emptyState(title, sub){
  return `<div class="empty"><span class="big">🌿</span><h3>${title}</h3><p class="small">${sub}</p></div>`;
}

/* ---------- HOME: what needs my attention today ---------- */
function viewHome(){
  const mine = ATTENTION.filter(a => allowed().includes(a.module))
    .filter(a => !(state.persona==="editor" && a.go==="call"))
    .map(a => {
      let meta = a.meta;
      if (!allowed().includes("finance")) meta = meta.replace(", invoice and open asks", " and open asks").replace("invoice and ", "");
      if (state.persona==="editor") meta = meta.replace(" · Mira is waiting to see it on the call", " · Mira is waiting to see it");
      return {...a, meta};
    });
  const us = mine.filter(a=>a.waiting==="us" && !state.done.has(a.id));
  const them = mine.filter(a=>a.waiting==="client");
  const shown = byFilter(mine);
  const personaLine = state.persona==="all"
    ? "Across Projects, Clients, Finance, Hiring and Sales — one list, sorted by whose move it is."
    : `Trimmed for ${state.persona==="ops"?"Ops":"the "+PERSONAS[state.persona].label}: only ${allowed().map(moduleLabel).join(" + ")}. Switch persona (top-left) to see the full studio.`;
  return `
  <section class="hero">
    <p class="eyebrow">What needs my attention today</p>
    <h2>${us.length} thing${us.length===1?"":"s"} waiting on us, ${them.length} waiting on clients.</h2>
    <p class="muted">${personaLine}</p>
    <div class="chip-row">
      ${state.persona==="editor"
        ? `<a class="btn btn-primary" href="#projects" data-nav="projects">🎬 Open Projects</a>`
        : `<a class="btn" href="#call" data-nav="call">📞 Open the client-call brief</a>`}
    </div>
  </section>

  <div class="grid grid-3" style="margin-bottom:var(--s5)">
    <div class="card"><p class="eyebrow">Waiting on us</p><p class="stat">${us.length}</p><p class="small muted">Our move. Clear these first.</p></div>
    <div class="card"><p class="eyebrow">Waiting on client</p><p class="stat">${them.length}</p><p class="small muted">Their move. One gentle nudge each.</p></div>
    ${state.persona==="editor"
      ? `<div class="card"><p class="eyebrow">Clients</p><p class="stat">${moduleCounts("clients").us}</p><p class="small muted">${plural(moduleCounts("clients").us,"client")} waiting on us</p></div>`
      : `<div class="card"><p class="eyebrow">Next call</p><p class="stat" id="home-countdown">10:00</p><p class="small muted">Mira Solace · Lumen Skincare</p></div>`}
  </div>

  <div class="toolbar"><h2 style="margin:0">Today, across ${state.persona==="all"?"all five parts":"your tools"}</h2>${filterChips()}</div>
  ${shown.length ? ["us","client"].map(w=>{
      const group = shown.filter(a=>a.waiting===w);
      if (!group.length) return "";
      return `<h3 style="margin:var(--s4) 0 var(--s3)"><span style="color:var(--${w==="us"?"red":"amber"})">●</span>
        Waiting on ${w==="us"?"us":"clients"} <span class="muted small">(${group.length})</span></h3>
      <div class="grid">${group.map(a=>`
      <article class="attn ${state.done.has(a.id)?"done":""}">
        <span class="attn-icon" aria-hidden="true">${a.icon}</span>
        <div style="flex:1">
          <p class="attn-title">${esc(a.title)}</p>
          <p class="attn-meta">${esc(a.meta)}</p>
          <div class="chip-row" style="margin-top:6px">${waitTag(a.waiting)}
            <span class="tag tag-neutral">${moduleLabel(a.module)}</span></div>
        </div>
        <div style="display:grid;gap:6px">
          ${a.go?`<a class="btn btn-sm" href="#${a.go}" data-nav="${a.go}">Open brief</a>`:""}
          <button class="btn btn-sm" data-done="${a.id}">${state.done.has(a.id)?"Undo":"Mark done"}</button>
        </div>
      </article>`).join("")}</div>`;}).join("")
    : emptyState("Nothing here — nicely done.","No items match this filter. Try “Everything”.")}

  <div class="section-head"><h2 style="margin:0">Your ${allowed().length===5?"five tools":"tools"}</h2>
    <span class="small muted">${allowed().length} of 5 visible in this persona</span></div>
  <div class="grid grid-3">
    ${MODULES.filter(m=>allowed().includes(m.id)).map(m=>{
      const items = mine.filter(a=>a.module===m.id); const mc = moduleCounts(m.id);
      return `<a class="card" href="#${m.id}" data-nav="${m.id}" style="text-decoration:none">
        <p class="eyebrow">${m.icon} ${m.label}</p>
        <h3>${mc.us} waiting on us · ${mc.client} on client${mc.client===1?"":"s"}</h3>
        <p class="small muted">${esc((items[0]||{}).title || "All clear today.")}</p>
        <span class="tag tag-open">Open ${m.label} →</span></a>`;}).join("")}
  </div>`;
}

/* ---------- BEFORE THE CLIENT CALL ---------- */
function viewCall(){
  const c = CLIENTS.find(x=>x.id===state.callClient) || CLIENTS[0];
  const prepItems = ["Last message read (above)","Open asks split: us vs them",
    allowed().includes("finance") ? "Invoice status known" : "Project status known",
    "One clear ask to end the call with"];
  const moneyFree = t => allowed().includes("finance") && allowed().includes("sales") ? true
    : !/invoice|retainer|paperwork|signatory|finance|₹/i.test(t);
  const asksUs = c.asksUs.filter(moneyFree), asksThem = c.asksThem.filter(moneyFree);
  const showValue = allowed().includes("finance") || allowed().includes("sales");
  const prepDone = prepItems.filter((_,i)=>state.prep.has(c.id+i)).length;
  return `
  <div class="call-banner">
    <div><p class="eyebrow">Before the client call</p>
      <h2 style="color:inherit;margin:4px 0">${esc(c.person)} · ${esc(c.name)}</h2>
      <p class="small" style="opacity:.8;margin:0">${esc(c.role)} · ${esc(c.since)}${showValue?` · ${esc(c.value)}`:""}</p></div>
    <div style="text-align:right"><p class="small" style="opacity:.8;margin:0">Call starts in</p>
      <p class="countdown" id="call-countdown">10:00</p></div>
  </div>

  <div class="toolbar">
    <label class="small strong">Brief for
      <select id="call-client" class="select" style="width:auto;display:inline-block;margin-left:8px">
        ${CLIENTS.map(x=>`<option value="${x.id}" ${x.id===c.id?"selected":""}>${esc(x.name)} — ${esc(x.person)}</option>`).join("")}
      </select></label>
    ${waitTag(c.waiting)}<span class="tag ${c.healthTag}">${esc(c.health)}</span>
  </div>

  <!-- The last thing the client said: first card, above the fold, no scrolling. -->
  <section class="card" style="border-left:6px solid var(--accent);margin-bottom:var(--s4)" aria-label="Last thing the client said">
    <p class="eyebrow">Last thing ${esc(c.person.split(" ")[0])} said · ${esc(c.lastWhen)}</p>
    <blockquote class="quote">${esc(c.lastSaid)}</blockquote>
  </section>

  <div class="grid grid-2" style="margin-bottom:var(--s4)">
    <section class="card"><h3><span style="color:var(--red)">●</span> Waiting on us</h3>
      ${asksUs.map(a=>`<p>• ${esc(a)}</p>`).join("") || '<p class="muted small">Nothing in your tools.</p>'}</section>
    <section class="card"><h3><span style="color:var(--amber)">●</span> Waiting on ${esc(c.name)}</h3>
      ${asksThem.map(a=>`<p>• ${esc(a)}</p>`).join("") || '<p class="muted small">Nothing in your tools.</p>'}</section>
  </div>

  <div class="section-head"><h2 style="margin:0">Pulled from every part of the app</h2>
    <span class="small muted">Same client, ${allowed().length===5?"five tools":"your tools"}, one page</span></div>
  <div class="grid grid-2">
    ${allowed().includes("projects")?`<section class="card"><p class="eyebrow">🎬 Projects</p><h3>${esc(c.project.name)}</h3>
      <p class="small muted">${esc(c.project.status)} · ${c.project.progress}%</p>
      <div class="progress" aria-label="${c.project.progress}% complete"><i style="width:${c.project.progress}%"></i></div>
      <p class="small" style="margin-top:10px"><strong>Next:</strong> ${esc(c.project.next)}</p></section>`:""}
    <section class="card"><p class="eyebrow">👥 Clients</p><h3>${esc(c.person)} · ${esc(c.health)}</h3>
      <p class="small muted">${esc(c.since)} · last contact ${esc(c.lastWhen)}</p></section>
    ${allowed().includes("finance")?`<section class="card"><p class="eyebrow">₹ Finance</p><h3>${esc(c.finance.line)}</h3>
      <p class="small muted">${esc(c.finance.note)}</p></section>`:""}
    ${allowed().includes("hiring")?`<section class="card"><p class="eyebrow">🌱 Hiring</p><h3>${esc(c.hiring.line)}</h3>
      <p class="small muted">${esc(c.hiring.note)}</p></section>`:""}
    ${allowed().includes("sales")?`<section class="card"><p class="eyebrow">📈 Sales</p><h3>${esc(c.sales.line)}</h3>
      <p class="small muted">${esc(c.sales.note)}</p></section>`:""}
  </div>

  <section class="card" style="margin-top:var(--s4)">
    <div class="toolbar" style="margin:0"><h3 style="margin:0">60-second prep checklist</h3>
      <span class="tag ${prepDone===prepItems.length?"tag-ok":"tag-info"}">${prepDone}/${prepItems.length} ready</span></div>
    <div class="progress" style="margin:12px 0"><i style="width:${prepDone/prepItems.length*100}%"></i></div>
    ${prepItems.map((p,i)=>`<p><label><input type="checkbox" data-prep="${c.id}${i}" ${state.prep.has(c.id+i)?"checked":""}> ${esc(p)}</label></p>`).join("")}
    <button class="btn btn-primary" id="join-call">Join call (demo)</button>
    <button class="btn" id="reset-timer">Reset 10:00 timer</button>
  </section>`;
}

/* ---------- the five tools (same components, different data) ---------- */
function tableView(title, sub, head, rows, emptyTitle){
  return `<p class="muted" style="max-width:680px">${sub}</p>
    <div class="toolbar"><h2 style="margin:0">${title}</h2>${filterChips()}</div>
    ${rows.length ? `<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.join("")}</tbody></table></div>`
      : emptyState(emptyTitle, "Nothing matches this filter right now.")}
    <p class="small muted" style="margin-top:12px">Red = waiting on us (act). Amber = waiting on the client (nudge gently). Same rule on every screen.</p>`;
}
function viewProjects(){
  const rows = byFilter(PROJECTS).map(p=>`<tr>
    <td><strong>${esc(p.name)}</strong><br><span class="small muted">${esc(p.owner)}</span></td>
    <td>${esc(p.client)}</td><td><span class="tag tag-info">${esc(p.stage)}</span></td>
    <td style="min-width:130px"><div class="progress"><i style="width:${p.progress}%"></i></div>
      <span class="small muted">${p.progress}% · due ${esc(p.due)}</span></td>
    <td>${waitTag(p.waiting)}</td></tr>`);
  return tableView("Projects","Every live job, who owns it, and whose move is next — no status meeting required.",
    ["Project","Client","Stage","Progress","Whose move?"], rows, "No projects in this state");
}
function viewClients(){
  const rows = byFilter(CLIENTS).map(c=>`<tr>
    <td><span class="avatar">${c.initials}</span> <strong>${esc(c.name)}</strong><br>
      <span class="small muted">${esc(c.person)} · ${esc(c.role)}</span></td>
    <td><span class="tag ${c.healthTag}">${esc(c.health)}</span><br><span class="small muted">${esc(c.value)}</span></td>
    <td class="small" style="max-width:340px">${esc(c.lastSaid)}<br><span class="muted">${esc(c.lastWhen)}</span></td>
    <td>${waitTag(c.waiting)}</td>
    <td><button class="btn btn-sm" data-brief="${c.id}">Call brief</button></td></tr>`);
  return tableView("Clients","One row per client, with the last thing they said — so nobody walks into a call cold.",
    ["Client","Health","Last thing they said","Whose move?",""], rows, "No clients in this state");
}
function viewFinance(){
  const rows = byFilter(INVOICES).map(i=>`<tr>
    <td><strong>${esc(i.no)}</strong></td><td>${esc(i.client)}</td><td><strong>${esc(i.amount)}</strong></td>
    <td><span class="tag ${i.status.startsWith("Paid")?"tag-ok":i.status.startsWith("Overdue")?"tag-client":"tag-info"}">${esc(i.status)}</span></td>
    <td>${waitTag(i.waiting)}</td>
    <td>${i.waiting==="none"?"":`<button class="btn btn-sm" data-nudge="${esc(i.client)}">${i.waiting==="us"?"Do it now":"Send gentle nudge"}</button>`}</td></tr>`);
  return `<div class="grid grid-3" style="margin-bottom:var(--s4)">
      <div class="card"><p class="eyebrow">Outstanding</p><p class="stat">₹3,36,000</p><p class="small muted">2 invoices with clients</p></div>
      <div class="card"><p class="eyebrow">Waiting on us</p><p class="stat">₹2,24,500</p><p class="small muted">Payouts to approve + 1 draft to send</p></div>
      <div class="card"><p class="eyebrow">Paid this month</p><p class="stat">₹2,95,000</p><p class="small muted">Fern + Lumen settled</p></div></div>`
    + tableView("Finance","Invoices and payouts, split by whose move it is — chases stay polite and rare.",
      ["Invoice","Who","Amount","Status","Whose move?",""], rows, "Nothing in this state");
}
function viewHiring(){
  const rows = byFilter(CANDIDATES).map(c=>`<tr>
    <td><span class="avatar">${esc(c.name.split(" ").map(w=>w[0]).join(""))}</span> <strong>${esc(c.name)}</strong></td>
    <td>${esc(c.role)}</td><td><span class="tag tag-violet">${esc(c.stage)}</span></td>
    <td class="small">${esc(c.note)}</td><td>${waitTag(c.waiting)}</td></tr>`);
  return tableView("Hiring","Candidates without the spreadsheet archaeology — stage, next step, whose move.",
    ["Candidate","Role","Stage","Next step","Whose move?"], rows, "No candidates in this state");
}
function viewSales(){
  const rows = byFilter(DEALS).map(d=>`<tr>
    <td><strong>${esc(d.name)}</strong></td><td><strong>${esc(d.value)}</strong></td>
    <td><span class="tag tag-teal">${esc(d.stage)}</span></td>
    <td class="small">${esc(d.note)}</td><td>${waitTag(d.waiting)}</td>
    <td>${d.waiting==="client"?`<button class="btn btn-sm" data-nudge="${esc(d.name)}">Nudge</button>`:""}</td></tr>`);
  return tableView("Sales","Pipeline that admits whose court the ball is in — silence is a state, not a surprise.",
    ["Deal","Value","Stage","Note","Whose move?",""], rows, "No deals in this state");
}

/* ---------- DESIGN SYSTEM page ---------- */
const SWATCHES = [
  ["Paper","#FAF7F1","#161311","Page background"],["Surface","#FFFFFF","#211D1A","Cards"],["Ink","#1C1917","#F5EFE6","Text"],
  ["Wyrd orange","#E4572E","#FF7A4D","Primary action"],["Teal","#0F766E","#2DD4BF","Progress / sales"],
  ["Amber","#B45309","#FBBF24","Waiting on client"],["Red","#B91C1C","#FCA5A5","Waiting on us"],
  ["Green","#15803D","#86EFAC","Done / paid"],["Violet","#6D28D9","#C4B5FD","Hiring"],["Blue","#1D4ED8","#93C5FD","Info"],
];
function viewDesign(){
  const tabs = [["components","Components"],["colour","Colour"],["type","Type & spacing"]];
  let body = "";
  if (state.dsTab==="colour"){
    body = `<p class="muted">Click any swatch to copy its hex. Colour means something here: <strong>red = waiting on us</strong>, <strong>amber = waiting on the client</strong> — on every screen, no exceptions.</p>
      <div class="grid grid-4">${SWATCHES.map(([n,light,dark,use])=>{ const hex =
        document.documentElement.dataset.theme==="dark" ? dark : light; return `
        <button class="swatch" data-copy="${hex}"><i style="background:${hex}"></i>
        <span><strong>${n}</strong> · ${hex}<br><span class="muted">${use}</span></span></button>`;}).join("")}</div>`;
  } else if (state.dsTab==="type"){
    body = `<div class="card">
      ${[["Display / 34","Georgia, for headings with a voice","font-family:var(--display);font-size:34px"],
         ["Heading / 24","Section titles","font-family:var(--display);font-size:24px"],
         ["Body / 15","Everything you read. Inter / system sans.","font-size:15px"],
         ["Small / 13","Meta, captions, table notes","font-size:13px;color:var(--muted)"],
         ["EYEBROW / 11","LABELS THAT SHOUT QUIETLY","font-size:11px;letter-spacing:.12em;font-weight:700;color:var(--accent)"]]
        .map(([n,t,s])=>`<div class="type-row"><span class="tag tag-neutral">${n}</span><span style="${s}">${t}</span></div>`).join("")}
      <h3 style="margin-top:var(--s5)">Spacing scale (4pt)</h3>
      ${[4,8,12,16,24,32,48].map(n=>`<div class="type-row"><span class="tag tag-neutral">${n}px</span>
        <span class="space-bar" style="width:${n*3}px"></span></div>`).join("")}
      <p class="small muted">Radius: 14px cards · 9px controls · 999px tags. One shadow, used sparingly.</p></div>`;
  } else {
    body = `<div class="grid grid-2">
      <section class="card"><h3>Buttons</h3><div class="chip-row">
        <button class="btn btn-primary" data-demo="Primary">Primary</button>
        <button class="btn" data-demo="Secondary">Secondary</button>
        <button class="btn btn-teal" data-demo="Teal">Teal</button>
        <button class="btn btn-ghost" data-demo="Ghost">Ghost</button>
        <button class="btn" disabled>Disabled</button></div>
        <p class="small muted" style="margin-top:10px">One primary per screen. If everything shouts, nothing does.</p></section>
      <section class="card"><h3>Input</h3>
        <label class="small strong">Client name<input class="input" id="ds-input" placeholder="Try typing — it echoes below" style="margin-top:6px"></label>
        <p class="small muted" id="ds-echo" style="margin-top:8px">Echo: —</p></section>
      <section class="card"><h3>Status tags — the waiting rule</h3><div class="chip-row">
        ${waitTag("us")}${waitTag("client")}${waitTag("none")}
        <span class="tag tag-info">In review</span><span class="tag tag-violet">Final round</span><span class="tag tag-teal">Proposal sent</span></div>
        <p class="small muted" style="margin-top:10px">The most important component in the product. A glance answers “whose move is it?”</p></section>
      <section class="card"><h3>Tabs</h3>
        <div class="tabs" id="ds-tabs-demo">${["Overview","Activity","Files"].map((t,i)=>
          `<button class="${i===0?"active":""}" data-dstab="${t}">${t}</button>`).join("")}</div>
        <p class="small muted" id="ds-tab-out" style="margin-top:10px">Showing: Overview</p></section>
      <section class="card"><h3>Card + progress</h3>
        <p class="eyebrow">🎬 Projects</p><h3>Lumen — launch film</h3>
        <div class="progress"><i style="width:85%"></i></div>
        <p class="small muted" style="margin-top:8px">85% · final cut v4 in review</p></section>
      <section class="card"><h3>Table row</h3><div class="table-wrap" style="box-shadow:none"><table>
        <tbody><tr><td><strong>#1042</strong></td><td>Lumen Skincare</td><td>₹2,40,000</td><td>${waitTag("client")}</td></tr></tbody></table></div></section>
      <section class="card"><h3>Alert</h3>
        <div class="alert" id="ds-alert"><span aria-hidden="true">🔔</span><p class="small" style="margin:0"><strong>Invoice #1042 is 6 days overdue.</strong>
        Mira said finance is processing it — acknowledge on the call, don’t chase hard.</p>
        <button data-dismiss="ds-alert" aria-label="Dismiss alert">✕</button></div></section>
      <section class="card"><h3>Empty state</h3>
        ${emptyState("All clear.","When there’s nothing waiting, we say so — calmly, with a leaf.")}</section>
    </div>`;
  }
  return `<p class="muted" style="max-width:720px">A small system, on purpose: ten colours with jobs, one type scale, a 4pt spacing rhythm and
    eight components. Home and the client-call screen are built <em>only</em> from what’s on this page — that’s why five tools feel like one product.</p>
    <div class="tabs" style="margin-bottom:var(--s4)" role="tablist">
      ${tabs.map(([v,l])=>`<button role="tab" class="${state.dsTab===v?"active":""}" data-ds="${v}">${l}</button>`).join("")}
    </div>${body}`;
}

/* ---------- render + events ---------- */
const TITLES = {home:["Home","Monday · Studio day"], call:["Before the client call","One client, every part of the app"],
  projects:["Projects","Delivery"], clients:["Clients","Relationships"], finance:["Finance","Money"],
  hiring:["Hiring","People"], sales:["Sales","Pipeline"], design:["Design system","The rules every screen follows"]};
const VIEWS = {home:viewHome, call:viewCall, projects:viewProjects, clients:viewClients,
  finance:viewFinance, hiring:viewHiring, sales:viewSales, design:viewDesign};
function render(){
  if (!VIEWS[state.route]) state.route = "home";
  const [title, eyebrow] = TITLES[state.route];
  $("#page-title").textContent = title; $("#top-eyebrow").textContent = eyebrow;
  document.title = `${title} · Wyrd Studio Home`;
  renderNav();
  $("#main").innerHTML = VIEWS[state.route]();
  tick();
}
function fmt(ms){ const s=Math.max(0,Math.round(ms/1000));
  return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }
function tick(){
  const left = fmt(callAt - Date.now());
  ["top-countdown","home-countdown","call-countdown"].forEach(id=>{
    const el=document.getElementById(id); if(el) el.textContent=left; });
}
setInterval(tick, 1000);

document.addEventListener("click", e=>{
  const nav = e.target.closest("[data-nav]");
  if (nav){ e.preventDefault(); go(nav.dataset.nav); return; }
  const f = e.target.closest("[data-filter],[data-filter-jump]");
  if (f){ state.filter = f.dataset.filter || f.dataset.filterJump; render(); return; }
  const d = e.target.closest("[data-done]");
  if (d){ state.done.has(d.dataset.done) ? state.done.delete(d.dataset.done) : state.done.add(d.dataset.done);
    render(); toast(state.done.has(d.dataset.done) ? "Done — one less thing waiting on us." : "Back on the list."); return; }
  const b = e.target.closest("[data-brief]");
  if (b){ state.callClient = b.dataset.brief; go("call"); return; }
  const n = e.target.closest("[data-nudge]");
  if (n){ toast(`Gentle nudge drafted for ${n.dataset.nudge} (demo — nothing sent).`); return; }
  const ds = e.target.closest("[data-ds]");
  if (ds){ state.dsTab = ds.dataset.ds; render(); return; }
  const dt = e.target.closest("[data-dstab]");
  if (dt){ document.querySelectorAll("#ds-tabs-demo button").forEach(x=>x.classList.toggle("active",x===dt));
    $("#ds-tab-out").textContent = "Showing: " + dt.dataset.dstab; return; }
  const cp = e.target.closest("[data-copy]");
  if (cp){ navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy);
    toast(`Copied ${cp.dataset.copy}`); return; }
  const dm = e.target.closest("[data-demo]");
  if (dm){ toast(`${dm.dataset.demo} button — working as designed.`); return; }
  const dis = e.target.closest("[data-dismiss]");
  if (dis){ document.getElementById(dis.dataset.dismiss).remove(); toast("Alert dismissed."); return; }
  if (e.target.id==="join-call") toast("Demo only — in the real app this opens the meeting link.");
  if (e.target.id==="reset-timer"){ callAt = Date.now()+10*60*1000; tick(); toast("Timer reset to 10:00."); }
});
document.addEventListener("change", e=>{
  if (e.target.id==="persona"){
    state.persona = e.target.value;
    localStorage.setItem("wyrd-persona", state.persona);
    toast(`${PERSONAS[state.persona].label} view: ${allowed().map(moduleLabel).join(" + ")}`);
    if (MODULES.some(m=>m.id===state.route) && state.route!=="home" && !allowed().includes(state.route)) go("home");
    else render();
  }
  if (e.target.id==="call-client"){ state.callClient = e.target.value; render(); }
  if (e.target.matches("[data-prep]")){
    e.target.checked ? state.prep.add(e.target.dataset.prep) : state.prep.delete(e.target.dataset.prep);
    render();
  }
});
document.addEventListener("input", e=>{
  if (e.target.id==="ds-input") $("#ds-echo").textContent = "Echo: " + (e.target.value || "—");
  if (e.target.id==="global-search"){
    const q = e.target.value.trim().toLowerCase(), box = $("#search-results");
    if (!q){ box.hidden = true; return; }
    const pool = [
      ...CLIENTS.map(c=>({t:`${c.name} — ${c.person}`, m:"clients", go:"call", brief:c.id})),
      ...PROJECTS.map(p=>({t:p.name, m:"projects", go:"projects"})),
      ...INVOICES.map(i=>({t:`Invoice ${i.no} — ${i.client} ${i.amount}`, m:"finance", go:"finance"})),
      ...CANDIDATES.map(c=>({t:`${c.name} — ${c.role}`, m:"hiring", go:"hiring"})),
      ...DEALS.map(d=>({t:d.name, m:"sales", go:"sales"})),
    ].filter(x => allowed().includes(x.m) && x.t.toLowerCase().includes(q)).slice(0,7);
    box.innerHTML = pool.length
      ? pool.map(x=>`<a href="#${x.go}" data-nav="${x.go}" ${x.brief?`data-brief-link="${x.brief}"`:""}>
          <span>${esc(x.t)}</span><span class="tag tag-neutral">${moduleLabel(x.m)}</span></a>`).join("")
      : `<p class="small muted" style="margin:6px">No matches in your tools for “${esc(q)}”.</p>`;
    box.hidden = false;
    box.querySelectorAll("[data-brief-link]").forEach(a=>a.addEventListener("click",()=>state.callClient=a.dataset.briefLink));
  }
});
/* theme */
function applyTheme(t){
  document.documentElement.dataset.theme = t;
  localStorage.setItem("wyrd-theme", t);
  const btn = $("#theme-toggle");
  btn.textContent = t==="dark" ? "☀️ Light theme" : "🌙 Dark theme";
  btn.setAttribute("aria-pressed", t==="dark");
  if (state.route==="design") render();
}
$("#theme-toggle").addEventListener("click", ()=>
  applyTheme(document.documentElement.dataset.theme==="dark" ? "light" : "dark"));
applyTheme(localStorage.getItem("wyrd-theme") || "light");
window.addEventListener("hashchange", ()=>go((location.hash||"#home").slice(1)));
go(state.route);
