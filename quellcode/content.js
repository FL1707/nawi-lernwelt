// ================= INHALTE: NaWi – Die Vögel =================
// Quelle: Schulbuch S. 120/121 „Die Vögel“ und Arbeitsblatt „Leichtbauweise von Vögeln“ (S. 25).
// Fragetypen: mc = Auswahl, open = offene Frage (keys: alle Gruppen müssen vorkommen; "=" am Anfang = exaktes Wort)
// Übungstypen: quiz, sort, order, label (Bild beschriften), pick (richtiges Wort wählen), write. extra:true = Zusatzübung

const TOPIC = { title:"Die Vögel", emoji:"🐦", key:"voegel" };

const CHAPTERS = [
// ================================================================ 1
{
  id: "koerperbau", emoji: "🐦", color: "#1f8a9e", title: "Körperbau und Skelett",
  short: "Stromlinienform, Wirbelsäule, Brustbein, Federkleid",
  learn: `  <h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li>Vögel sind <b>stromlinienförmig</b> – die Luft bietet ihnen wenig Widerstand.</li>
    <li>Vögel haben eine <b>Wirbelsäule</b> – sie sind <b>Wirbeltiere</b>.</li>
    <li>Das Skelett ist <b>starr</b>: Bis auf die Halswirbel sind die Wirbel verwachsen. So bleibt der Körper beim Fliegen stabil.</li>
    <li>Am großen <b>Brustbein</b> setzen die kräftigen <b>Flugmuskeln</b> an.</li>
    <li>Vögel haben ein <b>Federkleid</b>. Nur Füße und Schnabel haben keine Federn.</li>
  </ul></div>

  <div class="box def">Die <b>Kohlmeise</b> ist ein kleiner Flugkünstler. Aber warum können Vögel überhaupt fliegen? Das liegt an ihrem besonderen Körperbau.</div>

  <h3>Stromlinienförmig</h3>
  <p>Der Körper der Kohlmeise ist wie bei allen Vögeln <b>stromlinienförmig</b>. Diese Stromlinienform erleichtert ihr das Fliegen, denn sie bietet der <b>Luft wenig Widerstand</b>.</p>

  <h3>Vögel sind Wirbeltiere</h3>
  <p>Den Körper der Kohlmeise durchzieht eine <b>Wirbelsäule</b>. Vögel sind deshalb <b>Wirbeltiere</b>.</p>
  <p>Das Skelett der Kohlmeise ist <b>starr</b>: Bis auf die <b>Halswirbel</b> sind alle Wirbelknochen <b>miteinander verwachsen</b>. Die Wirbelsäule bildet so eine starre Achse. Der Körper bleibt dadurch beim Fliegen <b>stabil</b>.</p>

  <h3>Brustbein und Flugmuskeln</h3>
  <p>Die Rippen sind fest mit dem großen <b>Brustbein</b> verbunden. Am Brustbein setzen die großen, kräftigen <b>Flugmuskeln</b> an. So behält der Körper bei jedem kräftigen Flügelschlag seine Stabilität.</p>

  <h3>Das Federkleid</h3>
  <p>Die Kohlmeise besitzt wie alle Vögel ein <b>Federkleid</b>. Nur die <b>Füße</b> und der <b>Schnabel</b> sind nicht mit Federn bedeckt.</p>

  <h3>Das Skelett der Kohlmeise</h3>
  <div class="dg" data-d="skeleton"></div>
  <table class="tbl fintbl">
    <tr><th>Körperteil</th><th>Knochen</th></tr>
    <tr><td>Kopf</td><td>Schädel, Hornschnabel</td></tr>
    <tr><td>Rumpf</td><td>Wirbelsäule, Gabelbein, Brustbein, Becken</td></tr>
    <tr><td>Flügel</td><td>Oberarmknochen, Elle, Speiche, Handwurzelknochen, Mittelhandknochen, Fingerknochen</td></tr>
    <tr><td>Bein</td><td>Oberschenkelknochen, Unterschenkelknochen, Mittelfußknochen, Zehenknochen</td></tr>
  </table>
`,
  practice: [
    { type:"label", id:"k1", title:"Skelett: Kopf und Rumpf", diagram:"skeleton", items:["schnabel","schaedel","wirbel","gabel","brust","becken"] },
    { type:"label", id:"k2", title:"Skelett: Flügel und Beine", diagram:"skeleton", items:["speiche","elle","oberarm","finger","mittelhand","handwurzel","oberschenkel","unterschenkel","mittelfuss","zehen"] },
    { type:"sort", id:"k3", title:"Wo gehört der Knochen hin?", prompt:"Ordne jeden Knochen dem richtigen Körperteil zu.",
      cats:[["kopf","Kopf"],["rumpf","Rumpf"],["fluegel","Flügel"],["bein","Bein"]],
      items:[["Schädel","kopf"],["Hornschnabel","kopf"],["Wirbelsäule","rumpf"],["Brustbein","rumpf"],["Gabelbein","rumpf"],["Becken","rumpf"],["Oberarmknochen","fluegel"],["Elle","fluegel"],["Speiche","fluegel"],["Fingerknochen","fluegel"],["Oberschenkelknochen","bein"],["Unterschenkelknochen","bein"],["Mittelfußknochen","bein"],["Zehenknochen","bein"]] },
    { type:"quiz", id:"k4", title:"Fragen zum Körperbau", questions:[
      { t:"open", q:"Welche Körperform haben Vögel?", keys:[["stromlini","spindel"]], muster:"Sie sind stromlinienförmig." },
      { t:"mc", q:"Warum erleichtert die Stromlinienform das Fliegen?", opts:["Sie bietet der Luft wenig Widerstand","Sie macht den Vogel schwerer","Sie hält den Vogel warm","Sie hilft beim Atmen"], a:0 },
      { t:"open", q:"Was durchzieht den Körper der Kohlmeise und macht sie zum Wirbeltier?", keys:[["wirbelsaeul","wirbelsaul"]], muster:"Eine Wirbelsäule." },
      { t:"mc", q:"Zu welcher Tiergruppe gehören Vögel, weil sie eine Wirbelsäule haben?", opts:["Zu den Insekten","Zu den Wirbeltieren","Zu den Weichtieren","Zu den Würmern"], a:1 },
      { t:"open", q:"Welche Wirbel sind beim Vogel NICHT miteinander verwachsen?", keys:[["hals"]], muster:"Die Halswirbel." },
      { t:"mc", q:"Warum ist das Skelett der Kohlmeise starr?", opts:["Weil fast alle Wirbelknochen miteinander verwachsen sind","Weil sie keine Knochen hat","Weil ihre Knochen aus Horn sind","Weil sie keine Halswirbel hat"], a:0 },
      { t:"open", q:"An welchem Knochen setzen die großen Flugmuskeln an?", keys:[["brustbein"]], muster:"Am großen Brustbein." },
      { t:"mc", q:"Womit sind die Rippen fest verbunden?", opts:["Mit dem Schädel","Mit dem Brustbein","Mit dem Becken","Mit den Flügeln"], a:1 },
      { t:"open", q:"Welche Körperteile des Vogels sind NICHT mit Federn bedeckt?", keys:[["fuesse","fuss","fuesse","beine","fues"],["schnabel"]], muster:"Die Füße und der Schnabel." },
      { t:"mc", q:"Wozu ist es gut, dass die Wirbelsäule eine starre Achse bildet?", opts:["Der Körper bleibt beim Fliegen stabil","Der Vogel kann den Kopf nicht drehen","Der Vogel wird schwerer","Der Vogel kann besser schwimmen"], a:0 }
    ]},
    { type:"pick", id:"k5", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt. Die falschen werden durchgestrichen.", lines:[
      "Der Körper der Vögel ist {eckig|*stromlinienförmig}. Er bietet der Luft {viel|*wenig} Widerstand.",
      "Vögel haben eine Wirbelsäule. Sie sind {*Wirbeltiere|Insekten}.",
      "Bis auf die {*Halswirbel|Schwanzwirbel} sind alle Wirbelknochen miteinander verwachsen.",
      "Die Rippen sind fest mit dem großen {Becken|*Brustbein} verbunden.",
      "Am Brustbein setzen die kräftigen {*Flugmuskeln|Federn} an.",
      "Nur die Füße und der {Flügel|*Schnabel} sind nicht mit Federn bedeckt."
    ]},
    { type:"label", id:"k6", extra:true, title:"Skelett beschriften – ohne Hilfe", diagram:"skeleton", mode:"write", items:["schnabel","schaedel","wirbel","brust","becken","oberarm","elle","speiche"] },
    { type:"write", id:"k7", extra:true, title:"Warum können Vögel fliegen?", prompt:"Erkläre mit eigenen Worten, wie der Körperbau der Kohlmeise ihr beim Fliegen hilft.", keywords:["stromlinienförmig","wenig Widerstand","starre Wirbelsäule","stabil","Brustbein","Flugmuskeln"],
      muster:"Der Körper der Kohlmeise ist stromlinienförmig und bietet der Luft wenig Widerstand. Ihre Wirbelknochen sind bis auf die Halswirbel miteinander verwachsen. So bildet die Wirbelsäule eine starre Achse und der Körper bleibt beim Fliegen stabil. Am großen Brustbein setzen die kräftigen Flugmuskeln an." }
  ],
  cards: [
    ["stromlinienförmig", "Körperform der Vögel – bietet der Luft wenig Widerstand."],
    ["Wirbeltier", "Tier mit Wirbelsäule – Vögel sind Wirbeltiere."],
    ["starres Skelett", "Bis auf die Halswirbel sind alle Wirbelknochen verwachsen – der Körper bleibt beim Fliegen stabil."],
    ["Brustbein", "Großer Knochen, mit dem die Rippen verbunden sind. Hier setzen die Flugmuskeln an."],
    ["Flugmuskeln", "Große, kräftige Muskeln, die am Brustbein ansetzen und die Flügel bewegen."],
    ["Federkleid", "Alle Vögel haben Federn. Nur Füße und Schnabel sind nicht mit Federn bedeckt."],
    ["Gabelbein", "Knochen im Rumpf des Vogels, zwischen den Schultern."],
    ["Knochen des Beins", "Oberschenkelknochen, Unterschenkelknochen, Mittelfußknochen, Zehenknochen."],
    ["Knochen des Kopfes", "Schädel und Hornschnabel."]
  ],
  test: [
    { t:"open", q:"Welche Körperform haben alle Vögel?", keys:[["stromlini","spindel"]], muster:"Stromlinienförmig." },
    { t:"open", q:"Warum sind Vögel Wirbeltiere?", keys:[["wirbelsaeul","wirbelsaul","wirbel"]], muster:"Weil sie eine Wirbelsäule haben." },
    { t:"open", q:"An welchem Knochen setzen die Flugmuskeln an?", keys:[["brustbein"]], muster:"Am Brustbein." },
    { t:"open", q:"Welche Wirbel sind nicht miteinander verwachsen?", keys:[["hals"]], muster:"Die Halswirbel." },
    { t:"open", q:"Was bedeckt den Körper aller Vögel?", keys:[["feder"]], muster:"Ein Federkleid (Federn)." },
    { t:"mc", q:"Was bewirkt die Stromlinienform?", opts:["Wenig Luftwiderstand","Mehr Gewicht","Bessere Sicht","Wärmere Federn"], a:0 },
    { t:"mc", q:"Warum bleibt der Vogelkörper beim Fliegen stabil?", opts:["Weil die Wirbelsäule eine starre Achse bildet","Weil der Vogel sehr schwer ist","Weil er keine Knochen hat","Weil er den Kopf nicht bewegt"], a:0 },
    { t:"mc", q:"Welcher Knochen gehört zum Kopf?", opts:["Becken","Schädel","Elle","Brustbein"], a:1 },
    { t:"mc", q:"Welcher Knochen gehört zum Bein?", opts:["Speiche","Gabelbein","Mittelfußknochen","Schädel"], a:2 },
    { t:"mc", q:"Welche Körperteile sind nicht mit Federn bedeckt?", opts:["Flügel und Schwanz","Füße und Schnabel","Kopf und Hals","Bauch und Rücken"], a:1 }
  ]
},
// ================================================================ 2
{
  id: "fluegel", emoji: "🕊️", color: "#e0793a", title: "Die Flügel",
  short: "Knochen im Flügel und Vergleich mit dem Arm",
  learn: `  <h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li>Die <b>Vordergliedmaßen</b> sind zu <b>Flügeln</b> (Flugorganen) umgebildet.</li>
    <li>Jeder Flügel hat <b>Oberarm-, Unterarm- (Elle und Speiche), Hand- und Fingerknochen</b>.</li>
    <li>Die <b>Flugfedern</b> stecken in der Haut der Flügel und bilden die <b>Tragflächen</b>.</li>
    <li>Flügel und Arm haben <b>dieselben Knochen</b>. Aber: Vogelknochen sind <b>hohl und mit Luft</b> gefüllt, unsere Knochen mit <b>Knochenmark</b>.</li>
  </ul></div>

  <div class="box def">Die Flügel sind zu <b>Flugorganen umgewandelte Gliedmaßen</b>. Bei den Vögeln sind die <b>Vordergliedmaßen</b> zu Flügeln umgebildet.</div>

  <h3>Die Knochen im Flügel</h3>
  <p>Jeder Flügel besteht aus den <b>Oberarm-</b>, <b>Unterarm-</b>, <b>Hand-</b> und <b>Fingerknochen</b>. Zum Unterarm gehören die <b>Elle</b> und die <b>Speiche</b>, zur Hand die <b>Handwurzelknochen</b> und die <b>Mittelhandknochen</b>.</p>
  <div class="dg" data-d="wing"></div>

  <h3>Federn als Tragflächen</h3>
  <p>Die <b>Flugfedern</b> stecken in der Haut der Flügel und bilden die <b>Tragflächen</b> für das Fliegen. Die Federn bestehen aus <b>Horn</b> – einem sehr leichten, festen Material.</p>

  <h3>Vogelflügel und Menschenarm im Vergleich</h3>
  <div class="dg" data-d="wingArm"></div>
  <table class="tbl fintbl">
    <tr><th></th><th>Vogelflügel</th><th>Arm des Menschen</th></tr>
    <tr><td>Gleich</td><td colspan="2">Beide haben dieselben Knochen in derselben Reihenfolge: Oberarmknochen → Elle und Speiche → Handwurzelknochen → Mittelhandknochen → Fingerknochen.</td></tr>
    <tr><td>Im Knochen</td><td>hohl, mit <b>Luft</b> gefüllt (Luftsack im Oberarmknochen)</td><td>mit <b>Knochenmark</b> gefüllt</td></tr>
    <tr><td>Hand und Finger</td><td>wenige, kurze Finger; Knochen teilweise verwachsen</td><td>fünf bewegliche Finger</td></tr>
    <tr><td>Aufgabe</td><td>Fliegen – die Federn bilden die Tragfläche</td><td>Greifen und Halten</td></tr>
  </table>
  <p class="small">Die Zeilen „Hand und Finger“ und „Aufgabe“ habe ich nach der Abbildung M1 im Buch ergänzt – das Buch fragt nach Gemeinsamkeiten und Unterschieden.</p>
`,
  practice: [
    { type:"label", id:"f1", title:"Beschrifte den Vogelflügel", diagram:"wing" },
    { type:"label", id:"f2", title:"Beschrifte den Arm des Menschen", diagram:"arm" },
    { type:"order", id:"f3", title:"Von der Schulter bis zur Flügelspitze", prompt:"Tippe die Knochen in der richtigen Reihenfolge an – von der Schulter nach außen.", items:["Oberarmknochen","Elle und Speiche","Handwurzelknochen","Mittelhandknochen","Fingerknochen"] },
    { type:"sort", id:"f4", title:"Vogel, Mensch oder beide?", prompt:"Gilt das nur für den Vogelflügel, nur für den Arm des Menschen oder für beide?",
      cats:[["v","🐦 nur Vogelflügel"],["m","🧍 nur Menschenarm"],["b","🤝 beide"]],
      items:[["Oberarmknochen","b"],["Elle und Speiche","b"],["Handwurzelknochen","b"],["Mittelhand- und Fingerknochen","b"],["Knochen hohl und mit Luft gefüllt","v"],["Federn bilden die Tragfläche","v"],["Knochen mit Knochenmark gefüllt","m"],["fünf bewegliche Finger","m"]] },
    { type:"quiz", id:"f5", title:"Fragen zu den Flügeln", questions:[
      { t:"open", q:"Welche Gliedmaßen sind beim Vogel zu Flügeln umgebildet?", keys:[["vorder","arm"]], muster:"Die Vordergliedmaßen." },
      { t:"mc", q:"Was sind die Flügel?", opts:["Zu Flugorganen umgewandelte Gliedmaßen","Große Federn ohne Knochen","Teile des Schnabels","Hinterbeine"], a:0 },
      { t:"open", q:"Welche zwei Knochen bilden den Unterarm?", keys:[["=elle","ellen"],["speiche"]], muster:"Elle und Speiche." },
      { t:"mc", q:"Welcher Knochen sitzt direkt an der Schulter?", opts:["Fingerknochen","Oberarmknochen","Mittelhandknochen","Speiche"], a:1 },
      { t:"open", q:"Was bilden die Flugfedern?", keys:[["tragflae","tragfla","flaeche"]], muster:"Die Tragflächen für das Fliegen." },
      { t:"mc", q:"Wo stecken die Flugfedern?", opts:["Im Knochen","In der Haut der Flügel","Im Schnabel","In der Lunge"], a:1 },
      { t:"open", q:"Womit ist der Oberarmknochen beim Menschen gefüllt?", keys:[["mark"]], muster:"Mit Knochenmark." },
      { t:"mc", q:"Was ist im Oberarmknochen des Vogels?", opts:["Knochenmark","Ein Luftsack – der Knochen ist mit Luft gefüllt","Wasser","Federn"], a:1 },
      { t:"open", q:"Nenne eine Gemeinsamkeit von Vogelflügel und Menschenarm.", keys:[["knochen","oberarm","elle","speiche","hand","finger","gleich","gliedmass"]], muster:"Beide haben dieselben Knochen in derselben Reihenfolge: Oberarm, Elle und Speiche, Hand- und Fingerknochen." },
      { t:"mc", q:"Woraus bestehen die Federn?", opts:["Aus Knochen","Aus Horn","Aus Haaren","Aus Muskeln"], a:1 }
    ]},
    { type:"pick", id:"f6", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:[
      "Die Flügel sind zu {*Flugorganen|Laufbeinen} umgewandelte Gliedmaßen.",
      "Jeder Flügel besteht aus Oberarm-, {*Unterarm-|Oberschenkel-}, Hand- und Fingerknochen.",
      "Die Flugfedern stecken in der {*Haut|Lunge} der Flügel und bilden die {Luftsäcke|*Tragflächen}.",
      "Die Knochen des Menschen sind mit {Luft|*Knochenmark} gefüllt, die Knochen des Vogels mit {*Luft|Knochenmark}."
    ]},
    { type:"label", id:"f7", extra:true, title:"Vogelflügel beschriften – ohne Hilfe", diagram:"wing", mode:"write" },
    { type:"write", id:"f8", extra:true, title:"Gemeinsamkeiten und Unterschiede", prompt:"Beschreibe Gemeinsamkeiten und Unterschiede von Vogelflügel und Arm des Menschen.", keywords:["gleiche Knochen","Oberarm","Elle und Speiche","Hand- und Fingerknochen","Luft","Knochenmark","Federn"],
      muster:"Gemeinsam: Vogelflügel und Menschenarm haben dieselben Knochen in derselben Reihenfolge – Oberarmknochen, Elle und Speiche, Handwurzel-, Mittelhand- und Fingerknochen. Unterschiede: Die Knochen des Vogels sind hohl und mit Luft gefüllt, die des Menschen mit Knochenmark. Der Vogel hat nur wenige, kurze Finger. Am Flügel stecken Federn, die die Tragfläche bilden – der Arm des Menschen dient zum Greifen." }
  ],
  cards: [
    ["Flügel", "Zu Flugorganen umgewandelte Vordergliedmaßen."],
    ["Knochen im Flügel", "Oberarmknochen, Elle und Speiche, Handwurzel-, Mittelhand- und Fingerknochen."],
    ["Unterarm", "Besteht aus Elle und Speiche."],
    ["Flugfedern", "Stecken in der Haut der Flügel und bilden die Tragflächen."],
    ["Horn", "Sehr leichtes, festes Material – daraus bestehen Federn und Schnabelüberzug."],
    ["Flügel und Arm: gleich", "Dieselben Knochen in derselben Reihenfolge."],
    ["Flügel und Arm: verschieden", "Vogelknochen: hohl, mit Luft. Menschenknochen: mit Knochenmark."]
  ],
  test: [
    { t:"open", q:"Welche Gliedmaßen sind zu Flügeln umgebildet?", keys:[["vorder","arm"]], muster:"Die Vordergliedmaßen." },
    { t:"open", q:"Nenne die zwei Unterarmknochen.", keys:[["=elle","ellen"],["speiche"]], muster:"Elle und Speiche." },
    { t:"open", q:"Was bilden die Flugfedern?", keys:[["tragflae","tragfla","flaeche"]], muster:"Die Tragflächen." },
    { t:"open", q:"Womit sind die Knochen des Menschen gefüllt?", keys:[["mark"]], muster:"Mit Knochenmark." },
    { t:"open", q:"Wo stecken die Flugfedern?", keys:[["haut"]], muster:"In der Haut der Flügel." },
    { t:"mc", q:"Welche Reihenfolge stimmt – von der Schulter nach außen?", opts:["Oberarm – Elle/Speiche – Hand – Finger","Finger – Hand – Oberarm – Elle/Speiche","Elle/Speiche – Oberarm – Finger – Hand","Hand – Finger – Oberarm – Elle/Speiche"], a:0 },
    { t:"mc", q:"Was haben Vogelflügel und Menschenarm gemeinsam?", opts:["Beide haben Federn","Beide haben dieselben Knochen","Beide sind mit Luft gefüllt","Beide haben fünf Finger"], a:1 },
    { t:"mc", q:"Was ist anders beim Vogelknochen?", opts:["Er ist mit Knochenmark gefüllt","Er ist hohl und mit Luft gefüllt","Er ist aus Horn","Er ist besonders schwer"], a:1 },
    { t:"mc", q:"Was sind die Flügel?", opts:["Umgewandelte Gliedmaßen (Flugorgane)","Ausstülpungen der Lunge","Teile der Wirbelsäule","Große Schuppen"], a:0 },
    { t:"mc", q:"Woraus bestehen die Federn?", opts:["Aus Horn","Aus Knochen","Aus Knorpel","Aus Haut"], a:0 }
  ]
},
// ================================================================ 3
{
  id: "leichtbau", emoji: "🪶", color: "#7a5cc4", title: "Leichtbauweise",
  short: "Hohle Knochen, Luftsäcke, Schnabel, Verdauung",
  learn: `  <h3>⭐ Das Wichtigste</h3>
  <div class="box sum"><ul>
    <li><b>Knochen:</b> dünnwandig, hohl, mit Luft gefüllt – stabil durch knöcherne Verstrebungen.</li>
    <li><b>Hornschnabel</b> ohne Zähne; auch die Federn sind aus leichtem Horn.</li>
    <li><b>Luftsäcke:</b> Ausstülpungen der Lunge, bis in die Knochen. Der Vogel kann mehr Luft einatmen, als in seine Lunge passt.</li>
    <li><b>Schnelle Verdauung</b>, keine Harnblase – Kot und Urin werden häufig ausgeschieden.</li>
    <li><b>Eier</b> werden nacheinander gelegt; die Jungen entwickeln sich außerhalb des Körpers.</li>
    <li>Deshalb ist ein Vogel <b>leichter als ein etwa gleich großes Säugetier</b>.</li>
  </ul></div>

  <div class="box def">Damit ein Vogel fliegen kann, muss er <b>leicht gebaut</b> sein. Man spricht von der <b>Leichtbauweise</b> der Vögel.</div>

  <h3>Hohle Knochen</h3>
  <p>Die Kohlmeise besitzt <b>dünnwandige, hohle Knochen</b>. Sie sind nicht wie Säugetierknochen mit <b>Knochenmark</b> gefüllt, sondern mit <b>Luft</b>. Die leichten Knochen werden durch <b>knöcherne Verstrebungen</b> verstärkt und sind daher <b>stabil</b>.</p>
  <div class="dg" data-d="bones"></div>
  <div class="box tip">💡 <b>Leicht, aber stabil:</b> leicht, weil hohl und mit Luft gefüllt – stabil, weil innen knöcherne Verstrebungen sind.</div>

  <h3>Schnabel und Federn aus Horn</h3>
  <p>Der Schnabel ist <b>zahnlos</b> und mit <b>Horn</b> überzogen (<b>Hornschnabel</b>). Auch die <b>Federn</b> bestehen aus diesem sehr leichten, festen Material.</p>

  <h3>Atmung mit Luftsäcken</h3>
  <p>Die Lunge von Vögeln unterscheidet sich von den Lungen anderer Wirbeltiere durch ihre <b>Luftsäcke</b>. Das sind <b>Ausstülpungen der Lunge</b>, die zwischen den inneren Organen liegen. Sie erstrecken sich sogar <b>bis in die Knochen</b> (Luftsack im Oberarmknochen).</p>
  <p>Beim Atmen werden neben den Lungen auch die Luftsäcke mit Luft gefüllt. Deshalb kann ein Vogel <b>mehr Luft einatmen, als in seine Lungen passt</b>.</p>
  <div data-w="lungs"></div>

  <h3>Ernährung</h3>
  <p>Vögel <b>verdauen ihre Nahrung schnell</b>. Kot und Urin werden häufig ausgeschieden. Eine <b>Harnblase</b>, in der sich Urin sammeln könnte, <b>fehlt</b> ihnen.</p>

  <h3>Fortpflanzung</h3>
  <p>Die Eier werden im Körper des Weibchens gebildet und <b>nacheinander gelegt</b>. Die Jungtiere entwickeln sich im Ei <b>außerhalb des Körpers</b> des Weibchens (im Nest). So bleibt das Körpergewicht auch während der Fortpflanzungszeit <b>niedrig</b>.</p>

  <h3>Merkmale, die das Fliegen ermöglichen</h3>
  <table class="tbl fintbl">
    <tr><td>Vordergliedmaßen</td><td>Sie sind zu Flügeln umgebildet. Die Federn sind die Tragflächen.</td></tr>
    <tr><td>Knochen</td><td>Sie sind dünnwandig, hohl und mit Luft gefüllt. Sie sind stabil durch die knöchernen Verstrebungen.</td></tr>
    <tr><td>Brustbein</td><td>Am großen Brustbein setzen die kräftigen Flugmuskeln an.</td></tr>
  </table>
`,
  practice: [
    { type:"label", id:"l1", title:"Lunge mit Luftsäcken beschriften", diagram:"lungs" },
    { type:"label", id:"l2", title:"Knochen im Längsschnitt", diagram:"bones" },
    { type:"sort", id:"l3", title:"Merkmale erläutern", prompt:"Wie auf dem Arbeitsblatt: Welche Erklärung passt zu welchem Merkmal?",
      cats:[["vg","Vordergliedmaßen"],["kn","Knochen"],["bb","Brustbein"],["sch","Schnabel"],["ver","Verdauung"],["ei","Fortpflanzung"]],
      items:[["Sie sind zu Flügeln umgebildet.","vg"],["Die Federn bilden die Tragflächen.","vg"],["Sie sind dünnwandig, hohl und mit Luft gefüllt.","kn"],["Knöcherne Verstrebungen machen sie stabil.","kn"],["Hier setzen die kräftigen Flugmuskeln an.","bb"],["Er ist zahnlos und mit Horn überzogen.","sch"],["Die Nahrung wird schnell verdaut.","ver"],["Es gibt keine Harnblase.","ver"],["Die Eier werden nacheinander gelegt.","ei"],["Die Jungen entwickeln sich im Ei außerhalb des Körpers.","ei"]] },
    { type:"sort", id:"l4", title:"Macht es den Vogel leichter?", prompt:"Hilft das Merkmal dem Vogel, leicht zu sein?",
      cats:[["ja","✅ Ja – macht leichter"],["nein","❌ Nein – das hat ein Vogel nicht"]],
      items:[["Hohle, luftgefüllte Knochen","ja"],["Hornschnabel ohne Zähne","ja"],["Keine Harnblase","ja"],["Luftsäcke","ja"],["Eier werden nacheinander gelegt","ja"],["Knochen voller Knochenmark","nein"],["Schwere Zähne im Maul","nein"],["Junge wachsen lange im Bauch heran","nein"]] },
    { type:"quiz", id:"l5", title:"Fragen zur Leichtbauweise", questions:[
      { t:"open", q:"Wie sind die Knochen der Vögel gebaut? Nenne zwei Merkmale.", keys:[["hohl","duennwand","duenn","luft","leicht"]], min:2, muster:"Sie sind dünnwandig, hohl und mit Luft gefüllt." },
      { t:"mc", q:"Womit sind die Knochen von Säugetieren gefüllt?", opts:["Mit Luft","Mit Knochenmark","Mit Wasser","Mit Horn"], a:1 },
      { t:"open", q:"Was macht die hohlen Vogelknochen trotzdem stabil?", keys:[["verstreb","strebe"]], muster:"Die knöchernen Verstrebungen." },
      { t:"mc", q:"Wie ist der Schnabel der Vögel?", opts:["Mit vielen Zähnen","Zahnlos und mit Horn überzogen","Aus Knochenmark","Aus Federn"], a:1 },
      { t:"open", q:"Aus welchem leichten, festen Material bestehen die Federn?", keys:[["horn"]], muster:"Aus Horn." },
      { t:"mc", q:"Welches Organ fehlt den Vögeln?", opts:["Die Lunge","Das Herz","Die Harnblase","Der Magen"], a:2 },
      { t:"open", q:"Wie schnell verdauen Vögel ihre Nahrung?", keys:[["schnell"]], muster:"Schnell – Kot und Urin werden häufig ausgeschieden." },
      { t:"mc", q:"Wo entwickeln sich die Jungtiere der Vögel?", opts:["Im Bauch des Weibchens","Im Ei außerhalb des Körpers","Im Wasser","In der Luft"], a:1 },
      { t:"open", q:"Warum bleibt das Gewicht des Weibchens auch in der Fortpflanzungszeit niedrig?", keys:[["=ei","=eier","=eiern","nacheinander","ausserhalb","nest"]], muster:"Die Eier werden nacheinander gelegt und die Jungen entwickeln sich im Ei außerhalb des Körpers." },
      { t:"mc", q:"Warum ist ein Vogel leichter als ein etwa gleich großes Säugetier?", opts:["Wegen hohler Knochen, Hornschnabel, fehlender Harnblase und Eiern","Weil er kleiner ist","Weil er weniger frisst","Weil er Federn statt Haut hat"], a:0 }
    ]},
    { type:"quiz", id:"l6", title:"Fragen zu den Luftsäcken", questions:[
      { t:"open", q:"Wodurch unterscheidet sich die Lunge der Vögel von der anderer Wirbeltiere?", keys:[["luftsa"]], muster:"Durch die Luftsäcke." },
      { t:"mc", q:"Was sind Luftsäcke?", opts:["Ausstülpungen der Lunge","Teile des Magens","Große Federn","Hohle Zähne"], a:0 },
      { t:"open", q:"Bis wohin erstrecken sich die Luftsäcke sogar?", keys:[["knochen"]], muster:"Bis in die Knochen (z. B. in den Oberarmknochen)." },
      { t:"mc", q:"Was passiert beim Einatmen?", opts:["Nur die Lunge füllt sich mit Luft","Lunge und Luftsäcke füllen sich mit Luft","Die Knochen füllen sich mit Knochenmark","Die Harnblase füllt sich"], a:1 },
      { t:"open", q:"Was kann ein Vogel dank der Luftsäcke?", keys:[["mehr luft","mehr"]], muster:"Er kann mehr Luft einatmen, als in seine Lungen passt." },
      { t:"mc", q:"Wo liegen die Luftsäcke?", opts:["Zwischen den inneren Organen","Außen auf den Federn","Im Schnabel","In den Füßen"], a:0 }
    ]},
    { type:"pick", id:"l7", title:"Lückentext Leichtbauweise", prompt:"Tippe das passende Wort an.", lines:[
      "Die Knochen der Vögel sind {dick|*dünnwandig} und {*hohl|voll}.",
      "Sie sind mit {Knochenmark|*Luft} gefüllt.",
      "{*Knöcherne Verstrebungen|Federn} machen die Knochen stabil.",
      "Der Schnabel ist {*zahnlos|voller Zähne} und mit Horn überzogen.",
      "Vögel haben keine {Lunge|*Harnblase}."
    ]},
    { type:"write", id:"l8", extra:true, title:"Leicht, aber stabil", prompt:"Erkläre, warum Vogelknochen leicht, aber stabil sind.", keywords:["dünnwandig","hohl","Luft","kein Knochenmark","Verstrebungen","stabil"],
      muster:"Vogelknochen sind dünnwandig und hohl. Sie sind nicht mit Knochenmark gefüllt, sondern mit Luft – deshalb sind sie leicht. Innen sind sie durch knöcherne Verstrebungen verstärkt – deshalb sind sie trotzdem stabil." },
    { type:"write", id:"l9", extra:true, title:"Leichter als ein Säugetier", prompt:"Erkläre, weshalb ein Vogel leichter ist als ein etwa gleich großes Säugetier.", keywords:["hohle Knochen","Luft","Hornschnabel","keine Zähne","keine Harnblase","Eier","Luftsäcke"],
      muster:"Ein Vogel hat hohle, luftgefüllte Knochen statt Knochen mit Knochenmark. Sein Schnabel ist aus leichtem Horn und hat keine Zähne. Er verdaut schnell und hat keine Harnblase. Die Jungen wachsen nicht im Bauch heran, sondern im Ei außerhalb des Körpers. Außerdem hat er Luftsäcke, die bis in die Knochen reichen." }
  ],
  cards: [
    ["Leichtbauweise", "Damit ein Vogel fliegen kann, muss er leicht gebaut sein."],
    ["Vogelknochen", "Dünnwandig, hohl, mit Luft gefüllt – stabil durch knöcherne Verstrebungen."],
    ["Säugetierknochen", "Mit Knochenmark gefüllt."],
    ["Hornschnabel", "Zahnlos und mit Horn überzogen – leicht."],
    ["Luftsäcke", "Ausstülpungen der Lunge zwischen den Organen, bis in die Knochen."],
    ["Atmen mit Luftsäcken", "Lunge und Luftsäcke füllen sich – der Vogel atmet mehr Luft ein, als in die Lunge passt."],
    ["Verdauung", "Schnell; Kot und Urin werden häufig ausgeschieden."],
    ["Harnblase", "Fehlt den Vögeln – so wird kein Urin gesammelt."],
    ["Eier", "Werden nacheinander gelegt; die Jungen entwickeln sich außerhalb des Körpers."]
  ],
  test: [
    { t:"open", q:"Womit sind die Knochen der Vögel gefüllt?", keys:[["luft"]], muster:"Mit Luft." },
    { t:"open", q:"Was macht die hohlen Knochen stabil?", keys:[["verstreb","strebe"]], muster:"Knöcherne Verstrebungen." },
    { t:"open", q:"Wie heißen die Ausstülpungen der Vogellunge?", keys:[["luftsa"]], muster:"Luftsäcke." },
    { t:"open", q:"Welches Organ fehlt den Vögeln?", keys:[["harnblase","blase"]], muster:"Die Harnblase." },
    { t:"open", q:"Womit ist der Schnabel überzogen?", keys:[["horn"]], muster:"Mit Horn." },
    { t:"mc", q:"Womit sind Säugetierknochen gefüllt?", opts:["Mit Luft","Mit Knochenmark","Mit Horn","Mit Federn"], a:1 },
    { t:"mc", q:"Warum kann ein Vogel mehr Luft einatmen, als in seine Lunge passt?", opts:["Weil sich auch die Luftsäcke füllen","Weil er einen großen Schnabel hat","Weil er schnell verdaut","Weil er Federn hat"], a:0 },
    { t:"mc", q:"Wie verdauen Vögel ihre Nahrung?", opts:["Sehr langsam","Schnell","Gar nicht","Nur nachts"], a:1 },
    { t:"mc", q:"Wo entwickeln sich die jungen Vögel?", opts:["Im Bauch der Mutter","Im Ei außerhalb des Körpers","In der Harnblase","Im Wasser"], a:1 },
    { t:"mc", q:"Welches Merkmal macht den Vogel NICHT leichter?", opts:["Hohle Knochen","Hornschnabel ohne Zähne","Fehlende Harnblase","Das starre Skelett"], a:3 }
  ]
}
];

// ================= GROSSER ABSCHLUSSTEST =================
const FINAL_EXAM = {
  minutes: 35,
  grades: [[96,1,"sehr gut"],[80,2,"gut"],[60,3,"befriedigend"],[45,4,"ausreichend"],[16,5,"mangelhaft"],[0,6,"ungenügend"]],
  sections: [
  { title:"Körperbau und Skelett", emoji:"🐦", ch:"koerperbau", tasks:[
    { t:"label", pts:6, q:"Schreibe zu jeder Nummer den Namen des Knochens.", diagram:"skeleton", items:["schnabel","schaedel","wirbel","gabel","brust","becken"] },
    { t:"open", pts:1, q:"Welche Körperform haben Vögel?", keys:[["stromlini","spindel"]], muster:"Stromlinienförmig." },
    { t:"mc", pts:1, q:"Was bewirkt die Stromlinienform?", opts:["Sie bietet der Luft wenig Widerstand","Sie macht den Vogel schwerer","Sie wärmt den Vogel","Sie hilft beim Verdauen"], a:0 },
    { t:"open", pts:1, q:"Warum gehören Vögel zu den Wirbeltieren?", keys:[["wirbelsaeul","wirbelsaul","wirbel"]], muster:"Weil sie eine Wirbelsäule haben." },
    { t:"mc", pts:1, q:"Welche Wirbel sind beim Vogel nicht verwachsen?", opts:["Die Halswirbel","Die Brustwirbel","Die Beckenwirbel","Alle sind verwachsen"], a:0 },
    { t:"open", pts:1, q:"Wozu ist das starre Skelett gut?", keys:[["stabil","fest","starr"]], muster:"Der Körper bleibt beim Fliegen stabil." },
    { t:"mc", pts:1, q:"Womit sind die Rippen fest verbunden?", opts:["Mit dem Brustbein","Mit dem Schädel","Mit den Flügeln","Mit dem Schnabel"], a:0 },
    { t:"open", pts:1, q:"Was setzt am großen Brustbein an?", keys:[["muskel"]], muster:"Die kräftigen Flugmuskeln." },
    { t:"mc", pts:1, q:"Welche Körperteile haben keine Federn?", opts:["Füße und Schnabel","Flügel und Schwanz","Brust und Rücken","Kopf und Hals"], a:0 },
    { t:"sort", pts:3, q:"Ordne die Knochen dem richtigen Körperteil zu.", cats:[["k","Kopf"],["r","Rumpf"],["f","Flügel"],["b","Bein"]], items:[["Schädel","k"],["Brustbein","r"],["Becken","r"],["Speiche","f"],["Fingerknochen","f"],["Zehenknochen","b"]] },
    { t:"open", pts:1, q:"Wie heißt der Knochen zwischen Unterschenkelknochen und Zehenknochen?", keys:[["mittelfuss","mittelfus"]], muster:"Mittelfußknochen." },
    { t:"mc", pts:1, q:"Welcher Knochen gehört zum Rumpf?", opts:["Gabelbein","Elle","Zehenknochen","Speiche"], a:0 },
    { t:"open", pts:1, q:"Was haben alle Vögel auf ihrer Haut?", keys:[["feder"]], muster:"Ein Federkleid." },
    { t:"mc", pts:1, q:"Welcher Satz stimmt?", opts:["Das Skelett der Vögel ist starr","Vögel haben keine Wirbelsäule","Die Flugmuskeln setzen am Becken an","Vögel haben Zähne"], a:0 },
    { t:"pick", pts:2, q:"Wirbelsäule: Tippe jeweils das richtige Wort an.", lines:["Bis auf die {*Halswirbel|Schwanzwirbel} sind alle Wirbel verwachsen. Die Wirbelsäule bildet eine {weiche|*starre} Achse."] },
    { t:"open", pts:1, q:"Welcher Knochen bildet den vorderen Teil des Kopfes und hat keine Zähne?", keys:[["schnabel"]], muster:"Der Hornschnabel." },
    { t:"mc", pts:1, q:"Welcher Knochen gehört zum Flügel?", opts:["Elle","Becken","Schädel","Zehenknochen"], a:0 }
  ]},
  { title:"Die Flügel", emoji:"🕊️", ch:"fluegel", tasks:[
    { t:"label", pts:6, q:"Beschrifte den Vogelflügel.", diagram:"wing", items:["oberarm","speiche","elle","handwurzel","mittelhand","finger"] },
    { t:"open", pts:1, q:"Welche Gliedmaßen sind beim Vogel zu Flügeln umgebildet?", keys:[["vorder","arm"]], muster:"Die Vordergliedmaßen." },
    { t:"mc", pts:1, q:"Was sind die Flügel?", opts:["Zu Flugorganen umgewandelte Gliedmaßen","Ausstülpungen der Lunge","Teile des Schnabels","Große Federn ohne Knochen"], a:0 },
    { t:"open", pts:2, q:"Nenne die beiden Unterarmknochen.", keys:[["=elle","ellen"],["speiche"]], muster:"Elle und Speiche." },
    { t:"order", pts:2, q:"Bringe die Knochen in die richtige Reihenfolge – von der Schulter nach außen.", items:["Oberarmknochen","Elle und Speiche","Handwurzelknochen","Mittelhandknochen","Fingerknochen"] },
    { t:"mc", pts:1, q:"Was bilden die Flugfedern?", opts:["Die Tragflächen","Die Luftsäcke","Den Schnabel","Das Brustbein"], a:0 },
    { t:"open", pts:1, q:"Wo stecken die Flugfedern?", keys:[["haut"]], muster:"In der Haut der Flügel." },
    { t:"mc", pts:1, q:"Woraus bestehen Federn?", opts:["Aus Horn","Aus Knochen","Aus Knochenmark","Aus Muskeln"], a:0 },
    { t:"open", pts:1, q:"Womit ist der Oberarmknochen des Menschen gefüllt?", keys:[["mark"]], muster:"Mit Knochenmark." },
    { t:"mc", pts:1, q:"Was befindet sich im Oberarmknochen des Vogels?", opts:["Ein Luftsack","Knochenmark","Eine Harnblase","Muskeln"], a:0 },
    { t:"sort", pts:3, q:"Gilt das nur für den Vogel, nur für den Menschen oder für beide?", cats:[["v","nur Vogel"],["m","nur Mensch"],["b","beide"]], items:[["Oberarmknochen","b"],["Elle und Speiche","b"],["Knochen mit Luft gefüllt","v"],["Federn als Tragfläche","v"],["Knochen mit Knochenmark","m"],["fünf bewegliche Finger","m"]] },
    { t:"open", pts:1, q:"Nenne eine Gemeinsamkeit von Vogelflügel und Menschenarm.", keys:[["knochen","oberarm","elle","speiche","hand","finger","gleich","gliedmass"]], muster:"Beide haben dieselben Knochen: Oberarm, Elle und Speiche, Hand- und Fingerknochen." },
    { t:"mc", pts:1, q:"Welcher Knochen liegt zwischen Handwurzel- und Fingerknochen?", opts:["Mittelhandknochen","Oberarmknochen","Elle","Speiche"], a:0 },
    { t:"open", pts:1, q:"Wie heißt der Knochen, der direkt an der Schulter sitzt?", keys:[["oberarm"]], muster:"Der Oberarmknochen." },
    { t:"mc", pts:1, q:"Welcher Unterschied stimmt?", opts:["Vogelknochen sind hohl und mit Luft gefüllt, Menschenknochen mit Knochenmark","Menschenknochen sind hohl, Vogelknochen voll","Der Vogel hat keinen Oberarmknochen","Der Mensch hat keine Elle"], a:0 },
    { t:"pick", pts:2, q:"Flügel: Tippe jeweils das richtige Wort an.", lines:["Die Flügel sind zu {*Flugorganen|Laufbeinen} umgewandelte Gliedmaßen. Die Federn bilden die {Luftsäcke|*Tragflächen}."] }
  ]},
  { title:"Leichtbauweise", emoji:"🪶", ch:"leichtbau", tasks:[
    { t:"label", pts:4, q:"Beschrifte die Lunge mit den Luftsäcken.", diagram:"lungs" },
    { t:"open", pts:1, q:"Womit sind Vogelknochen gefüllt?", keys:[["luft"]], muster:"Mit Luft." },
    { t:"mc", pts:1, q:"Wie sind Vogelknochen gebaut?", opts:["Dünnwandig und hohl","Dick und voller Knochenmark","Weich wie Knorpel","Aus Horn"], a:0 },
    { t:"open", pts:1, q:"Was macht die leichten Knochen stabil?", keys:[["verstreb","strebe"]], muster:"Knöcherne Verstrebungen." },
    { t:"mc", pts:1, q:"Womit sind Säugetierknochen gefüllt?", opts:["Mit Knochenmark","Mit Luft","Mit Wasser","Mit Horn"], a:0 },
    { t:"open", pts:1, q:"Wie heißen die Ausstülpungen der Vogellunge?", keys:[["luftsa"]], muster:"Luftsäcke." },
    { t:"mc", pts:1, q:"Wo liegen die Luftsäcke?", opts:["Zwischen den inneren Organen und bis in die Knochen","Nur im Schnabel","Außen am Flügel","Im Magen"], a:0 },
    { t:"open", pts:1, q:"Was kann ein Vogel dank der Luftsäcke beim Einatmen?", keys:[["mehr"]], muster:"Mehr Luft einatmen, als in seine Lungen passt." },
    { t:"mc", pts:1, q:"Wie ist der Schnabel gebaut?", opts:["Zahnlos und mit Horn überzogen","Mit vielen Zähnen","Aus hohlen Knochen ohne Überzug","Aus Federn"], a:0 },
    { t:"open", pts:1, q:"Welches Organ fehlt den Vögeln?", keys:[["harnblase","blase"]], muster:"Die Harnblase." },
    { t:"mc", pts:1, q:"Wie verdauen Vögel ihre Nahrung?", opts:["Schnell","Sehr langsam","Gar nicht","Nur im Winter"], a:0 },
    { t:"open", pts:1, q:"Wo entwickeln sich die Jungtiere?", keys:[["=ei","=eiern","=eier","ausserhalb","nest"]], muster:"Im Ei außerhalb des Körpers des Weibchens." },
    { t:"mc", pts:1, q:"Wie werden die Eier gelegt?", opts:["Nacheinander","Alle auf einmal","Gar nicht – die Jungen werden lebend geboren","Nur ein einziges Ei im Leben"], a:0 },
    { t:"sort", pts:3, q:"Ordne jedes Merkmal zu.", cats:[["kn","Knochen"],["sch","Schnabel"],["ver","Verdauung"]], items:[["hohl und mit Luft gefüllt","kn"],["knöcherne Verstrebungen","kn"],["zahnlos, mit Horn überzogen","sch"],["keine Harnblase","ver"],["Nahrung wird schnell verdaut","ver"]] },
    { t:"pick", pts:3, q:"Knochen: Tippe jeweils das richtige Wort an.", lines:["Die Knochen der Vögel sind {dick|*dünnwandig}, hohl und mit {Knochenmark|*Luft} gefüllt. Sie sind stabil durch {Federn|*Verstrebungen}."] },
    { t:"mc", pts:1, q:"Warum ist ein Vogel leichter als ein gleich großes Säugetier?", opts:["Hohle Knochen, Hornschnabel, keine Harnblase, Eier","Er frisst weniger","Er hat weniger Federn","Er hat keine Wirbelsäule"], a:0 },
    { t:"open", pts:1, q:"Aus welchem leichten, festen Material sind Schnabelüberzug und Federn?", keys:[["horn"]], muster:"Aus Horn." }
  ]}
  ]
};
