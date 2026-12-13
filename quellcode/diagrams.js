// ================= ZEICHNUNGEN (SVG) – Thema Vögel =================
// Alle Zeichnungen sind selbst gezeichnet (nach den Abbildungen im Schulmaterial).
let __uid = 0;
const BONE = 'stroke="#8a7350" stroke-linecap="round"';
function bone(x1, y1, x2, y2, w){ return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${BONE} stroke-width="${w+4}"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f6efe0" stroke-linecap="round" stroke-width="${w}"/>`; }

// ---------- Markierungen ----------
// item: { id, name, t:[x,y] (Ziel), m:[x,y] (Nummer/Beschriftung), a:"start"|"end"|"middle" }
function markerSvg(items, mode){
  return items.map((it, i) => {
    const [tx,ty] = it.t, [mx,my] = it.m; const a = it.a || "middle";
    let s = `<line x1="${tx}" y1="${ty}" x2="${mx}" y2="${my}" stroke="#25232b" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="5" fill="#25232b"/>`;
    if(mode === "names"){
      const dx = a === "end" ? -8 : a === "start" ? 8 : 0;
      s += `<text x="${mx+dx}" y="${my}" class="d-lbl" text-anchor="${a}">${it.name}</text>`;
    } else {
      const side = a === "middle" ? "" : " side";
      const nx = a === "end" ? -26 : a === "start" ? 26 : 0;
      s += `<g class="d-mark" data-i="${i}" transform="translate(${mx},${my})"><circle r="19"/><text dy="0.36em">${i+1}</text><text class="d-name${side}" x="${nx}" dy="0.36em" text-anchor="${a}"></text></g>`;
    }
    return s;
  }).join("");
}

// ---------- Skelett der Kohlmeise (von vorn, Flügel ausgebreitet) ----------
function skeletonSvg(){
  const half = `
    <path d="M318,206 C260,168 170,128 40,108 C60,146 70,168 58,184 C90,198 86,214 74,230 C108,240 114,256 104,272 C148,276 168,286 174,302 C228,292 280,272 320,252 Z" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    ${[[60,120,110,190],[85,125,140,200],[115,130,165,215],[150,140,190,228],[190,152,225,240],[230,165,260,250]].map(l => `<path d="M${l[0]},${l[1]} L${l[2]},${l[3]}" stroke="#cdd8de" stroke-width="2"/>`).join("")}
    ${bone(318,212,250,236,9)}
    ${bone(250,229,160,203,4)}${bone(252,242,162,214,6)}
    <circle cx="153" cy="206" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/><circle cx="147" cy="214" r="5" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(146,207,92,192,4)}${bone(146,214,96,201,4)}${bone(140,203,124,191,3)}
    ${bone(93,195,58,186,4)}
    ${bone(332,392,300,418,7)}${bone(300,418,318,468,6)}${bone(318,468,296,500,5)}
    ${bone(296,500,276,522,3)}${bone(296,500,294,530,3)}${bone(296,500,313,524,3)}${bone(300,494,318,488,3)}`;
  return `
    <path d="M320,400 L296,530 L404,530 L380,400 Z" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    <ellipse cx="350" cy="300" rx="78" ry="140" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    <circle cx="350" cy="92" r="44" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    ${half}<g transform="translate(700,0) scale(-1,1)">${half}</g>
    <ellipse cx="350" cy="94" rx="30" ry="34" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <circle cx="338" cy="92" r="8" fill="#fff" stroke="#8a7350" stroke-width="2"/><circle cx="362" cy="92" r="8" fill="#fff" stroke="#8a7350" stroke-width="2"/>
    <path d="M336,64 L350,20 L364,64 Z" fill="#e2c27a" stroke="#8a6a2a" stroke-width="3" stroke-linejoin="round"/>
    ${[132,147,162,177,192,207].map(y => `<circle cx="350" cy="${y}" r="7" fill="#f6efe0" ${BONE} stroke-width="3"/>`).join("")}
    <rect x="343" y="216" width="14" height="150" rx="7" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <path d="M316,212 Q350,266 384,212" fill="none" stroke="#8a7350" stroke-width="8" stroke-linecap="round"/><path d="M316,212 Q350,266 384,212" fill="none" stroke="#f6efe0" stroke-width="4" stroke-linecap="round"/>
    ${[250,270,290].map(y => `<path d="M343,${y} Q322,${y+4} 326,${y+22}" fill="none" stroke="#8a7350" stroke-width="3"/><path d="M357,${y} Q378,${y+4} 374,${y+22}" fill="none" stroke="#8a7350" stroke-width="3"/>`).join("")}
    <path d="M322,232 L378,232 L372,318 L350,346 L328,318 Z" fill="#f6efe0" ${BONE} stroke-width="3" stroke-linejoin="round"/>
    <path d="M350,236 L350,340" stroke="#8a7350" stroke-width="3"/>
    <path d="M318,352 C312,396 332,426 350,430 C368,426 388,396 382,352 C370,362 330,362 318,352 Z" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <rect x="345" y="430" width="10" height="44" rx="5" fill="#f6efe0" ${BONE} stroke-width="3"/>`;
}

// ---------- Vogelflügel und Menschenarm ----------
function wingSvg(){
  return `
    <path d="M70,118 C200,88 380,58 560,68 C620,70 680,78 722,94 L692,110 L702,126 L664,140 L672,158 L630,170 L630,190 L580,195 L576,214 L520,214 L510,234 L456,229 L440,249 L380,240 L360,258 L300,246 L270,262 L210,246 L170,256 L130,232 L70,222 Z" fill="#eef3f6" stroke="#9fb3bf" stroke-width="2" stroke-linejoin="round"/>
    ${[[470,92,520,214],[420,96,456,229],[370,102,380,240],[320,110,300,246],[260,120,210,246],[540,82,580,195],[600,78,630,170],[650,82,672,158]].map(l => `<path d="M${l[0]},${l[1]} L${l[2]},${l[3]}" stroke="#c9d6dd" stroke-width="2"/>`).join("")}
    <path d="M0,90 C40,100 70,120 70,150 C70,190 40,220 0,230" fill="#e6edf1" stroke="#9fb3bf" stroke-width="2"/>
    ${bone(70,150,210,186,14)}
    <ellipse cx="128" cy="164" rx="42" ry="4.5" fill="#bfe0f6" stroke="#5d9ec0" stroke-width="1.5"/>
    ${bone(210,178,360,140,5)}${bone(214,191,362,153,8)}
    <circle cx="370" cy="142" r="7" fill="#f6efe0" ${BONE} stroke-width="3"/><circle cx="366" cy="155" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(374,140,470,118,6)}${bone(372,151,470,127,5)}
    ${bone(470,120,540,108,5)}${bone(474,127,508,125,4)}${bone(378,136,400,118,4)}`;
}
function armSvg(){
  return `
    <circle cx="60" cy="150" r="20" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(66,150,262,158,18)}
    <ellipse cx="160" cy="154" rx="70" ry="5" fill="#c8705a"/>
    ${bone(266,150,450,145,7)}${bone(266,165,452,159,9)}
    ${[[462,144],[474,142],[486,146],[464,157],[476,158],[488,160]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/>`).join("")}
    ${bone(494,136,540,118,5)}${bone(496,144,560,136,5)}${bone(498,151,566,150,5)}${bone(498,158,562,164,5)}${bone(496,165,552,178,5)}
    ${bone(544,116,570,102,4)}${bone(566,135,612,128,4)}${bone(572,150,622,150,4)}${bone(568,165,614,172,4)}${bone(556,180,596,192,4)}`;
}
function shiftItems(items, dy){ return items.map(it => Object.assign({}, it, { t:[it.t[0], it.t[1]+dy], m:[it.m[0], it.m[1]+dy] })); }

// ---------- Lunge mit Luftsäcken ----------
function lungsSvg(){
  const sac = (cx, cy, rx, ry) => `<ellipse class="sac" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#cfe6f7" stroke="#5d9ec0" stroke-width="2.5"/>`;
  return `
    <path d="M268,30 C268,8 332,8 332,30 L338,140 C420,160 470,250 460,380 C450,470 400,512 300,516 C200,512 150,470 140,380 C130,250 180,160 262,140 Z" fill="#eef3f6" stroke="#9fb3bf" stroke-width="2"/>
    ${bone(250,182,40,150,14)}${bone(350,182,560,150,14)}
    <ellipse class="sac" cx="460" cy="166" rx="62" ry="4.5" fill="#bfe0f6" stroke="#5d9ec0" stroke-width="1.5" stroke-dasharray="4 3"/>
    <path d="M382,176 C400,170 410,168 420,166" stroke="#5d9ec0" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
    ${sac(237,180,24,22)}${sac(363,180,24,22)}
    ${sac(214,262,18,40)}${sac(386,262,18,40)}
    ${sac(265,398,34,92)}${sac(335,398,34,92)}
    <ellipse class="lung" cx="262" cy="252" rx="28" ry="52" fill="#f3b0b0" stroke="#c05a5a" stroke-width="2.5"/>
    <ellipse class="lung" cx="338" cy="252" rx="28" ry="52" fill="#f3b0b0" stroke="#c05a5a" stroke-width="2.5"/>
    <rect x="291" y="20" width="18" height="182" rx="7" fill="#f6efe0" stroke="#8a7350" stroke-width="2.5"/>
    ${Array.from({length:21}, (_, k) => `<line x1="292" x2="308" y1="${28+k*8}" y2="${28+k*8}" stroke="#8a7350" stroke-width="1.5"/>`).join("")}
    <path d="M296,200 C290,210 280,214 268,218 M304,200 C310,210 320,214 332,218" fill="none" stroke="#8a7350" stroke-width="6" stroke-linecap="round"/>`;
}

// ---------- Knochen im Längsschnitt ----------
function bonesSvg(){
  let struts = ""; for(let x = 58; x < 330; x += 34) struts += `<path d="M${x},90 L${x+17},190 L${x+34},90" fill="none" stroke="#c9b68e" stroke-width="4" stroke-linejoin="round"/>`;
  return `
    <rect x="40" y="80" width="300" height="120" rx="20" fill="#eaf4fb" stroke="#8a7350" stroke-width="3"/>
    ${struts}
    <rect x="40" y="80" width="300" height="10" rx="5" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/><rect x="40" y="190" width="300" height="10" rx="5" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>
    <text x="190" y="225" text-anchor="middle" class="d-cap">Vogelknochen</text>
    <rect x="420" y="80" width="300" height="120" rx="20" fill="#c8705a" stroke="#8a7350" stroke-width="3"/>
    <rect x="420" y="80" width="300" height="22" rx="8" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/><rect x="420" y="178" width="300" height="22" rx="8" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>
    <text x="570" y="225" text-anchor="middle" class="d-cap">Säugetierknochen (z. B. Mensch)</text>`;
}

// ---------- Diagramm-Definitionen ----------
const WING_ITEMS = [
  { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[185,180], m:[130,15] },
  { id:"speiche", name:"Speiche", keys:["speiche"], t:[285,160], m:[290,15] },
  { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[290,171], m:[300,300] },
  { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[368,149], m:[440,15] },
  { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[420,128], m:[520,300] },
  { id:"finger", name:"Fingerknochen", keys:["finger"], t:[505,114], m:[640,15] },
  { id:"luftsack", name:"Luftsack", keys:["luftsack","luft"], t:[110,164], m:[60,300] }
];
const ARM_ITEMS = [
  { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[230,157], m:[180,40] },
  { id:"speiche", name:"Speiche", keys:["speiche"], t:[360,148], m:[330,40] },
  { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[370,162], m:[330,275] },
  { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[476,151], m:[480,40] },
  { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[530,151], m:[470,275] },
  { id:"finger", name:"Fingerknochen", keys:["finger"], t:[600,129], m:[640,275] },
  { id:"mark", name:"Knochenmark", keys:["mark"], t:[140,154], m:[110,275] }
];
const DIAGRAMS = {
  skeleton: {
    vb: "-260 -40 1120 600",
    draw: () => skeletonSvg(),
    items: [
      { id:"schnabel", name:"Hornschnabel", keys:["schnabel"], t:[350,40], m:[700,20], a:"start" },
      { id:"schaedel", name:"Schädel", keys:["schaedel","schadel","kopf"], t:[364,104], m:[700,75], a:"start" },
      { id:"wirbel", name:"Wirbelsäule", keys:["wirbel"], t:[357,177], m:[700,130], a:"start" },
      { id:"gabel", name:"Gabelbein", keys:["gabel"], t:[372,224], m:[700,185], a:"start" },
      { id:"brust", name:"Brustbein", keys:["brustbein"], t:[360,290], m:[700,240], a:"start" },
      { id:"becken", name:"Becken", keys:["becken"], t:[372,398], m:[700,400], a:"start" },
      { id:"speiche", name:"Speiche", keys:["speiche"], t:[205,215], m:[60,-15] },
      { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[207,229], m:[185,-15] },
      { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[284,224], m:[330,-15] },
      { id:"finger", name:"Fingerknochen", keys:["finger"], t:[72,189], m:[0,150], a:"end" },
      { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[120,199], m:[0,200], a:"end" },
      { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[150,210], m:[0,250], a:"end" },
      { id:"oberschenkel", name:"Oberschenkelknochen", keys:["oberschenk"], t:[316,405], m:[0,380], a:"end" },
      { id:"unterschenkel", name:"Unterschenkelknochen", keys:["unterschenk"], t:[309,443], m:[0,430], a:"end" },
      { id:"mittelfuss", name:"Mittelfußknochen", keys:["mittelfuss","mittelfus"], t:[307,484], m:[0,480], a:"end" },
      { id:"zehen", name:"Zehenknochen", keys:["zeh"], t:[285,515], m:[0,530], a:"end" }
    ]
  },
  wing: { vb: "-20 -30 780 360", draw: () => wingSvg(), items: WING_ITEMS },
  arm: { vb: "-20 0 700 310", draw: () => armSvg(), items: ARM_ITEMS },
  wingArm: {
    vb: "-20 -30 780 690",
    draw: () => wingSvg() + `<text x="740" y="262" text-anchor="end" class="d-cap">Vogelflügel</text><g transform="translate(40,340)">${armSvg()}</g><text x="740" y="350" text-anchor="end" class="d-cap">Arm des Menschen</text>`,
    items: WING_ITEMS.concat(shiftItems(ARM_ITEMS.map(it => Object.assign({}, it, { t:[it.t[0]+40, it.t[1]], m:[it.m[0]+40, it.m[1]] })), 340))
  },
  lungs: {
    vb: "-170 -20 1080 560", vbPlain: "20 -10 560 540",
    draw: () => lungsSvg(),
    items: [
      { id:"luftroehre", name:"Luftröhre", keys:["luftroehr","luftrohr"], t:[300,110], m:[460,60], a:"start" },
      { id:"lunge", name:"Lungenflügel", keys:["lunge"], t:[252,250], m:[90,290], a:"end" },
      { id:"luftsack", name:"Luftsack", keys:["luftsack","luftsaeck"], t:[258,430], m:[90,440], a:"end" },
      { id:"oberarmsack", name:"Luftsack im Oberarmknochen", keys:["oberarm"], t:[480,166], m:[560,240], a:"start" }
    ]
  },
  bones: {
    vb: "-40 -40 820 330",
    draw: () => bonesSvg(),
    items: [
      { id:"verstrebung", name:"knöcherne Verstrebung", keys:["verstreb","strebe"], t:[113,150], m:[90,-15] },
      { id:"wand", name:"dünne Knochenwand", keys:["wand"], t:[205,195], m:[-10,262], a:"start" },
      { id:"luft", name:"hohler Raum mit Luft", keys:["luft","hohl"], t:[262,130], m:[330,-15] },
      { id:"mark", name:"Knochenmark", keys:["mark"], t:[570,140], m:[570,-15] }
    ]
  }
};

// ---------- Diagramm einsetzen ----------
// mode: "names" (beschriftet), "numbers" (Nummern), "plain"
function diagramSvg(key, mode, opts){
  const d = DIAGRAMS[key]; opts = opts || {};
  const items = opts.items ? d.items.filter(it => opts.items.includes(it.id)) : d.items;
  const vb = mode === "plain" && d.vbPlain ? d.vbPlain : d.vb;
  return `<svg class="diag" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(opts.state)}${mode==="plain"?"":markerSvg(items, mode)}</svg>`;
}
