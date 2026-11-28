// ================= ZEICHNUNGEN (SVG) =================
// Alle Zeichnungen sind selbst gezeichnet (nach den Abbildungen im Schulmaterial).
let __uid = 0;

// ---------- Fisch (Seitenansicht), Koordinaten 600 x 300 ----------
function fishParts(o){
  o = o || {};
  const u = "f" + (++__uid);
  const body = "M58,150 C88,96 190,80 290,84 C372,88 436,112 476,136 L476,166 C436,190 372,212 290,214 C190,216 92,204 58,150 Z";
  const fin = 'fill="url(#'+u+'r)" stroke="#2c5560" stroke-width="2.5" stroke-linejoin="round"';
  const col = o.color || "#9fcbd6";
  let s = `<defs>
    <pattern id="${u}s" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M3,0 A9,9 0 0,1 3,14" fill="none" stroke="#5f8f9c" stroke-width="1.4"/><path d="M10,-7 A9,9 0 0,1 10,7 M10,7 A9,9 0 0,1 10,21" fill="none" stroke="#5f8f9c" stroke-width="1.4"/></pattern>
    <pattern id="${u}r" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(70)"><rect width="7" height="7" fill="#d4ebf0"/><line x1="0" y1="0" x2="0" y2="7" stroke="#7fa9b4" stroke-width="1.6"/></pattern>
    <clipPath id="${u}c"><path d="${body}"/></clipPath>
  </defs>`;
  s += `<path d="M474,140 C500,120 530,98 566,80 C552,118 548,134 540,151 C548,168 552,184 566,222 C530,204 500,182 474,162 Z" ${fin}/>`;
  s += `<path d="M246,90 C258,52 292,38 336,46 C342,62 350,80 362,99 Z" ${fin}/>`;
  s += `<path d="M262,208 C272,232 290,248 312,252 C306,236 302,222 300,212 Z" ${fin}/>`;
  s += `<path d="M392,203 C398,228 414,240 438,242 C434,222 432,206 432,194 Z" ${fin}/>`;
  s += `<path d="${body}" fill="${col}" stroke="#2c5560" stroke-width="3"/>`;
  if(o.scales !== false) s += `<rect x="160" y="70" width="320" height="160" fill="url(#${u}s)" clip-path="url(#${u}c)" opacity=".75"/>`;
  if(o.spots) s += [[200,110],[240,100],[285,120],[330,105],[360,130],[255,160],[310,170],[395,150],[420,128],[220,140]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#3b5d55" opacity=".7"/>`).join("");
  if(o.bladder != null) s += `<ellipse class="bladder" cx="300" cy="128" rx="${70*o.bladder}" ry="${22*o.bladder}" fill="#f2f2f2" stroke="#7a5cc4" stroke-width="3" style="transition:all .9s"/>`;
  s += `<path d="M160,147 C250,139 380,143 474,151" fill="none" stroke="#244b55" stroke-width="2.5" stroke-dasharray="3 5"/>`;
  s += `<path d="M152,98 C180,126 184,176 156,206" fill="none" stroke="#2c5560" stroke-width="3"/>`;
  s += `<path d="M160,178 C178,186 198,206 206,232 C188,231 168,216 150,192 Z" ${fin}/>`;
  s += `<circle cx="100" cy="132" r="11" fill="#fff" stroke="#2c5560" stroke-width="2.5"/><circle cx="102" cy="132" r="5" fill="#1d2b30"/>`;
  s += `<path d="M58,150 L86,155" stroke="#2c5560" stroke-width="3" stroke-linecap="round"/>`;
  return s;
}

// ---------- Markierungen ----------
// item: { id, name, t:[x,y] (Ziel), m:[x,y] (Nummer) }
function markerSvg(items, mode, numbers){
  return items.map((it, i) => {
    const [tx,ty] = it.t, [mx,my] = it.m;
    const n = numbers ? numbers[i] : i+1;
    let s = `<line x1="${tx}" y1="${ty}" x2="${mx}" y2="${my}" stroke="#25232b" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="5" fill="#25232b"/>`;
    if(mode === "names"){
      const anchor = it.a || "middle";
      s += `<text x="${mx}" y="${my}" class="d-lbl" text-anchor="${anchor}">${it.name}</text>`;
    } else {
      s += `<g class="d-mark" data-i="${i}" transform="translate(${mx},${my})"><circle r="19"/><text dy="0.36em">${n}</text><text class="d-name" dy="0.36em"></text></g>`;
    }
    return s;
  }).join("");
}

// ---------- Diagramm-Definitionen ----------
const DIAGRAMS = {
  fish: {
    vb: "-90 -40 780 420",
    draw: () => fishParts(),
    items: [
      { id:"ruecken", name:"Rückenflosse", keys:["rueckenflos","ruckenflos"], t:[300,62], m:[300,-12] },
      { id:"schwanz", name:"Schwanzflosse", keys:["schwanzflos"], t:[548,112], m:[610,30] },
      { id:"after", name:"Afterflosse", keys:["afterflos"], t:[420,230], m:[480,315] },
      { id:"bauch", name:"Bauchflossen", keys:["bauchflos"], t:[293,238], m:[310,315] },
      { id:"brust", name:"Brustflosse", keys:["brustflos"], t:[188,218], m:[140,315] },
      { id:"kiemendeckel", name:"Kiemendeckel", keys:["kiemendeck","deckel"], t:[170,150], m:[30,250] },
      { id:"seitenlinie", name:"Seitenlinienorgan", keys:["seitenlini"], t:[410,145], m:[500,-12] },
      { id:"schuppen", name:"Schuppen", keys:["schuppe"], t:[235,112], m:[130,-12] }
    ]
  },
  fishSections: {
    vb: "-30 -10 660 380",
    draw: () => fishParts() +
      `<g class="d-sec"><line x1="58" y1="275" x2="566" y2="275"/><line x1="58" y1="262" x2="58" y2="288"/><line x1="156" y1="262" x2="156" y2="288"/><line x1="392" y1="262" x2="392" y2="288"/><line x1="566" y1="262" x2="566" y2="288"/>
       <line x1="156" y1="206" x2="156" y2="262" stroke-dasharray="4 4"/><line x1="392" y1="206" x2="392" y2="262" stroke-dasharray="4 4"/></g>`,
    items: [
      { id:"kopf", name:"Kopf", keys:["kopf"], t:[107,275], m:[107,312] },
      { id:"rumpf", name:"Rumpf", keys:["rumpf","koerper"], t:[274,275], m:[274,312] },
      { id:"schwanzteil", name:"Schwanz", keys:["schwanz"], t:[479,275], m:[479,312] }
    ]
  },
  fishBladder: {
    vb: "-30 -10 660 350",
    draw: () => fishParts({ bladder:1 }) + `<path d="M160,100 L462,104" stroke="#8a7a5a" stroke-width="5" stroke-dasharray="7 3"/>`,
    items: [ { id:"blase", name:"Schwimmblase", keys:["schwimmblas"], t:[330,140], m:[420,290], a:"start" }, { id:"wirbel", name:"Wirbelsäule", keys:["wirbel"], t:[220,101], m:[150,20] } ]
  },
  gills: {
    vb: "-20 -45 470 425", vbPlain: "-25 0 450 300",
    draw: (st) => gillsTop(st || "in"),
    items: [
      { id:"mund", name:"Mundhöhle", keys:["mundhoehl","mundhohl","maulhoehl"], t:[95,150], m:[60,320] },
      { id:"kh", name:"Kiemenhöhle", keys:["kiemenhoehl","kiemenhohl"], t:[230,82], m:[385,-20] },
      { id:"kb", name:"Kiemenbogen", keys:["kiemenbog","bogen"], t:[177,108], m:[70,-20] },
      { id:"kbl", name:"Kiemenblättchen", keys:["kiemenblaettch","kiemenblattch","blaettchen","blattchen"], t:[212,90], m:[225,-20] },
      { id:"kd", name:"Kiemendeckel", keys:["kiemendeck","deckel"], t:[205,248], m:[250,320] }
    ]
  },
  gillClose: {
    vb: "-70 -10 560 360",
    draw: () => gillCloseSvg(),
    items: [
      { id:"bogen", name:"Kiemenbogen", keys:["kiemenbog","bogen"], t:[300,232], m:[380,295] },
      { id:"blatt", name:"Kiemenblättchen", keys:["kiemenblaettch","kiemenblattch","blaettchen","blattchen"], t:[200,104], m:[90,20] },
      { id:"blut", name:"Blutgefäße", keys:["blutgef","adern","ader"], t:[132,185], m:[40,250] }
    ]
  },
  cycle: {
    vb: "-100 0 840 500",
    draw: () => cycleSvg(),
    items: [
      { id:"laichen", name:"Paarung und Laichen", keys:["laich","paarung"], t:[150,120], m:[20,30] },
      { id:"ei", name:"befruchtete Eizelle", keys:["befrucht"], t:[455,92], m:[560,30] },
      { id:"embryo", name:"Embryo im Ei", keys:["embryo"], t:[540,205], m:[640,160] },
      { id:"larve", name:"Larve mit Dottersack", keys:["larve"], t:[470,345], m:[650,290] },
      { id:"jung", name:"Jungforelle", keys:["jungforell","jungfisch","junge forelle"], t:[290,385], m:[300,452] },
      { id:"adult", name:"erwachsene Forelle", keys:["erwachsen"], t:[110,315], m:[20,430] }
    ]
  }
};

// Fischkopf von oben (Schnitt) – Einströmen ("in") oder Ausstoßen ("out")
function gillsTop(st){
  const open = st === "in";
  let s = `<defs><marker id="arR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#d64545"/></marker>
   <marker id="arB" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#2f6fd0"/></marker></defs>`;
  s += `<path d="M40,138 C62,96 100,70 150,58 C190,48 225,44 252,44 L410,36 L410,264 L252,256 C225,256 190,252 150,242 C100,230 62,204 40,162 Z" fill="#e7f2f4"/>`;
  // Körper
  s += `<path d="M244,40 C300,36 360,36 410,36 M244,260 C300,264 360,264 410,264" fill="none" stroke="#2c5560" stroke-width="3"/>`;
  s += `<path d="M245,118 L410,118 M245,182 L410,182" fill="none" stroke="#2c5560" stroke-width="2.5"/><text x="330" y="155" class="d-small">Speiseröhre</text>`;
  // Kopf + Kiemendeckel
  s += `<path d="M40,138 C62,96 100,70 150,58" fill="none" stroke="#2c5560" stroke-width="3"/>`;
  s += `<path d="M40,162 C62,204 100,230 150,242" fill="none" stroke="#2c5560" stroke-width="3"/>`;
  const cu = open ? "M150,58 C190,48 225,44 252,44" : "M150,58 C190,40 225,24 252,14";
  const cl = open ? "M150,242 C190,252 225,256 252,256" : "M150,242 C190,260 225,276 252,286";
  s += `<path d="${cu}" fill="none" stroke="#1f8a9e" stroke-width="7" stroke-linecap="round"/><path d="${cl}" fill="none" stroke="#1f8a9e" stroke-width="7" stroke-linecap="round"/>`;
  // Maul
  s += open ? `<path d="M40,138 L16,124 M40,162 L16,176" stroke="#2c5560" stroke-width="3" stroke-linecap="round"/>`
            : `<path d="M40,138 L30,150 L40,162" fill="none" stroke="#2c5560" stroke-width="3" stroke-linejoin="round"/>`;
  // Kiemenbögen (oben und unten)
  for(let side of [1,-1]){
    for(let i=0;i<4;i++){
      const x = 166 + i*17;
      const y = v => side===1 ? v : 300 - v;
      s += `<path d="M${x},${y(120)} C${x+6},${y(102)} ${x+8},${y(84)} ${x+3},${y(64)}" fill="none" stroke="#c9a86a" stroke-width="5" stroke-linecap="round"/>`;
      for(let k=0;k<6;k++){ const yy = 116 - k*9; const xx = x + 3 + Math.sin((116-yy)/56*Math.PI)*4; s += `<line x1="${xx}" y1="${y(yy)}" x2="${xx+11}" y2="${y(yy-4)}" stroke="#d65a5a" stroke-width="3" stroke-linecap="round"/>`; }
    }
  }
  // Pfeile
  if(open){
    s += `<g class="flow r"><path d="M-6,150 L110,150" marker-end="url(#arR)"/><path d="M110,150 C140,140 150,120 168,104" marker-end="url(#arR)"/><path d="M110,150 C140,160 150,180 168,196" marker-end="url(#arR)"/></g>`;
  } else {
    s += `<g class="flow b"><path d="M222,96 C238,70 248,44 290,10" marker-end="url(#arB)"/><path d="M222,204 C238,230 248,256 290,290" marker-end="url(#arB)"/></g>`;
  }
  return s;
}

function gillCloseSvg(){
  const P0=[70,280], P1=[200,30], P2=[330,280];
  const B = t => [ (1-t)*(1-t)*P0[0]+2*t*(1-t)*P1[0]+t*t*P2[0], (1-t)*(1-t)*P0[1]+2*t*(1-t)*P1[1]+t*t*P2[1] ];
  const D = t => [ 2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]), 2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1]) ];
  let s = "";
  for(let k=0;k<=30;k++){
    const t = 0.06 + k*0.88/30; const p = B(t), d = D(t); const L = Math.hypot(d[0],d[1]);
    let nx = d[1]/L, ny = -d[0]/L; if(ny > 0){ nx=-nx; ny=-ny; }
    s += `<path d="M${p[0]},${p[1]} L${p[0]+nx*58},${p[1]+ny*58}" stroke="#b84a4a" stroke-width="7.5" stroke-linecap="round"/><path d="M${p[0]},${p[1]} L${p[0]+nx*56},${p[1]+ny*56}" stroke="#f2a0a0" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  s += `<path d="M70,280 Q200,30 330,280" fill="none" stroke="#9c7f45" stroke-width="26" stroke-linecap="round"/><path d="M70,280 Q200,30 330,280" fill="none" stroke="#e9d9b5" stroke-width="21" stroke-linecap="round"/>`;
  s += `<path d="M78,276 Q200,40 322,276" fill="none" stroke="#d64545" stroke-width="3.5"/><path d="M62,284 Q200,20 338,284" fill="none" stroke="#2f6fd0" stroke-width="3.5"/>`;
  return s;
}

function miniFish(x, y, sc, flip, opts){ return `<g transform="translate(${x},${y}) scale(${flip?-sc:sc},${sc}) translate(-300,-150)">${fishParts(Object.assign({ scales:false }, opts||{}))}</g>`; }

function cycleSvg(){
  let s = `<defs><marker id="arC" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#9a8f80"/></marker></defs>`;
  s += `<g fill="none" stroke="#9a8f80" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round">
    <path d="M250,95 C320,70 370,72 420,84" marker-end="url(#arC)"/>
    <path d="M490,110 C520,135 535,150 540,165" marker-end="url(#arC)"/>
    <path d="M540,245 C530,280 515,300 500,315" marker-end="url(#arC)"/>
    <path d="M410,360 C380,372 360,378 345,380" marker-end="url(#arC)"/>
    <path d="M225,385 C190,375 170,360 155,345" marker-end="url(#arC)"/>
    <path d="M90,280 C70,230 70,190 90,160" marker-end="url(#arC)"/></g>`;
  // 1 Paarung + Laich
  s += `<path d="M80,170 Q150,190 230,168" fill="none" stroke="#c9b48a" stroke-width="3"/>`;
  s += miniFish(150, 70, 0.28, true, { spots:true }) + miniFish(165, 112, 0.25, true, { spots:true, color:"#b7d2c6" });
  s += [[120,150],[132,156],[145,151],[158,157],[170,150],[138,145],[152,162],[127,162]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#f2b880" stroke="#c07a3a"/>`).join("");
  // 2 befruchtete Eizelle
  s += `<circle cx="455" cy="92" r="26" fill="#fde2c0" stroke="#c07a3a" stroke-width="3"/><circle cx="462" cy="84" r="8" fill="#e8a35c"/>`;
  // 3 Embryo im Ei
  s += `<circle cx="540" cy="205" r="32" fill="#fde2c0" stroke="#c07a3a" stroke-width="3"/><path d="M522,218 C515,195 532,180 552,186 C566,192 566,212 552,222" fill="none" stroke="#7d5a3a" stroke-width="6" stroke-linecap="round"/><circle cx="552" cy="190" r="4.5" fill="#1d2b30"/>`;
  // 4 Larve mit Dottersack
  s += `<g transform="translate(470,345) scale(-1,1)"><path d="M-60,0 C-40,-14 30,-12 62,-3 L72,-10 L72,8 L62,3 C30,10 -40,12 -60,0 Z" fill="#e9eef0" stroke="#5f8f9c" stroke-width="2"/><ellipse cx="-22" cy="16" rx="26" ry="16" fill="#f6b26b" stroke="#c07a3a" stroke-width="2"/><circle cx="-48" cy="-2" r="5" fill="#1d2b30"/></g>`;
  // 5 Jungforelle, 6 erwachsene Forelle
  s += miniFish(290, 385, 0.27, true, { spots:true });
  s += miniFish(110, 315, 0.42, true, { spots:true });
  return s;
}

// ---------- Diagramm einsetzen ----------
// mode: "names" (beschriftet), "numbers" (Nummern), "plain"
function diagramSvg(key, mode, opts){
  const d = DIAGRAMS[key]; opts = opts || {};
  const items = opts.items ? d.items.filter(it => opts.items.includes(it.id)) : d.items;
  return `<svg class="diag" viewBox="${mode==="plain" && d.vbPlain ? d.vbPlain : d.vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(opts.state)}${mode==="plain"?"":markerSvg(items, mode)}</svg>`;
}
