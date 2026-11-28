(function(){
"use strict";
// ================= Speicher =================
const KEY = "nawi-fische-v1";
let P = {};
try { P = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch(e) { P = {}; }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(P)); } catch(e) {} }
function chP(id){ if(!P[id]) P[id] = { ex:{}, stars:0, notes:{} }; if(!P[id].notes) P[id].notes={}; return P[id]; }
function markEx(ch, ex){ const p = chP(ch); if(!p.ex[ex]){ p.ex[ex] = true; save(); } }

// ================= Hilfen =================
const $ = (s, r=document) => r.querySelector(s);
const el = (tag, attrs={}, html) => { const e = document.createElement(tag); for(const k in attrs){ if(k==="class") e.className=attrs[k]; else if(k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } if(html!=null) e.innerHTML = html; return e; };
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function norm(s){
  return String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/[^a-z0-9,\. ]+/g," ").replace(/\s+/g," ").trim();
}
function lev(a,b){ const m=a.length,n=b.length; if(Math.abs(m-n)>2) return 9; let prev=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++){ cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); } prev=cur; } return prev[n]; }
// Findet eine Alternative im Text; liefert Position oder -1
function findAlt(ans, alt){
  if(alt.startsWith("=")) { const a = norm(alt.slice(1)); const toks = ans.split(/[ ,\.]+/); return toks.indexOf(a) >= 0 ? Math.max(0, ans.indexOf(a)) : -1; }
  const a = norm(alt); if(!a) return -1;
  const i = ans.indexOf(a); if(i >= 0) return i;
  if(a.includes(" ") || a.length < 5) return -1;
  const tol = a.length >= 9 ? 2 : 1;
  let pos = 0;
  for(const w of ans.split(" ")){
    if(w.length >= a.length - tol){
      if(lev(w.slice(0, a.length), a) <= tol || lev(w, a) <= tol) return pos;
      for(let k=1; k+a.length <= w.length+1 && k<=w.length-3; k++){ if(lev(w.slice(k, k+a.length), a) <= tol-0 && tol>1) return pos+k; }
    }
    pos += w.length + 1;
  }
  return -1;
}
function checkOpen(q, answer){
  const ans = norm(answer);
  if(ans.length === 0) return false;
  if(q.min){
    const pool = q.pool || q.keys[0];
    const hits = new Set(); pool.forEach(a => { if(findAlt(ans, a) >= 0) hits.add(norm(a)); });
    return hits.size >= q.min;
  }
  let last = -1;
  for(const group of q.keys){
    let best = -1;
    for(const alt of group){ const p = findAlt(ans, alt); if(p >= 0 && (best < 0 || p < best)) best = p; }
    if(best < 0) return false;
    if(q.ordered){ if(best < last) return false; last = best; }
  }
  return true;
}

// ================= Navigation =================
const app = $("#app");
let current = null;
function route(){
  const h = (location.hash || "").replace("#","");
  const ch = CHAPTERS.find(c => c.id === h);
  window.scrollTo(0,0);
  if(examTimer){ clearInterval(examTimer); examTimer = null; }
  if(h === "abschlusstest") renderExam();
  else if(ch) renderChapter(ch); else renderHome();
}
window.addEventListener("hashchange", route);

function starsHtml(n){ return [1,2,3].map(i => `<span class="star ${i<=n?"on":""}">★</span>`).join(""); }

function renderHome(){
  current = null;
  const total = CHAPTERS.reduce((s,c)=>s+3,0);
  const got = CHAPTERS.reduce((s,c)=>s+(chP(c.id).stars||0),0);
  app.innerHTML = `
  <header class="hero">
    <div class="hero-in">
      <div class="pill">Klasse 5 · Naturwissenschaften</div>
      <h1>NaWi-Lernwelt</h1><div class="topic">🐟 Thema: Die Fische</div>
      <p>Lerne, übe und teste dich in ${CHAPTERS.length} Kapiteln. Für jeden Test bekommst du bis zu drei Sterne.</p>
      <div class="total"><span>${got} von ${total} Sternen</span><div class="bar"><i style="width:${Math.round(got/total*100)}%"></i></div></div>
    </div>
  </header>
  <main class="grid" id="chapters"></main>
  <footer class="foot">Dein Fortschritt wird nur in diesem Browser gespeichert. <button class="link" id="reset">Fortschritt löschen</button></footer>`;
  const g = $("#chapters");
  CHAPTERS.forEach((c, i) => {
    const p = chP(c.id); const exDone = Object.keys(p.ex).length; const exAll = c.practice.length;
    const a = el("a", { class:"chcard", href:"#"+c.id, style:`--c:${c.color}` }, `
      <div class="chnum">${i+1}</div><div class="chemoji">${c.emoji}</div>
      <div class="chtxt"><b>${c.title}</b><span>${c.short}</span>
      <div class="chmeta"><span class="stars">${starsHtml(p.stars||0)}</span><span class="exc">${exDone}/${exAll} Übungen</span></div></div>`);
    g.appendChild(a);
  });
  const ex = examState(); const last = ex && ex.result;
  const card = el("a", { class:"examcard", href:"#abschlusstest" }, `<div class="chemoji">🎓</div><div class="chtxt"><b>Großer Abschlusstest</b><span>${EXAM_TASKS.length} Aufgaben · ${FINAL_EXAM.minutes} Minuten · mit Note</span>${last?`<div class="chmeta"><span class="exc">Letztes Ergebnis: ${esc(last.name)} – Note ${last.grade} (${last.points}/${last.max} Punkte)</span></div>`:(ex&&ex.start&&!ex.done?`<div class="chmeta"><span class="exc">⏳ Test läuft gerade</span></div>`:"")}</div>`);
  g.appendChild(card);
  $("#reset").onclick = () => { const b = $("#reset"); if(b.dataset.sure){ P = {}; save(); renderHome(); } else { b.dataset.sure = "1"; b.textContent = "Wirklich alles löschen? Nochmal tippen."; } };
}

function renderChapter(ch){
  current = ch;
  const idx = CHAPTERS.indexOf(ch);
  app.innerHTML = `
  <div class="chhead" style="--c:${ch.color}">
    <a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">${ch.emoji}</span><div><small>Kapitel ${idx+1}</small><h1>${ch.title}</h1></div></div>
    <nav class="tabs" role="tablist">
      <button data-tab="learn" class="on">📖 Lernen</button><button data-tab="practice">✏️ Üben</button><button data-tab="cards">🃏 Karten</button><button data-tab="test">🏆 Test</button>
    </nav>
  </div>
  <main class="content" id="tabc" style="--c:${ch.color}"></main>
  <div class="chnav">${idx>0?`<a href="#${CHAPTERS[idx-1].id}">← ${CHAPTERS[idx-1].title}</a>`:"<span></span>"}${idx<CHAPTERS.length-1?`<a href="#${CHAPTERS[idx+1].id}">${CHAPTERS[idx+1].title} →</a>`:""}</div>`;
  const tabs = app.querySelectorAll(".tabs button");
  tabs.forEach(b => b.onclick = () => { tabs.forEach(x=>x.classList.toggle("on", x===b)); showTab(ch, b.dataset.tab); });
  showTab(ch, "learn");
}

function showTab(ch, tab){
  const c = $("#tabc"); c.innerHTML = "";
  if(tab === "learn") renderLearn(ch, c);
  if(tab === "practice") renderPracticeList(ch, c);
  if(tab === "cards") renderCards(ch, c);
  if(tab === "test") renderTest(ch, c);
}

// ================= Lernen =================
function renderLearn(ch, c){
  c.innerHTML = `<article class="learn">${ch.learn}</article><div class="next"><button class="btn" id="toPractice">Weiter zum Üben ✏️</button></div>`;
  $("#toPractice").onclick = () => app.querySelector('.tabs [data-tab="practice"]').click();
  mountDiagrams(c);
}

// ================= Üben =================
function renderPracticeList(ch, c){
  const p = chP(ch.id);
  const list = el("div", { class:"exlist" });
  ch.practice.forEach((ex, i) => {
    const done = p.ex[ex.id];
    const b = el("button", { class:"exitem" + (done?" done":""), onclick:()=>openExercise(ch, ex, c) },
      `<span class="exn">${done?"✓":i+1}</span><span class="ext"><b>${ex.title}</b><small>${exKind(ex)}</small></span><span class="go">›</span>`);
    list.appendChild(b);
  });
  c.appendChild(list);
}
function exKind(ex){ if(ex.type==="label" && ex.mode==="write") return "Bild beschriften (schreiben)"; return ({ quiz:"Fragen – viele offene Antworten", sort:"Zuordnen", order:"Reihenfolge", label:"Bild beschriften", labelw:"Bild beschriften (schreiben)", pick:"Richtiges Wort wählen", write:"Schreibaufgabe" })[ex.type] || ""; }

function exShell(ch, ex, c){
  c.innerHTML = "";
  const top = el("div", { class:"exhead" }, `<button class="back2">← Alle Übungen</button><h2>${ex.title}</h2>`);
  top.querySelector("button").onclick = () => renderPracticeList(ch, (c.innerHTML="", c));
  c.appendChild(top);
  const body = el("div", { class:"exbody" }); c.appendChild(body);
  return body;
}
function finishBox(body, ch, ex, msg){
  markEx(ch.id, ex.id);
  const f = el("div", { class:"finish" }, `<div class="big">🎉</div><b>${msg||"Übung geschafft!"}</b>`);
  const again = el("button", { class:"btn ghost", onclick:()=>openExercise(ch, ex, $("#tabc")) }, "Nochmal");
  const back = el("button", { class:"btn", onclick:()=>renderPracticeList(ch, ($("#tabc").innerHTML="", $("#tabc"))) }, "Zur nächsten Übung");
  const row = el("div", { class:"row" }); row.append(again, back); f.appendChild(row);
  body.appendChild(f); f.scrollIntoView({ behavior:"smooth", block:"center" });
}

function openExercise(ch, ex, c){
  const body = exShell(ch, ex, c);
  ({ quiz:exQuiz, sort:exSort, order:exOrder, label:exLabel, pick:exPick, write:exWrite })[ex.type](ch, ex, body);
}

// ---------- Fragen (offen + Auswahl) ----------
function questionWidget(q, onDone){
  const w = el("div", { class:"q" });
  w.appendChild(el("div", { class:"qtext" }, esc(q.q)));
  if(q.t === "mc"){
    const opts = shuffle(q.opts.map((o,i)=>({o,i})));
    const box = el("div", { class:"opts" });
    opts.forEach(({o,i}) => {
      const b = el("button", { class:"opt" }, esc(o));
      b.onclick = () => {
        if(w.dataset.done) return; w.dataset.done = "1";
        const ok = i === q.a;
        b.classList.add(ok ? "ok" : "bad");
        if(!ok) box.querySelectorAll(".opt")[opts.findIndex(x=>x.i===q.a)].classList.add("ok");
        w.appendChild(el("div", { class:"fb " + (ok?"ok":"bad") }, ok ? "Richtig! 👍" : "Nicht ganz – die richtige Antwort ist grün markiert."));
        onDone(ok);
      };
      box.appendChild(b);
    });
    w.appendChild(box);
  } else {
    const ta = el("textarea", { rows:"2", placeholder:"Deine Antwort …", class:"ans" });
    const btn = el("button", { class:"btn small" }, "Antwort prüfen");
    w.append(ta, btn);
    btn.onclick = () => {
      if(w.dataset.done) return;
      if(!ta.value.trim()){ ta.focus(); ta.classList.add("shake"); setTimeout(()=>ta.classList.remove("shake"), 400); return; }
      w.dataset.done = "1"; ta.readOnly = true; btn.remove();
      if(checkOpen(q, ta.value)){
        w.appendChild(el("div", { class:"fb ok" }, `Richtig! 👍<div class="muster"><small>Musterlösung:</small> ${esc(q.muster)}</div>`));
        onDone(true);
      } else {
        const fb = el("div", { class:"fb maybe" }, `<div class="muster"><small>Vergleiche mit der Musterlösung:</small> ${esc(q.muster)}</div><div class="self">Hast du das Gleiche gemeint?</div>`);
        const row = el("div", { class:"row" });
        const yes = el("button", { class:"btn small ghost" }, "✅ Ja, stimmt");
        const no = el("button", { class:"btn small ghost" }, "❌ Nein, noch nicht");
        yes.onclick = () => { row.remove(); fb.className = "fb ok"; fb.insertAdjacentHTML("afterbegin","Gut gemacht! 👍"); onDone(true); };
        no.onclick = () => { row.remove(); fb.className = "fb bad"; fb.insertAdjacentHTML("afterbegin","Merk dir die Musterlösung. 💪"); onDone(false); };
        row.append(yes, no); fb.appendChild(row); w.appendChild(fb);
      }
    };
  }
  return w;
}
function exQuiz(ch, ex, body){
  const qs = shuffle(ex.questions);
  if(ex.note) body.appendChild(el("p", { class:"note" }, ex.note));
  let i = 0, right = 0;
  const holder = el("div"); body.appendChild(holder);
  const prog = el("div", { class:"prog" }); body.insertBefore(prog, holder);
  const next = () => {
    prog.textContent = `Frage ${Math.min(i+1, qs.length)} von ${qs.length}`;
    if(i >= qs.length){ finishBox(body, ch, ex, `${right} von ${qs.length} richtig!`); return; }
    const w = questionWidget(qs[i], ok => {
      if(ok) right++;
      const b = el("button", { class:"btn" }, i+1 < qs.length ? "Nächste Frage →" : "Fertig");
      b.onclick = () => { b.remove(); i++; next(); };
      w.appendChild(b);
    });
    holder.appendChild(w); w.scrollIntoView({ behavior:"smooth", block:"start" });
    const t = w.querySelector("textarea"); if(t) setTimeout(()=>t.focus({preventScroll:true}), 300);
  };
  next();
}

// ---------- Zuordnen ----------
function exSort(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const pool = el("div", { class:"chips" });
  const cats = el("div", { class:"cats n" + ex.cats.length });
  let sel = null, left = ex.items.length, errors = 0;
  const catEls = {};
  ex.cats.forEach(([k, label]) => {
    const ce = el("div", { class:"cat" }, `<div class="cath">${label}</div><div class="catb"></div>`);
    ce.onclick = () => {
      if(!sel) { ce.classList.add("nudge"); setTimeout(()=>ce.classList.remove("nudge"),300); return; }
      if(sel.dataset.cat === k){
        sel.classList.remove("sel"); sel.classList.add("placed"); ce.querySelector(".catb").appendChild(sel); sel.onclick = null; sel = null; left--;
        if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig zugeordnet – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`);
      } else { errors++; sel.classList.add("wrong"); const s = sel; setTimeout(()=>s.classList.remove("wrong"), 500); }
    };
    catEls[k] = ce; cats.appendChild(ce);
  });
  shuffle(ex.items).forEach(([t, k]) => {
    const chip = el("button", { class:"chip" }, esc(t)); chip.dataset.cat = k;
    chip.onclick = () => { if(sel) sel.classList.remove("sel"); sel = chip === sel ? null : chip; if(sel) sel.classList.add("sel"); };
    pool.appendChild(chip);
  });
  body.append(pool, cats);
}

// ---------- Reihenfolge ----------
function exOrder(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  const pool = el("div", { class:"chips" });
  const list = el("ol", { class:"olist" });
  let n = 0, errors = 0;
  shuffle(ex.items).forEach(t => {
    const chip = el("button", { class:"chip" }, esc(t));
    chip.onclick = () => {
      if(t === ex.items[n]){ chip.remove(); list.appendChild(el("li", {}, esc(t))); n++;
        if(n === ex.items.length) finishBox(body, ch, ex, errors===0 ? "Perfekte Reihenfolge!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`); }
      else { errors++; chip.classList.add("wrong"); setTimeout(()=>chip.classList.remove("wrong"), 500); }
    };
    pool.appendChild(chip);
  });
  body.append(pool, list);
}

// ---------- Zeichnungen in Lerntexten ----------
function mountDiagrams(root){
  root.querySelectorAll("[data-d]").forEach(e => { e.innerHTML = diagramSvg(e.dataset.d, e.dataset.mode || "names", { state:e.dataset.state, items: e.dataset.items ? e.dataset.items.split(",") : null }); });
  root.querySelectorAll("[data-w]").forEach(e => ({ bladder:wBladder, breath:wBreath })[e.dataset.w](e));
}
function wBreath(host){
  host.innerHTML = `<div class="dg" id="brSvg"></div><div class="row center"><button class="btn" data-s="in">1 · Einströmen</button><button class="btn ghost" data-s="out">2 · Ausstoßen</button></div><div class="fb brcap"></div>`;
  const caps = { in:"<b>Einströmen:</b> Das Maul ist <b>offen</b>, die Kiemendeckel sind <b>geschlossen</b>. Sauerstoffreiches Wasser (rot) strömt durch die Mundhöhle <b>in die Kiemen</b>.",
                 out:"<b>Ausstoßen:</b> Das Maul ist <b>geschlossen</b>, die Kiemendeckel sind <b>geöffnet</b>. Sauerstoffarmes Wasser (blau) strömt <b>aus den Kiemen</b> wieder hinaus." };
  const set = st => { $("#brSvg", host).innerHTML = diagramSvg("gills", "plain", { state:st }); const cap = $(".brcap", host); cap.innerHTML = caps[st]; cap.className = "fb brcap " + (st==="in"?"red":"blue");
    host.querySelectorAll("[data-s]").forEach(b => b.className = "btn" + (b.dataset.s===st ? "" : " ghost")); };
  host.querySelectorAll("[data-s]").forEach(b => b.onclick = () => set(b.dataset.s));
  set("in");
}
function wBladder(host){
  const Y = [300, 190, 80], S = [0.45, 0.85, 1.3];
  let lvl = 1;
  host.innerHTML = `<div class="dg tank"><svg class="diag" viewBox="0 0 600 420"><defs><linearGradient id="wgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeaf3"/><stop offset="1" stop-color="#5d9ec0"/></linearGradient></defs>
    <rect width="600" height="420" rx="18" fill="url(#wgr)"/>
    <path d="M0,390 Q80,366 160,388 T320,386 T480,388 T600,382 L600,420 L0,420 Z" fill="#d9c79f"/>
    <path d="M70,390 C60,350 80,330 70,300 M80,390 C95,355 85,335 100,310 M520,388 C510,345 530,330 520,296 M532,388 C545,350 538,330 552,312" stroke="#4f8a5a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <text x="300" y="24" text-anchor="middle" class="d-small">Wasseroberfläche</text><text x="300" y="410" text-anchor="middle" class="d-small">Grund des Gewässers</text>
    <g class="bfish">${miniFish(300, 0, 0.62, false, { bladder:1, spots:true })}</g></svg></div>
    <div class="row center"><button class="btn" data-a="1">⬆ Gas hinein</button><button class="btn ghost" data-a="0">= Gasmenge gleich</button><button class="btn" data-a="-1">⬇ Gas hinaus</button></div>
    <div class="fb maybe bstat">Probiere es aus: Tippe auf einen Knopf.</div>`;
  const g = $(".bfish", host), bl = $(".bladder", host), st = $(".bstat", host);
  const draw = () => { g.style.transform = `translate(0px, ${Y[lvl]}px)`; bl.style.transform = `scale(${S[lvl]})`; };
  draw();
  host.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
    const a = +b.dataset.a;
    if(a === 0){ st.className = "fb ok bstat"; st.innerHTML = "Die Gasmenge bleibt <b>gleich</b>. Der Fisch <b>schwebt</b> in seiner Wassertiefe."; return; }
    if(lvl + a > 2){ st.className = "fb maybe bstat"; st.innerHTML = "Der Fisch ist schon ganz oben. Lass erst wieder Gas hinaus."; return; }
    if(lvl + a < 0){ st.className = "fb maybe bstat"; st.innerHTML = "Der Fisch ist schon unten am Grund. Fülle die Schwimmblase wieder mit Gas."; return; }
    lvl += a; draw();
    st.className = "fb ok bstat";
    st.innerHTML = a > 0 ? "Gas gelangt über das Blut in die Schwimmblase. Sie wird <b>größer</b> – der Fisch bekommt Auftrieb und <b>steigt</b>."
                         : "Die Schwimmblase gibt Gas an das Blut ab. Sie wird <b>kleiner</b> – der Fisch <b>sinkt</b>.";
  });
}

// ---------- Bild beschriften ----------
function labelItems(t){ const d = DIAGRAMS[t.diagram]; return t.items ? t.items.map(id => d.items.find(x => x.id === id)) : d.items; }
function labelSvg(t){ const d = DIAGRAMS[t.diagram]; return `<svg class="diag" viewBox="${d.vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(t.state)}${markerSvg(labelItems(t), "numbers")}</svg>`; }
function exLabel(ch, ex, body){
  const items = labelItems(ex);
  body.appendChild(el("p", { class:"note" }, ex.prompt || (ex.mode==="write" ? "Schreibe zu jeder Nummer den richtigen Begriff." : "Tippe unten einen Begriff an und dann die passende Nummer im Bild.")));
  const wrap = el("div", { class:"dg" }, labelSvg(ex)); body.appendChild(wrap);
  if(ex.mode === "write"){
    const form = el("div", { class:"lblform" });
    const inputs = items.map((it, i) => { const row = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", autocapitalize:"words", spellcheck:"false", placeholder:"…" }); row.appendChild(inp); form.appendChild(row); return inp; });
    const btn = el("button", { class:"btn" }, "Prüfen"), sol = el("button", { class:"btn ghost" }, "Lösung zeigen");
    const row = el("div", { class:"row" }); row.append(btn, sol);
    const fb = el("div", { class:"fb hidden" });
    body.append(form, row, fb);
    btn.onclick = () => {
      let right = 0;
      items.forEach((it, i) => { const ok = checkOpen({ keys:[it.keys] }, inputs[i].value); inputs[i].parentNode.classList.toggle("ok", ok); inputs[i].parentNode.classList.toggle("bad", !ok && inputs[i].value.trim()!==""); if(ok) right++; });
      fb.classList.remove("hidden");
      if(right === items.length){ fb.className = "fb ok"; fb.textContent = "Alles richtig beschriftet! 🐟"; btn.remove(); sol.remove(); finishBox(body, ch, ex, "Bild komplett beschriftet!"); }
      else { fb.className = "fb maybe"; fb.textContent = `${right} von ${items.length} richtig. Die grünen stimmen schon – versuch die anderen nochmal.`; }
    };
    sol.onclick = () => { items.forEach((it,i)=>{ const p = inputs[i].parentNode; if(!p.classList.contains("ok")){ p.classList.add("shown"); inputs[i].value = it.name; inputs[i].readOnly = true; } }); fb.classList.remove("hidden"); fb.className="fb maybe"; fb.textContent = "Schau dir die Lösung genau an und probiere die Übung später noch einmal."; };
    return;
  }
  const chips = el("div", { class:"chips center" }); body.appendChild(chips);
  let sel = null, left = items.length, errors = 0;
  shuffle(items.map((it,i)=>i)).forEach(i => { const c = el("button", { class:"chip" }, esc(items[i].name)); c.dataset.i = i; c.onclick = () => { if(sel) sel.classList.remove("sel"); sel = c === sel ? null : c; if(sel) sel.classList.add("sel"); }; chips.appendChild(c); });
  wrap.querySelectorAll(".d-mark").forEach(m => m.addEventListener("click", () => {
    if(m.classList.contains("filled")) return;
    if(!sel){ chips.classList.add("nudge"); setTimeout(()=>chips.classList.remove("nudge"), 300); return; }
    if(sel.dataset.i === m.dataset.i){
      m.classList.add("filled"); m.querySelector(".d-name").textContent = items[+m.dataset.i].name; m.parentNode.appendChild(m);
      sel.remove(); sel = null; left--;
      if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`);
    } else { errors++; m.classList.add("wrong"); setTimeout(()=>m.classList.remove("wrong"), 500); }
  }));
}

// ---------- Richtiges Wort wählen (Durchstreichen / Lückentext) ----------
function pickParse(lines){
  return lines.map(ln => { const parts = []; let last = 0;
    ln.replace(/\{([^}]+)\}/g, (m, inner, pos) => { parts.push({ txt: ln.slice(last, pos) }); const o = inner.split("|"); parts.push({ gap:true, opts:o.map(x=>x.replace(/^\*/,"")), right:o.findIndex(x=>x.startsWith("*")) }); last = pos + m.length; return m; });
    parts.push({ txt: ln.slice(last) }); return parts; });
}
function pickGaps(t){ return pickParse(t.lines).flat().filter(p => p.gap); }
function pickNode(t, onPick){
  const box = el("div", { class:"pickbox" }); let gi = 0;
  pickParse(t.lines).forEach(parts => {
    const p = el("p", { class:"pickline" });
    parts.forEach(pt => {
      if(!pt.gap){ p.appendChild(document.createTextNode(pt.txt)); return; }
      const g = el("span", { class:"pickg" }); const myIndex = gi++;
      pt.opts.forEach((o, k) => { if(k) g.appendChild(el("span", { class:"pksep" }, "/")); const b = el("button", { class:"pk" }, esc(o)); b.onclick = () => onPick(myIndex, k, b, g, pt); g.appendChild(b); });
      p.appendChild(g);
    });
    box.appendChild(p);
  });
  return box;
}
function exPick(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, ex.prompt));
  if(ex.diagram) body.appendChild(el("div", { class:"dg" }, diagramSvg(ex.diagram, ex.dmode || "names", { state:ex.state })));
  let left = pickGaps(ex).length, errors = 0;
  body.appendChild(pickNode(ex, (gi, k, b, g, pt) => {
    if(g.dataset.done) return;
    if(k === pt.right){ g.dataset.done = "1"; g.querySelectorAll(".pk").forEach((x, j) => x.classList.add(j === k ? "ok" : "struck")); left--;
      if(left === 0) finishBox(body, ch, ex, errors===0 ? "Alles richtig – ohne Fehler!" : `Geschafft! (${errors} Fehlversuch${errors===1?"":"e"})`); }
    else { errors++; b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"), 500); }
  }));
}

// ---------- Schreibaufgabe ----------
function exWrite(ch, ex, body){
  const p = chP(ch.id);
  body.appendChild(el("p", { class:"note" }, esc(ex.prompt)));
  if(ex.keywords) body.appendChild(el("div", { class:"kw" }, ex.keywords.map(k=>`<span>${esc(k)}</span>`).join("")));
  const ta = el("textarea", { rows:"8", class:"ans big", placeholder:"Schreibe hier deinen Text …" }); ta.value = p.notes[ex.id] || "";
  ta.oninput = () => { p.notes[ex.id] = ta.value; save(); };
  const btn = el("button", { class:"btn" }, "Fertig – Musterlösung zeigen");
  body.append(ta, btn);
  btn.onclick = () => {
    if(ta.value.trim().split(/\s+/).length < 8){ body.appendChild(el("div", { class:"fb bad" }, "Schreib noch ein bisschen mehr – mindestens zwei, drei Sätze. ✍️")); return; }
    btn.remove();
    const used = ex.keywords ? ex.keywords.filter(k => { const parts = norm(k).split(/[ ,]+/).filter(w=>w.length>=5); return parts.some(w => findAlt(norm(ta.value), w) >= 0); }).length : null;
    body.appendChild(el("div", { class:"fb maybe" }, `${used!==null?`Du hast <b>${used} von ${ex.keywords.length}</b> Stichwörtern verwendet.<br>`:""}<div class="muster"><small>So könnte ein Text aussehen:</small> ${esc(ex.muster)}</div><div class="self">Vergleiche: Fehlt in deinem Text etwas Wichtiges? Dann ergänze es. Dein Text bleibt gespeichert.</div>`));
    finishBox(body, ch, ex, "Schreibaufgabe erledigt!");
  };
}

// ================= Lernkarten =================
function renderCards(ch, c){
  let deck = shuffle(ch.cards.map((x,i)=>i)); let k = 0, known = 0;
  const wrap = el("div", { class:"fcwrap" });
  c.appendChild(el("p", { class:"note" }, "Lies den Begriff, überlege die Erklärung und tippe dann auf die Karte zum Umdrehen."));
  c.appendChild(wrap);
  function show(){
    wrap.innerHTML = "";
    if(k >= deck.length){
      wrap.appendChild(el("div", { class:"finish" }, `<div class="big">🃏</div><b>Runde fertig! ${known} von ${deck.length} gewusst.</b>`));
      const b = el("button", { class:"btn" }, "Neue Runde"); b.onclick = () => { deck = shuffle(deck); k = 0; known = 0; show(); }; wrap.querySelector(".finish").appendChild(b); return;
    }
    const [front, back] = ch.cards[deck[k]];
    wrap.appendChild(el("div", { class:"fcprog" }, `Karte ${k+1} von ${deck.length}`));
    const card = el("button", { class:"fc" }, `<div class="fc-in"><div class="fc-f"><span>${esc(front)}</span><small>antippen zum Umdrehen</small></div><div class="fc-b"><b>${esc(front)}</b><span>${esc(back)}</span></div></div>`);
    const row = el("div", { class:"row hidden" });
    const no = el("button", { class:"btn ghost" }, "🔁 Nochmal üben"); const yes = el("button", { class:"btn" }, "✅ Gewusst");
    no.onclick = () => { deck.push(deck[k]); k++; show(); };
    yes.onclick = () => { known++; k++; show(); };
    row.append(no, yes);
    card.onclick = () => { card.classList.toggle("flip"); row.classList.remove("hidden"); };
    wrap.append(card, row);
  }
  show();
}

// ================= Test =================
function renderTest(ch, c){
  const p = chP(ch.id);
  const intro = el("div", { class:"testintro" }, `<div class="big">🏆</div><h2>Abschlusstest: ${ch.title}</h2>
    <p>${ch.test.length} Fragen – die Hälfte beantwortest du mit eigenen Worten, die andere Hälfte durch Auswählen. Ab ${Math.ceil(ch.test.length/2)+1} richtigen Antworten gibt es Sterne.</p>
    <div class="stars big">${starsHtml(p.stars||0)}</div><p class="small">${p.stars?"Dein bisher bestes Ergebnis.":"Noch kein Ergebnis."}</p>`);
  const b = el("button", { class:"btn" }, "Test starten"); intro.appendChild(b); c.appendChild(intro);
  b.onclick = () => {
    c.innerHTML = "";
    const qs = shuffle(ch.test); let i = 0, right = 0;
    const prog = el("div", { class:"prog" }); const holder = el("div"); c.append(prog, holder);
    const next = () => {
      if(i >= qs.length){
        const n = qs.length; const stars = right >= n ? 3 : right >= n-2 ? 2 : right >= Math.ceil(n/2)+1 ? 1 : 0;
        if(stars > (p.stars||0)){ p.stars = stars; save(); }
        prog.textContent = "";
        const r = el("div", { class:"finish" }, `<div class="big">${stars===3?"🥇":stars===2?"🥈":stars===1?"🥉":"💪"}</div><b>${right} von ${n} richtig</b><div class="stars big">${starsHtml(stars)}</div><p>${stars===3?"Super! Du bist Expertin bzw. Experte für dieses Thema.":stars>0?"Gut gemacht! Mit den Lernkarten schaffst du noch mehr.":"Schau dir das Kapitel noch einmal an und versuche es dann erneut."}</p>`);
        const row = el("div", { class:"row" });
        const again = el("button", { class:"btn ghost" }, "Test wiederholen"); again.onclick = () => { c.innerHTML=""; renderTest(ch, c); };
        const home = el("a", { class:"btn", href:"#" }, "Zur Übersicht");
        row.append(again, home); r.appendChild(row); c.appendChild(r); r.scrollIntoView({ behavior:"smooth" });
        return;
      }
      prog.textContent = `Frage ${i+1} von ${qs.length}`;
      const w = questionWidget(qs[i], ok => {
        if(ok) right++;
        const nb = el("button", { class:"btn" }, i+1 < qs.length ? "Nächste Frage →" : "Ergebnis anzeigen");
        nb.onclick = () => { nb.remove(); i++; next(); };
        w.appendChild(nb);
      });
      holder.appendChild(w); w.scrollIntoView({ behavior:"smooth", block:"start" });
    };
    next();
  };
}

// ================= GROSSER ABSCHLUSSTEST =================
const EXAM_KEY = "nawi-fische-abschlusstest-v1";
var examTimer = null;
const EXAM_TASKS = [];
FINAL_EXAM.sections.forEach((sec, si) => sec.tasks.forEach((t, ti) => EXAM_TASKS.push(Object.assign({ sec: si, id: "s"+si+"t"+ti }, t))));
const EXAM_MAX = EXAM_TASKS.reduce((s,t)=>s+t.pts, 0);
function newOrder(){ const o = []; FINAL_EXAM.sections.forEach((sec, si) => { const idx = EXAM_TASKS.map((t,k)=>k).filter(k => EXAM_TASKS[k].sec === si); shuffle(idx).forEach(k => o.push(k)); }); return o; }
function seq(S){ return (S.order && S.order.length === EXAM_TASKS.length ? S.order : EXAM_TASKS.map((t,k)=>k)).map(k => EXAM_TASKS[k]); }

function examState(){ try { return JSON.parse(localStorage.getItem(EXAM_KEY) || "null"); } catch(e) { return window.__examMem || null; } }
function examSave(S){ window.__examMem = S; try { localStorage.setItem(EXAM_KEY, JSON.stringify(S)); } catch(e) {} }
function examLoad(){ const s = examState(); return s || window.__examMem || null; }

function gradeFor(points, max){
  const pct = max ? points / max * 100 : 0;
  for(const [min, g, word] of FINAL_EXAM.grades) if(pct >= min - 1e-9) return { grade:g, word, pct };
  return { grade:6, word:"ungenügend", pct };
}
function pointsTable(){
  const g = FINAL_EXAM.grades;
  return g.map(([min, n, w], i) => {
    const lo = Math.ceil(EXAM_MAX * min / 100 - 1e-9);
    const hi = i === 0 ? EXAM_MAX : Math.ceil(EXAM_MAX * g[i-1][0] / 100 - 1e-9) - 1;
    return `<tr><td><b>${n}</b> – ${w}</td><td>${i===0?"ab ":""}${min} %${i===0?"":` – ${g[i-1][0]-1} %`}</td><td>${lo}–${hi}</td></tr>`;
  }).join("");
}

// ---------- Bewertung ----------
function scoreTask(t, v){
  if(v == null) return 0;
  if(t.t === "mc") return v === t.a ? t.pts : 0;
  if(t.t === "open"){
    const ans = norm(v); if(!ans) return 0;
    if(t.min){
      const pool = t.pool || t.keys[0]; const hits = new Set();
      pool.forEach(a => { if(findAlt(ans, a) >= 0) hits.add(norm(a)); });
      return Math.floor(Math.min(hits.size, t.min) * t.pts / t.min);
    }
    let m = 0; t.keys.forEach(g => { if(g.some(a => findAlt(ans, a) >= 0)) m++; });
    return Math.floor(m * t.pts / t.keys.length + 1e-9);
  }
  if(t.t === "sort"){ let c = 0; t.items.forEach(([txt, k], i) => { if(v[i] === k) c++; }); return Math.floor(c * t.pts / t.items.length + 1e-9); }
  if(t.t === "order"){ let c = 0; t.items.forEach((x, i) => { if(v[i] === x) c++; }); return Math.floor(c * t.pts / t.items.length + 1e-9); }
  if(t.t === "label"){ const its = labelItems(t); let c = 0; its.forEach((it, i) => { if(checkOpen({ keys:[it.keys] }, v[i] || "")) c++; }); return Math.floor(c * t.pts / its.length + 1e-9); }
  if(t.t === "pick"){ const g = pickGaps(t); let c = 0; g.forEach((x, i) => { if(v[i] === x.right) c++; }); return Math.floor(c * t.pts / g.length + 1e-9); }
  return 0;
}
function answerText(t, v){
  if(v == null) return "<i>keine Antwort</i>";
  if(t.t === "mc") return esc(t.opts[v]);
  if(t.t === "open") return esc(v);
  if(t.t === "sort") return t.items.map(([x], i) => `${esc(x)} → ${esc((t.cats.find(c=>c[0]===v[i])||["","?"])[1])}`).join("<br>");
  if(t.t === "order") return v.map(esc).join(" → ");
  if(t.t === "label") return labelItems(t).map((it, i) => `${i+1}: ${esc(v[i] || "–")}`).join("<br>");
  if(t.t === "pick") return pickGaps(t).map((x, i) => esc(x.opts[v[i]] || "–")).join(" · ");
  return "";
}
function solutionText(t){
  if(t.t === "mc") return esc(t.opts[t.a]);
  if(t.t === "open") return esc(t.muster);
  if(t.t === "sort") return t.items.map(([x, k]) => `${esc(x)} → ${esc(t.cats.find(c=>c[0]===k)[1])}`).join("<br>");
  if(t.t === "order") return t.items.map(esc).join(" → ");
  if(t.t === "label") return labelItems(t).map((it, i) => `${i+1}: ${esc(it.name)}`).join("<br>");
  if(t.t === "pick") return pickGaps(t).map(x => esc(x.opts[x.right])).join(" · ");
  return "";
}

// ---------- Ablauf ----------
function renderExam(){
  const S = examLoad();
  if(S && S.done) return renderExamResult(S);
  if(S && S.start) return renderExamRun(S);
  renderExamIntro();
}
function renderExamIntro(){
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b"><a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">🎓</span><div><small>Klassenarbeit</small><h1>Großer Abschlusstest</h1></div></div></div>
  <main class="content" style="--c:#2f7fb8">
    <div class="examintro">
      <p>In diesem Test zeigst du, was du gelernt hast. Er funktioniert wie eine richtige Klassenarbeit. Themen: ${FINAL_EXAM.sections.map(s=>s.title).join(", ")}.</p>
      <ul class="rules">
        <li>⏱️ Du hast <b>${FINAL_EXAM.minutes} Minuten</b> Zeit. Danach wird der Test automatisch abgegeben.</li>
        <li>📝 <b>${EXAM_TASKS.length} Aufgaben</b> mit insgesamt <b>${EXAM_MAX} Punkten</b> – viele davon beantwortest du mit eigenen Worten.</li>
        <li>🔒 Jede Antwort musst du <b>bestätigen</b>. Eine bestätigte Antwort kann <b>nicht mehr geändert</b> werden. Überlege also gut!</li>
        <li>↔️ Du darfst Aufgaben überspringen und später wiederkommen. Nicht bestätigte Antworten zählen nicht.</li>
        <li>🏅 Am Ende bekommst du deine Punkte und die Note, die es dafür in der Schule gäbe.</li>
      </ul>
      <details class="key"><summary>Notenschlüssel ansehen</summary><table class="tbl"><tr><th>Note</th><th>Prozent</th><th>Punkte</th></tr>${pointsTable()}</table></details>
      <label class="namefield"><span>Dein Name</span><input id="exName" type="text" autocomplete="off" autocapitalize="words" maxlength="40" placeholder="Vor- und Nachname"></label>
      <div class="fb bad hidden" id="nameErr">Bitte trage zuerst deinen Namen ein.</div>
      <button class="btn" id="exStart">Test starten</button>
    </div>
  </main>`;
  $("#exStart").onclick = () => {
    const name = $("#exName").value.trim();
    if(name.length < 2){ $("#nameErr").classList.remove("hidden"); $("#exName").focus(); return; }
    const S = { name, start: Date.now(), answers:{}, cur:0, done:false, order: newOrder() };
    examSave(S); renderExamRun(S);
  };
}
function timeLeft(S){ return Math.max(0, S.start + FINAL_EXAM.minutes*60000 - Date.now()); }
function fmt(ms){ const s = Math.ceil(ms/1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }

function renderExamRun(S){
  if(timeLeft(S) <= 0) return finishExam(S, true);
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b">
    <div class="exbar"><span class="exname">👤 ${esc(S.name)}</span><span class="extimer" id="exTimer">⏱️ ${fmt(timeLeft(S))}</span></div>
    <div class="exnav" id="exNav"></div>
  </div>
  <main class="content" style="--c:#2f7fb8" id="exMain"></main>`;
  if(examTimer) clearInterval(examTimer);
  examTimer = setInterval(() => {
    const t = $("#exTimer"); if(!t){ clearInterval(examTimer); examTimer = null; return; }
    const left = timeLeft(S); t.textContent = "⏱️ " + fmt(left); t.classList.toggle("warn", left < 5*60000);
    if(left <= 0){ clearInterval(examTimer); examTimer = null; finishExam(S, true); }
  }, 1000);
  showExamTask(S, S.cur || 0);
}
function renderExamNav(S, cur){
  const nav = $("#exNav"); nav.innerHTML = "";
  seq(S).forEach((t, i) => {
    const b = el("button", { class:"exdot" + (S.answers[t.id] ? " done" : "") + (i===cur ? " cur" : ""), "aria-label":"Aufgabe "+(i+1) }, String(i+1));
    b.onclick = () => showExamTask(S, i);
    nav.appendChild(b);
  });
  const sub = el("button", { class:"exdot submit" }, "Abgeben");
  sub.onclick = () => showSubmit(S);
  nav.appendChild(sub);
  const c = nav.querySelector(".cur"); if(c) c.scrollIntoView({ inline:"center", block:"nearest" });
}
function showExamTask(S, i){
  S.cur = i; examSave(S);
  renderExamNav(S, i);
  const T = seq(S); const t = T[i], sec = FINAL_EXAM.sections[t.sec];
  const main = $("#exMain"); main.innerHTML = "";
  window.scrollTo(0,0);
  const locked = !!S.answers[t.id];
  const box = el("div", { class:"q extask" + (locked ? " locked" : "") });
  box.appendChild(el("div", { class:"exsec" }, `${sec.emoji} ${esc(sec.title)} · Aufgabe ${i+1} von ${EXAM_TASKS.length} · <b>${t.pts} ${t.pts===1?"Punkt":"Punkte"}</b>`));
  box.appendChild(el("div", { class:"qtext" }, esc(t.q)));
  const w = examWidget(t, locked ? S.answers[t.id].v : undefined, locked);
  box.appendChild(w.node);
  const msg = el("div", { class:"fb hidden" });
  box.appendChild(msg);
  const row = el("div", { class:"row exrow" });
  if(locked){
    box.appendChild(el("div", { class:"lockinfo" }, "🔒 Antwort bestätigt – sie kann nicht mehr geändert werden."));
  } else {
    const conf = el("button", { class:"btn" }, "✔ Antwort bestätigen");
    conf.onclick = () => {
      const v = w.value();
      if(v == null){ msg.className = "fb bad"; msg.textContent = w.emptyMsg || "Du hast noch nichts beantwortet."; return; }
      S.answers[t.id] = { v, at: Date.now() }; examSave(S);
      const nextOpen = T.findIndex((x, k) => k > i && !S.answers[x.id]);
      const anyOpen = T.findIndex(x => !S.answers[x.id]);
      if(nextOpen >= 0) showExamTask(S, nextOpen); else if(anyOpen >= 0) showExamTask(S, anyOpen); else showSubmit(S);
    };
    row.appendChild(conf);
  }
  const prev = el("button", { class:"btn ghost" }, "← Zurück"); prev.disabled = i === 0; prev.onclick = () => showExamTask(S, i-1);
  const next = el("button", { class:"btn ghost" }, i < EXAM_TASKS.length-1 ? (locked ? "Weiter →" : "Überspringen →") : "Zur Abgabe →");
  next.onclick = () => i < EXAM_TASKS.length-1 ? showExamTask(S, i+1) : showSubmit(S);
  row.append(prev, next);
  box.appendChild(row);
  main.appendChild(box);
}
function showSubmit(S){
  renderExamNav(S, -1);
  const open = EXAM_TASKS.filter(t => !S.answers[t.id]).length;
  const main = $("#exMain");
  main.innerHTML = `<div class="q extask"><div class="qtext">Test abgeben?</div>
    <p>${open === 0 ? "Du hast alle Aufgaben beantwortet. 👍" : `Noch <b>${open}</b> Aufgabe${open===1?" ist":"n sind"} nicht bestätigt. Diese zählen dann <b>0 Punkte</b>.`}</p>
    <p>Nach dem Abgeben kannst du nichts mehr ändern.</p></div>`;
  const row = el("div", { class:"row" });
  if(open){ const back = el("button", { class:"btn ghost" }, "Zurück zu offenen Aufgaben"); back.onclick = () => showExamTask(S, seq(S).findIndex(t => !S.answers[t.id])); row.appendChild(back); }
  const sub = el("button", { class:"btn" }, "Endgültig abgeben"); sub.onclick = () => finishExam(S, false);
  row.appendChild(sub); main.querySelector(".extask").appendChild(row);
}
function finishExam(S, timeout){
  if(examTimer){ clearInterval(examTimer); examTimer = null; }
  S.done = true; S.end = Math.min(Date.now(), S.start + FINAL_EXAM.minutes*60000); S.timeout = timeout;
  S.scores = {}; EXAM_TASKS.forEach(t => { S.scores[t.id] = S.answers[t.id] ? scoreTask(t, S.answers[t.id].v) : 0; });
  S.adjust = {};
  examResult(S); examSave(S);
  renderExamResult(S);
}
function examResult(S){
  if(S.done){ S.scores = {}; EXAM_TASKS.forEach(t => { S.scores[t.id] = S.answers[t.id] ? scoreTask(t, S.answers[t.id].v) : 0; }); }
  const pts = EXAM_TASKS.reduce((s, t) => s + Math.max(0, Math.min(t.pts, (S.scores[t.id]||0) + ((S.adjust||{})[t.id]||0))), 0);
  const g = gradeFor(pts, EXAM_MAX);
  S.result = { name:S.name, points:pts, max:EXAM_MAX, grade:g.grade, word:g.word, pct:Math.round(g.pct) };
  return S.result;
}
function renderExamResult(S){
  const r = examResult(S);
  const mins = Math.max(1, Math.round((S.end - S.start)/60000));
  const d = new Date(S.start);
  const secRows = FINAL_EXAM.sections.map((sec, si) => {
    const ts = EXAM_TASKS.filter(t => t.sec === si);
    const got = ts.reduce((s,t)=>s+Math.max(0,Math.min(t.pts,(S.scores[t.id]||0)+((S.adjust||{})[t.id]||0))),0), max = ts.reduce((s,t)=>s+t.pts,0);
    return `<tr><td>${sec.emoji} ${esc(sec.title)}</td><td>${got} / ${max}</td><td><div class="minibar"><i style="width:${Math.round(got/max*100)}%"></i></div></td></tr>`;
  }).join("");
  app.innerHTML = `
  <div class="chhead exam-head" style="--c:#25232b"><a class="back" href="#">← Übersicht</a>
    <div class="chtitle"><span class="chemoji">🎓</span><div><small>Ergebnis</small><h1>Großer Abschlusstest</h1></div></div></div>
  <main class="content" style="--c:#2f7fb8">
    <div class="examresult">
      <div class="resname">${esc(S.name)}</div>
      <div class="resdate">${d.toLocaleDateString("de-DE")} · Bearbeitungszeit: ${mins} Min.${S.timeout?" · Zeit abgelaufen":""}</div>
      <div class="gradebig g${r.grade}"><span>${r.grade}</span><small>${r.word}</small></div>
      <div class="respts"><b>${r.points}</b> von ${r.max} Punkten (${r.pct} %)</div>
    </div>
    <h3>Punkte nach Themen</h3>
    <table class="tbl">${secRows}</table>
    <details class="key"><summary>Notenschlüssel</summary><table class="tbl"><tr><th>Note</th><th>Prozent</th><th>Punkte</th></tr>${pointsTable()}</table></details>
    <h3>Alle Aufgaben mit Lösungen</h3>
    <label class="adjtoggle"><input type="checkbox" id="adjOn"> Korrektur durch Lehrkraft oder Eltern: Punkte bei offenen Antworten anpassen</label>
    <div id="review"></div>
    <div class="row" style="margin-top:16px"><button class="btn ghost" id="exNew">Neuen Versuch starten</button><a class="btn" href="#">Zur Übersicht</a></div>
  </main>`;
  const rev = $("#review");
  const drawReview = () => {
    const adj = $("#adjOn").checked;
    rev.innerHTML = "";
    seq(S).forEach((t, i) => {
      const base = S.scores[t.id] || 0, delta = (S.adjust||{})[t.id] || 0, got = Math.max(0, Math.min(t.pts, base + delta));
      const cls = got === t.pts ? "ok" : got > 0 ? "part" : "bad";
      const it = el("div", { class:"revitem " + cls }, `<div class="revh"><span>Aufgabe ${i+1}</span><b>${got} / ${t.pts} P.</b></div>
        <div class="revq">${esc(t.q)}</div>
        <div class="reva"><small>Deine Antwort:</small>${answerText(t, S.answers[t.id] ? S.answers[t.id].v : null)}</div>
        <div class="revs"><small>Lösung:</small>${solutionText(t)}</div>`);
      if(adj && S.answers[t.id]){
        const r2 = el("div", { class:"adjrow" });
        const minus = el("button", { class:"btn small ghost" }, "− 1 Punkt"), plus = el("button", { class:"btn small ghost" }, "+ 1 Punkt");
        minus.disabled = got <= 0; plus.disabled = got >= t.pts;
        minus.onclick = () => { S.adjust[t.id] = delta - 1; examResult(S); examSave(S); renderExamResultKeep(S); };
        plus.onclick = () => { S.adjust[t.id] = delta + 1; examResult(S); examSave(S); renderExamResultKeep(S); };
        r2.append(minus, plus); if(delta) r2.appendChild(el("span", { class:"small" }, ` (korrigiert: ${delta>0?"+":""}${delta})`));
        it.appendChild(r2);
      }
      rev.appendChild(it);
    });
  };
  $("#adjOn").checked = !!S.adjOpen;
  $("#adjOn").onchange = () => { S.adjOpen = $("#adjOn").checked; examSave(S); drawReview(); };
  drawReview();
  $("#exNew").onclick = () => { const b = $("#exNew"); if(b.dataset.sure){ examSave(null); try{ localStorage.removeItem(EXAM_KEY); }catch(e){} window.__examMem = null; renderExamIntro(); } else { b.dataset.sure = "1"; b.textContent = "Ergebnis wird gelöscht – nochmal tippen"; } };
}
function renderExamResultKeep(S){ const y = window.scrollY; renderExamResult(S); window.scrollTo(0, y); }

// ---------- Aufgaben-Bausteine ----------
function examWidget(t, val, locked){
  const node = el("div", { class:"exw" });
  if(t.t === "mc"){
    let sel = val; const order = locked ? t.opts.map((o,i)=>i) : shuffle(t.opts.map((o,i)=>i));
    const box = el("div", { class:"opts" });
    order.forEach(i => { const b = el("button", { class:"opt" + (sel===i?" chosen":"") }, esc(t.opts[i])); b.disabled = locked;
      b.onclick = () => { sel = i; box.querySelectorAll(".opt").forEach(x=>x.classList.remove("chosen")); b.classList.add("chosen"); }; box.appendChild(b); });
    node.appendChild(box);
    return { node, value: () => sel == null ? null : sel, emptyMsg:"Wähle zuerst eine Antwort aus." };
  }
  if(t.t === "open"){
    const ta = el("textarea", { rows:"3", class:"ans", placeholder:"Deine Antwort …" }); ta.value = val || ""; ta.readOnly = locked;
    node.appendChild(ta);
    return { node, value: () => ta.value.trim() ? ta.value.trim() : null, emptyMsg:"Schreibe zuerst eine Antwort." };
  }
  if(t.t === "sort"){
    const v = val ? val.slice() : t.items.map(() => null);
    t.items.forEach(([txt], i) => {
      const r = el("div", { class:"sortrow" }, `<div class="sortitem">${esc(txt)}</div>`);
      const seg = el("div", { class:"seg" });
      t.cats.forEach(([k, label]) => { const b = el("button", { class:"segb" + (v[i]===k?" on":"") }, esc(label)); b.disabled = locked;
        b.onclick = () => { v[i] = k; seg.querySelectorAll(".segb").forEach(x=>x.classList.remove("on")); b.classList.add("on"); }; seg.appendChild(b); });
      r.appendChild(seg); node.appendChild(r);
    });
    return { node, value: () => v.every(x => x) ? v.slice() : null, emptyMsg:"Ordne zuerst jedes Feld zu." };
  }
  if(t.t === "order"){
    let v = val ? val.slice() : [];
    const list = el("ol", { class:"olist" }); const pool = el("div", { class:"chips" });
    const reset = el("button", { class:"btn small ghost" }, "↺ Neu ordnen");
    const draw = () => {
      list.innerHTML = v.map(x => `<li>${esc(x)}</li>`).join("") || `<li class="ph">Tippe die Begriffe unten in der richtigen Reihenfolge an.</li>`;
      pool.innerHTML = "";
      if(!locked) shuffledItems.filter(x => !v.includes(x)).forEach(x => { const c = el("button", { class:"chip" }, esc(x)); c.onclick = () => { v.push(x); draw(); }; pool.appendChild(c); });
    };
    const shuffledItems = shuffle(t.items);
    reset.onclick = () => { v = []; draw(); };
    node.append(list, pool); if(!locked) node.appendChild(reset);
    draw();
    return { node, value: () => v.length === t.items.length ? v.slice() : null, emptyMsg:"Bringe zuerst alle Begriffe in eine Reihenfolge." };
  }
  if(t.t === "label"){
    const items = labelItems(t);
    node.appendChild(el("div", { class:"dg" }, labelSvg(t)));
    const form = el("div", { class:"lblform" });
    const inputs = items.map((it, i) => { const r = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", spellcheck:"false", placeholder:"…" }); inp.value = val ? (val[i]||"") : ""; inp.readOnly = locked; r.appendChild(inp); form.appendChild(r); return inp; });
    node.appendChild(form);
    return { node, value: () => inputs.some(x => x.value.trim()) ? inputs.map(x => x.value.trim()) : null, emptyMsg:"Schreibe zuerst mindestens einen Begriff." };
  }
  if(t.t === "pick"){
    const n = pickGaps(t).length; const v = val ? val.slice() : Array(n).fill(null);
    if(t.diagram) node.appendChild(el("div", { class:"dg" }, diagramSvg(t.diagram, "names", { state:t.state })));
    const box = pickNode(t, (gi, k, b, g) => { if(locked) return; v[gi] = k; g.querySelectorAll(".pk").forEach((x, j) => { x.classList.toggle("chosen", j === k); x.classList.toggle("struck", j !== k); }); });
    if(val) box.querySelectorAll(".pickg").forEach((g, gi) => g.querySelectorAll(".pk").forEach((x, j) => { if(val[gi] != null){ x.classList.toggle("chosen", j === val[gi]); x.classList.toggle("struck", j !== val[gi]); } }));
    node.appendChild(box);
    if(!locked) node.appendChild(el("p", { class:"small" }, "Tippe jeweils das richtige Wort an. Die falschen werden durchgestrichen."));
    return { node, value: () => v.every(x => x != null) ? v.slice() : null, emptyMsg:"Wähle zuerst in jeder Lücke ein Wort." };
  }
  return { node, value: () => null };
}

route();
})();
