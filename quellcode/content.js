// ================= INHALTE: NaWi – Die Fische =================
// Quelle: Arbeitshefte, Arbeitsblätter und Schulbuchseiten der Kinder (Klasse 5/6).
// Fragetypen: mc = Auswahl, open = offene Frage (keys: alle Gruppen müssen vorkommen; Alternative mit "=" am Anfang = exaktes Wort)
// Übungstypen: quiz, sort, order, label (Bild beschriften), pick (richtiges Wort wählen / durchstreichen), write

const CHAPTERS = [
// ================================================================ 1
{
  id: "aufbau", emoji: "🐟", color: "#1f8a9e", title: "Aufbau des Fisches und die Flossen",
  short: "Körperbau, Flossen, Haut und Sinnesorgane",
  learn: `
  <div class="box def">Der Körper eines Fisches lässt sich in drei Abschnitte einteilen: <b>Kopf</b>, <b>Rumpf</b> und <b>Schwanz</b>.</div>
  <div class="dg" data-d="fishSections"></div>
  <p class="small">Auf einem Arbeitsblatt heißt der mittlere Abschnitt „Körper“ – gemeint ist dasselbe wie „Rumpf“.</p>

  <h3>Die stromlinienförmige Gestalt</h3>
  <p>Fische haben eine <b>stromlinienförmige</b> (spindelförmige) Gestalt. Dadurch können sie <b>ohne viel Widerstand</b> durchs Wasser gleiten.</p>
  <div class="box tip">🧪 <b>Euer Versuch:</b> Warum haben fast alle Fische eine ähnliche Form? Ihr habt Figuren aus Knete in verschiedenen Formen in ein Rohr mit Wasser fallen lassen. Ergebnis: Die <b>spindelförmige</b> Figur sinkt am schnellsten, weil sie den geringsten Wasserwiderstand hat.</div>

  <h3>Die Flossen und ihre Aufgaben</h3>
  <div class="dg" data-d="fish" data-items="ruecken,schwanz,after,bauch,brust"></div>
  <table class="tbl fintbl">
    <tr><th>Flosse</th><th>Aufgabe</th></tr>
    <tr><td>Schwanzflosse</td><td><b>Antrieb</b> (Hauptantrieb): Sie drückt das Wasser zur Seite und bewegt den Fisch so vorwärts. Der Fisch wird schlängelnd vorwärts getrieben.</td></tr>
    <tr><td>Brustflossen und Bauchflossen</td><td><b>Steuerung</b>: Sie lenken den Fisch durch das Wasser.</td></tr>
    <tr><td>Rückenflosse und Afterflosse</td><td><b>Gleichgewicht</b>: Sie verhindern, dass der Fisch seitlich „umkippt“.</td></tr>
  </table>
  <div class="box tip">💡 Merkhilfe: <b>Schwanz</b> = Motor · <b>Brust und Bauch</b> = Lenkrad · <b>Rücken und After</b> = Gleichgewicht.<br>Die <b>Brustflossen</b> und <b>Bauchflossen</b> sind <b>doppelt (paarig)</b> vorhanden – auf jeder Körperseite eine.</div>

  <h3>Das Seitenlinienorgan</h3>
  <p>An beiden Seiten des Körpers haben Fische eine Linie aus feinen Poren. Sie zieht sich vom Kopf bis zur Schwanzflosse und heißt <b>Seitenlinienorgan</b>. Die Poren führen zu <b>Sinneszellen</b> unter der Haut.</p>
  <p>Bewegt sich etwas im Wasser, werden die Sinneszellen gereizt. So nehmen Fische schon <b>kleinste Bewegungen in der Wasserströmung</b> wahr (sie spüren Druckveränderungen). Damit können sie <b>Beute oder Feinde erkennen</b> und <b>Hindernissen ausweichen</b> – auch in trübem Wasser.</p>

  <h3>Weitere Sinnesorgane</h3>
  <ul>
    <li>Die <b>Augen</b> sitzen seitlich am Kopf. So kann der Fisch gut nach vorn und nach hinten sehen.</li>
    <li>Mit den <b>Geschmacksknospen am Mund</b> spürt der Fisch seine Nahrung im Wasser auf.</li>
  </ul>

  <h3>Die Haut: Schuppen und Schleim</h3>
  <div class="dg" data-d="fish" data-items="schuppen,seitenlinie,kiemendeckel"></div>
  <ul>
    <li>Die <b>Schuppen</b> liegen <b>dachziegelartig</b> übereinander und zeigen <b>entgegen der Schwimmrichtung</b> nach hinten. Sie schützen den Körper vor Verletzungen.</li>
    <li>Die Schuppen sind von einer <b>Schleimschicht</b> bedeckt. Dadurch gibt es <b>weniger Reibung</b> und der Wasserwiderstand wird verringert.</li>
    <li>Die harten <b>Kiemendeckel</b> schützen die empfindlichen Kiemen vor Verletzungen.</li>
  </ul>

  <h3>Fische sind wechselwarm</h3>
  <p>Die Körpertemperatur der Fische hängt von der <b>Wassertemperatur</b> ab. Im Winter verfallen die Fische am Grund des Gewässers in eine <b>Kältestarre</b>; ihre Körpertemperatur sinkt stark ab. Man nennt Fische deshalb <b>wechselwarme Tiere</b>.</p>

  <h3>Alles auf einen Blick</h3>
  <div class="dg" data-d="fish"></div>
  <h3>⭐ Das Wichtigste für Montag</h3>
  <div class="box sum"><ul><li>Der Fischkörper hat drei Abschnitte: <b>Kopf, Rumpf und Schwanz</b>. Die <b>stromlinienförmige</b> Gestalt sorgt für wenig Wasserwiderstand.</li><li><b>Schwanzflosse</b> = Antrieb · <b>Brust- und Bauchflossen</b> (paarig) = Steuerung · <b>Rücken- und Afterflosse</b> = Gleichgewicht.</li><li><b>Seitenlinienorgan</b>: Poren führen zu Sinneszellen – der Fisch spürt kleinste Bewegungen im Wasser (Beute, Feinde, Hindernisse).</li><li><b>Schuppen</b> liegen dachziegelartig und schützen; der <b>Schleim</b> verringert die Reibung. <b>Kiemendeckel</b> schützen die Kiemen.</li><li>Fische sind <b>wechselwarm</b>; im Winter fallen sie am Grund in <b>Kältestarre</b>.</li></ul></div>`,
  practice: [
    { type:"label", id:"a1", title:"Beschrifte den Fisch", diagram:"fish" },
    { type:"label", id:"a2", title:"Kopf, Rumpf und Schwanz", diagram:"fishSections" },
    { type:"sort", id:"a3", title:"Welche Aufgabe hat …?", prompt:"Tippe einen Körperteil an und dann die passende Aufgabe.",
      cats:[["steuer","Sie sind für die Steuerung des Körpers zuständig."],["umkipp","Sie verhindern, dass der Fisch seitlich „umkippt“."],["antrieb","Damit wird der Fisch schlängelnd vorwärts getrieben."],["sinn","Damit kann der Fisch Beute oder Feinde erkennen."],["schutz","Sie schützen den Körper des Fisches vor Verletzungen."],["kiemen","Sie schützen die empfindlichen Kiemen vor Verletzungen."]],
      items:[["Rückenflosse","umkipp"],["Afterflosse","umkipp"],["Brustflossen","steuer"],["Bauchflossen","steuer"],["Schwanzflosse","antrieb"],["Seitenlinienorgan","sinn"],["Schuppen","schutz"],["Kiemendeckel","kiemen"]] },
    { type:"sort", id:"a4", extra:true, title:"Antrieb, Steuerung oder Gleichgewicht?", prompt:"Wie auf dem Arbeitsblatt: Ordne jede Flosse ihrer Aufgabe zu.",
      cats:[["a","Antrieb"],["s","Steuerung"],["g","Gleichgewicht"]],
      items:[["Schwanzflosse","a"],["Brustflosse","s"],["Bauchflosse","s"],["Rückenflosse","g"],["Afterflosse","g"]] },
    { type:"quiz", id:"a5", title:"Fragen zum Körperbau", questions:[
      { t:"open", q:"In welche drei Abschnitte lässt sich der Körper eines Fisches einteilen?", keys:[["kopf"],["rumpf","koerper"],["schwanz"]], muster:"Kopf, Rumpf und Schwanz." },
      { t:"mc", q:"Warum kann ein Fisch ohne viel Widerstand durchs Wasser gleiten?", opts:["Weil er sehr schwer ist","Wegen seiner stromlinienförmigen Gestalt","Weil er viele Flossen hat","Weil er Kiemen hat"], a:1 },
      { t:"open", q:"Welche Flosse ist der Hauptantrieb des Fisches?", keys:[["schwanzflos"]], muster:"Die Schwanzflosse." },
      { t:"mc", q:"Wie bewegt die Schwanzflosse den Fisch vorwärts?", opts:["Sie drückt das Wasser zur Seite","Sie saugt Wasser an","Sie dreht sich wie ein Propeller","Sie stößt Luft aus"], a:0 },
      { t:"open", q:"Welche Flossen sind doppelt (paarig) vorhanden?", keys:[["brust"],["bauch"]], muster:"Die Brustflossen und die Bauchflossen." },
      { t:"mc", q:"Wozu dienen die Brustflossen und die Bauchflossen?", opts:["Zum Atmen","Zum Lenken (Steuern)","Als Hauptantrieb","Zum Fressen"], a:1 },
      { t:"open", q:"Mit welchen zwei Flossen hält der Fisch das Gleichgewicht?", keys:[["rueckenflos","rueckenflos","ruecken"],["afterflos","after"]], muster:"Mit der Rückenflosse und der Afterflosse." },
      { t:"mc", q:"Was würde passieren, wenn ein Fisch keine Rücken- und Afterflosse hätte?", opts:["Er könnte nicht mehr atmen","Er würde seitlich umkippen","Er könnte nicht mehr sehen","Er würde schneller schwimmen"], a:1 },
      { t:"open", q:"Euer Versuch mit Knete: Welche Form sank im Wasser am schnellsten?", keys:[["spindel","stromlini","fischform"]], muster:"Die spindelförmige (stromlinienförmige) Form." },
      { t:"mc", q:"Wo liegt die Afterflosse?", opts:["Oben auf dem Rücken","Hinten am Schwanz","Unten am Bauch, kurz vor dem Schwanz","Direkt hinter dem Kopf"], a:2 }
    ]},
    { type:"quiz", id:"a6", title:"Haut, Sinne und Körpertemperatur", questions:[
      { t:"open", q:"Wie heißt die Linie aus feinen Poren an beiden Körperseiten des Fisches?", keys:[["seitenlini"]], muster:"Das Seitenlinienorgan." },
      { t:"mc", q:"Wozu führen die Poren des Seitenlinienorgans?", opts:["Zu den Kiemen","Zu Sinneszellen unter der Haut","Zur Schwimmblase","Zum Magen"], a:1 },
      { t:"open", q:"Wozu dient den Fischen das Seitenlinienorgan?", keys:[["bewegung","stroemung","druck","reiz","beute","feind","hindernis","wahrnehm","spuer"]], muster:"Damit nimmt der Fisch kleinste Bewegungen (Druckveränderungen) im Wasser wahr – so erkennt er Beute, Feinde und Hindernisse." },
      { t:"mc", q:"Wie sind die Schuppen eines Fisches angeordnet?", opts:["Kreuz und quer","Dachziegelartig, entgegen der Schwimmrichtung","Nebeneinander wie ein Schachbrett","Nur am Kopf"], a:1 },
      { t:"open", q:"Welchen Vorteil hat die Schleimschicht auf den Schuppen?", keys:[["reibung","widerstand","gleit","rutsch"]], muster:"Sie verringert die Reibung – der Wasserwiderstand wird kleiner." },
      { t:"mc", q:"Was schützen die harten Kiemendeckel?", opts:["Die Augen","Die empfindlichen Kiemen","Die Schwimmblase","Die Eier"], a:1 },
      { t:"open", q:"Warum kann eine Forelle gut nach vorn und nach hinten sehen?", keys:[["seitlich","seite"]], muster:"Weil ihre Augen seitlich am Kopf sitzen." },
      { t:"mc", q:"Womit spürt die Forelle ihre Nahrung im Wasser auf?", opts:["Mit der Afterflosse","Mit den Geschmacksknospen am Mund","Mit den Schuppen","Mit der Schwimmblase"], a:1 },
      { t:"open", q:"Was passiert mit den Fischen im Winter?", keys:[["kaeltestarr","starre","starr"]], muster:"Sie verfallen am Grund des Gewässers in eine Kältestarre; ihre Körpertemperatur sinkt stark ab." },
      { t:"mc", q:"Was bedeutet „wechselwarm“?", opts:["Die Körpertemperatur ist immer gleich","Die Körpertemperatur hängt von der Wassertemperatur ab","Der Fisch wechselt seine Farbe","Der Fisch schwimmt mal warm, mal kalt"], a:1 }
    ]},
    { type:"pick", id:"a7", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt. Die falschen werden durchgestrichen.", lines:[
      "Der Körper eines Fisches lässt sich in Kopf, {*Rumpf|Flosse} und Schwanz einteilen.",
      "Die {Rückenflosse|*Schwanzflosse} dient dem Fisch als Hauptantrieb.",
      "Brust- und Bauchflossen dienen dem Fisch zum {*Lenken|Atmen}.",
      "Mit der Rückenflosse und der Afterflosse hält der Fisch das {Tempo|*Gleichgewicht}.",
      "Das Seitenlinienorgan zieht sich vom {*Kopf|Bauch} bis zur Schwanzflosse.",
      "Die Schuppen liegen {nebeneinander|*dachziegelartig} übereinander.",
      "Die Schleimschicht sorgt für {mehr|*weniger} Reibung.",
      "Fische sind {gleichwarme|*wechselwarme} Tiere."
    ]},
    { type:"label", id:"a8", extra:true, title:"Beschrifte den Fisch – ohne Hilfe", diagram:"fish", mode:"write" },
    { type:"write", id:"a9", extra:true, title:"Versuchsprotokoll: Warum haben fast alle Fische eine ähnliche Form?", prompt:"Erkläre mit eigenen Worten: Was habt ihr im Versuch gemacht, was ist passiert und was bedeutet das für die Form der Fische?", keywords:["Knete","Rohr mit Wasser","spindelförmig","am schnellsten","Wasserwiderstand"],
      muster:"Wir haben Figuren aus Knete in verschiedenen Formen in ein Rohr mit Wasser fallen lassen. Die spindelförmige Figur ist am schnellsten gesunken. Diese Form hat den geringsten Wasserwiderstand. Deshalb haben fast alle Fische eine stromlinienförmige Gestalt – so gleiten sie ohne viel Widerstand durchs Wasser." }
  ],
  cards: [
    ["Kopf, Rumpf, Schwanz", "Die drei Körperabschnitte des Fisches."],
    ["stromlinienförmig", "Spindelförmige Gestalt – der Fisch gleitet ohne viel Widerstand durchs Wasser."],
    ["Schwanzflosse", "Hauptantrieb: drückt das Wasser zur Seite und bewegt den Fisch vorwärts."],
    ["Brust- und Bauchflossen", "Steuerung: Sie lenken den Fisch. Sie sind paarig (doppelt) vorhanden."],
    ["Rücken- und Afterflosse", "Gleichgewicht: Sie verhindern, dass der Fisch seitlich umkippt."],
    ["Seitenlinienorgan", "Linie aus feinen Poren vom Kopf bis zur Schwanzflosse; nimmt kleinste Bewegungen im Wasser wahr."],
    ["Sinneszellen", "Liegen unter der Haut am Ende der Poren des Seitenlinienorgans und werden durch Bewegungen im Wasser gereizt."],
    ["Schuppen", "Liegen dachziegelartig entgegen der Schwimmrichtung und schützen den Körper vor Verletzungen."],
    ["Schleimschicht", "Bedeckt die Schuppen – weniger Reibung, weniger Wasserwiderstand."],
    ["Kiemendeckel", "Harte Deckel, die die empfindlichen Kiemen schützen."],
    ["Augen der Forelle", "Seitlich am Kopf – gute Sicht nach vorn und nach hinten."],
    ["wechselwarm", "Die Körpertemperatur hängt von der Wassertemperatur ab."],
    ["Kältestarre", "Im Winter am Grund des Gewässers: Die Körpertemperatur sinkt stark ab."]
  ],
  test: [
    { t:"open", q:"Nenne die drei Körperabschnitte des Fisches.", keys:[["kopf"],["rumpf","koerper"],["schwanz"]], muster:"Kopf, Rumpf und Schwanz." },
    { t:"open", q:"Welche Aufgabe hat die Schwanzflosse?", keys:[["antrieb","vorwaerts","vorantreib","schwimm","bewegt","antreib"]], muster:"Sie ist der Hauptantrieb – sie bewegt den Fisch vorwärts." },
    { t:"open", q:"Welche Flossen sind paarig vorhanden?", keys:[["brust"],["bauch"]], muster:"Brustflossen und Bauchflossen." },
    { t:"open", q:"Wie heißt das Sinnesorgan, mit dem Fische kleinste Bewegungen im Wasser wahrnehmen?", keys:[["seitenlini"]], muster:"Das Seitenlinienorgan." },
    { t:"open", q:"Wie nennt man Tiere, deren Körpertemperatur von der Umgebung abhängt?", keys:[["wechselwarm"]], muster:"Wechselwarme Tiere." },
    { t:"mc", q:"Wozu dienen Rückenflosse und Afterflosse?", opts:["Zum Lenken","Für das Gleichgewicht","Als Antrieb","Zum Atmen"], a:1 },
    { t:"mc", q:"Wozu dienen Brust- und Bauchflossen?", opts:["Zum Steuern","Für das Gleichgewicht","Als Hauptantrieb","Zum Schutz der Kiemen"], a:0 },
    { t:"mc", q:"Warum gibt es durch die Schleimschicht weniger Wasserwiderstand?", opts:["Weil sie warm hält","Weil sie die Reibung verringert","Weil sie die Schuppen schwerer macht","Weil sie Sauerstoff speichert"], a:1 },
    { t:"mc", q:"Wie zeigen die Schuppen?", opts:["Entgegen der Schwimmrichtung (dachziegelartig)","In Schwimmrichtung nach vorn","Alle nach oben","Gar nicht – Fische haben keine Schuppen"], a:0 },
    { t:"mc", q:"Wohin führen die Poren des Seitenlinienorgans?", opts:["Zu den Kiemen","Zu Sinneszellen unter der Haut","Zum Herzen","Ins Maul"], a:1 }
  ]
},
// ================================================================ 2
{
  id: "atmung", emoji: "🫧", color: "#2f6fd0", title: "Atmung",
  short: "Wie Fische unter Wasser atmen",
  learn: `
  <div class="box def">Im Gegensatz zu uns Menschen können Fische <b>unter Wasser atmen</b>. Sie nehmen den Sauerstoff nicht aus der Luft, sondern <b>filtern ihn aus dem Wasser</b> – es ist der im Wasser gelöste Sauerstoff.</div>

  <h3>Kiemen statt Lunge</h3>
  <p>Anstelle einer Lunge haben Fische <b>Kiemen</b>. Sie liegen <b>an beiden Seiten hinter dem Kopf</b> und werden von harten <b>Kiemendeckeln</b> geschützt, die sich öffnen und schließen lassen.</p>
  <p>Die Kiemen bestehen aus knöchernen <b>Kiemenbögen</b>. An ihnen sind <b>hunderte hauchdünne, stark durchblutete Kiemenblättchen</b> befestigt. In den Kiemenblättchen verlaufen <b>Blutgefäße</b>.</p>
  <div class="dg" data-d="gillClose"></div>
  <p class="small">Ein Kiemenbogen mit vielen Kiemenblättchen. Rot: Blutgefäß mit sauerstoffreichem Blut · Blau: Blutgefäß mit sauerstoffarmem Blut.</p>

  <h3>Ein- und Ausatmen</h3>
  <p>So sieht der Kopf des Fisches von oben aus, wenn man ihn aufschneidet. Tippe auf die Knöpfe:</p>
  <div data-w="breath"></div>
  <table class="tbl fintbl">
    <tr><th></th><th>Maul</th><th>Kiemendeckel</th><th>Wasser</th></tr>
    <tr><td>Einströmen (Einatmen)</td><td>geöffnet</td><td>geschlossen</td><td>sauerstoff<b>reiches</b> Wasser strömt <b>in die</b> Kiemen</td></tr>
    <tr><td>Ausstoßen (Ausatmen)</td><td>geschlossen</td><td>geöffnet</td><td>sauerstoff<b>armes</b> Wasser strömt <b>aus den</b> Kiemen</td></tr>
  </table>
  <div class="box tip">💡 Merke: <b>Maul auf – Deckel zu.</b> <b>Maul zu – Deckel auf.</b><br>Das Ein- und Ausatmen geschieht in einem ständigen Kreislauf. Anders als bei uns Menschen kann der Fisch gleichzeitig ein- und ausatmen.</div>

  <h3>Der Gasaustausch</h3>
  <ol>
    <li>Beim Atmen öffnet und schließt der Fisch ständig sein Maul.</li>
    <li>Wenn der Fisch sein Maul öffnet, strömt Wasser durch die <b>Mundhöhle</b> zu den <b>Kiemenblättchen</b>.</li>
    <li>Dort wird <b>Sauerstoff</b>, der im Wasser gelöst ist, vom <b>Blut</b> aufgenommen. Das Blut verteilt den Sauerstoff im ganzen Körper.</li>
    <li>Im Blut gelöstes <b>Kohlenstoffdioxid</b> wird an das Wasser abgegeben. Diesen Vorgang nennt man <b>Gasaustausch</b>.</li>
    <li>Schließt der Fisch sein Maul wieder, wird das Wasser mit dem Kohlenstoffdioxid an den Kiemenblättchen vorbei nach außen gedrückt.</li>
  </ol>

  <h3>Warum sind die Kiemenblättchen so dünn und so viele?</h3>
  <ul>
    <li><b>Hauchdünn und stark durchblutet:</b> Der Sauerstoff hat nur einen ganz kurzen Weg vom Wasser ins Blut. So gelangt er leicht hinein.</li>
    <li><b>Viele Kiemenblättchen übereinander:</b> Zusammen haben sie eine riesige Oberfläche. An einer großen Fläche kann viel Sauerstoff auf einmal aufgenommen werden. Das nennt man <b>Oberflächenvergrößerung</b>.</li>
  </ul>
  <p class="small">Diese Erklärungen ergänzen die Aufgaben 3 und 4 auf der Buchseite „Kiemenatmung“.</p>
  <h3>⭐ Das Wichtigste für Montag</h3>
  <div class="box sum"><ul><li>Fische atmen mit <b>Kiemen</b> statt einer Lunge. Den Sauerstoff holen sie <b>aus dem Wasser</b>.</li><li>Die Kiemen bestehen aus <b>Kiemenbögen</b> mit vielen dünnen, gut durchbluteten <b>Kiemenblättchen</b>.</li><li><b>Einströmen</b>: Maul auf, Kiemendeckel zu – sauerstoffreiches Wasser strömt in die Kiemen.</li><li><b>Ausstoßen</b>: Maul zu, Kiemendeckel auf – sauerstoffarmes Wasser strömt hinaus.</li><li><b>Gasaustausch</b>: Sauerstoff geht ins Blut, Kohlenstoffdioxid ins Wasser.</li></ul></div>`,
  practice: [
    { type:"label", id:"b1", title:"Beschrifte den Fischkopf", diagram:"gills", state:"in", items:["mund","kh","kb","kbl"], prompt:"Wie auf dem Arbeitsblatt: Tippe einen Begriff an und dann die passende Nummer." },
    { type:"label", id:"b2", extra:true, title:"Bau der Kieme", diagram:"gillClose", prompt:"Tippe einen Begriff an und dann die passende Nummer." },
    { type:"pick", id:"b3", title:"Streiche durch, was nicht passt", prompt:"Wie auf dem Arbeitsblatt: Tippe das richtige Wort an – das falsche wird durchgestrichen.", lines:[
      "Bild 1 – Einströmen: {*Sauerstoffreiches|Sauerstoffarmes} Wasser strömt {*in die|aus den} Kiemen. Kiemendeckel {*geschlossen|geöffnet}.",
      "Bild 2 – Ausstoßen: {Sauerstoffreiches|*Sauerstoffarmes} Wasser strömt {in die|*aus den} Kiemen. Kiemendeckel {geschlossen|*geöffnet}.",
      "Wenn der Fisch sein Maul {*öffnet|schließt}, strömt Wasser in die Mundhöhle.",
      "Fische nehmen den Sauerstoff aus {der Luft|*dem Wasser} auf.",
      "Anstelle einer {*Lunge|Leber} haben Fische Kiemen."
    ]},
    { type:"order", id:"b4", title:"Atmungsvorgänge in die richtige Reihenfolge", prompt:"Der Text ist durcheinandergeraten. Tippe die Sätze in der richtigen Reihenfolge an.", items:[
      "Beim Atmen öffnet und schließt der Fisch ständig sein Maul.",
      "Wenn der Fisch sein Maul öffnet, strömt Wasser durch die Mundhöhle zu den Kiemenblättchen.",
      "Dort wird Sauerstoff, der im Wasser gelöst ist, vom Blut aufgenommen.",
      "Im Blut gelöstes Kohlenstoffdioxid wird an das Wasser abgegeben. Diesen Vorgang nennt man Gasaustausch.",
      "Schließt der Fisch sein Maul anschließend wieder, wird das Wasser mit dem Kohlenstoffdioxid an den Kiemenblättchen vorbei nach außen gedrückt."
    ]},
    { type:"sort", id:"b5", extra:true, title:"Einströmen oder Ausstoßen?", prompt:"Gehört der Satz zum Einströmen (Einatmen) oder zum Ausstoßen (Ausatmen)?",
      cats:[["in","Einströmen (Einatmen)"],["out","Ausstoßen (Ausatmen)"]],
      items:[["Das Maul ist geöffnet.","in"],["Die Kiemendeckel sind geschlossen.","in"],["Sauerstoffreiches Wasser strömt in die Kiemen.","in"],["Wasser strömt durch die Mundhöhle zu den Kiemenblättchen.","in"],["Das Maul ist geschlossen.","out"],["Die Kiemendeckel sind geöffnet.","out"],["Sauerstoffarmes Wasser strömt aus den Kiemen.","out"],["Wasser mit Kohlenstoffdioxid wird nach außen gedrückt.","out"]] },
    { type:"quiz", id:"b6", title:"Fragen zur Atmung", questions:[
      { t:"open", q:"Womit atmen Fische?", keys:[["kieme"]], muster:"Mit Kiemen." },
      { t:"mc", q:"Woher nehmen Fische ihren Sauerstoff?", opts:["Aus der Luft über dem Wasser","Aus dem Wasser – es ist darin gelöst","Aus ihrer Nahrung","Aus der Schwimmblase"], a:1 },
      { t:"open", q:"Wo befinden sich die Kiemen?", keys:[["kopf"]], muster:"An beiden Seiten hinter dem Kopf." },
      { t:"mc", q:"Was passiert, wenn der Fisch sein Maul öffnet?", opts:["Die Kiemendeckel öffnen sich","Sauerstoffreiches Wasser strömt in die Kiemen","Wasser strömt aus den Kiemen","Der Fisch hört auf zu atmen"], a:1 },
      { t:"open", q:"Sind die Kiemendeckel beim Einströmen geöffnet oder geschlossen?", keys:[["geschlossen","zu"]], muster:"Geschlossen." },
      { t:"mc", q:"Welches Gas gibt der Fisch über die Kiemen an das Wasser ab?", opts:["Sauerstoff","Kohlenstoffdioxid","Stickstoff","Wasserdampf"], a:1 },
      { t:"open", q:"Wie nennt man den Vorgang, bei dem Sauerstoff ins Blut gelangt und Kohlenstoffdioxid an das Wasser abgegeben wird?", keys:[["gasaustausch"]], muster:"Gasaustausch." },
      { t:"mc", q:"Wie ist das Wasser, das beim Ausstoßen aus den Kiemen strömt?", opts:["Sauerstoffreich","Sauerstoffarm","Salzig","Warm"], a:1 },
      { t:"open", q:"Was ist beim Atmen anders als bei uns Menschen? Nenne einen Unterschied.", keys:[["kieme","wasser","gleichzeitig","lunge"]], muster:"Fische atmen mit Kiemen statt mit einer Lunge und nehmen den Sauerstoff aus dem Wasser. Sie können gleichzeitig ein- und ausatmen." },
      { t:"mc", q:"Was nimmt das Blut in den Kiemenblättchen auf?", opts:["Sauerstoff","Kohlenstoffdioxid","Wasser","Nahrung"], a:0 }
    ]},
    { type:"quiz", id:"b7", title:"Bau der Kiemen", questions:[
      { t:"open", q:"Woraus bestehen die Kiemen? Nenne die zwei Teile.", keys:[["bogen","boegen"],["blaettchen","blattchen"]], muster:"Aus knöchernen Kiemenbögen und vielen Kiemenblättchen." },
      { t:"mc", q:"Wie viele Kiemenblättchen sitzen an den Kiemenbögen?", opts:["Eins","Zwei","Hunderte","Gar keine"], a:2 },
      { t:"open", q:"Was verläuft in den Kiemenblättchen?", keys:[["blut"]], muster:"Blutgefäße – die Kiemenblättchen sind stark durchblutet." },
      { t:"mc", q:"Warum sind die Kiemenblättchen hauchdünn?", opts:["Damit sie leicht sind","Damit der Sauerstoff leicht ins Blut gelangt","Damit sie schön aussehen","Damit sie nicht schmutzig werden"], a:1 },
      { t:"open", q:"Was schützt die empfindlichen Kiemen?", keys:[["kiemendeck","deckel"]], muster:"Die harten Kiemendeckel." },
      { t:"mc", q:"Warum sind viele Kiemenblättchen übereinandergestapelt?", opts:["Damit die Fläche groß wird und viel Sauerstoff aufgenommen werden kann","Damit der Fisch schwerer wird","Damit Wasser nicht hindurchfließt","Damit der Fisch besser sieht"], a:0 },
      { t:"open", q:"Wie heißt das Prinzip, wenn viele dünne Blättchen zusammen eine große Fläche bilden?", keys:[["oberflaechenvergroesser","oberflaech","oberflach"]], muster:"Oberflächenvergrößerung." },
      { t:"mc", q:"Aus welchem Material sind die Kiemenbögen?", opts:["Aus Knochen (knöchern)","Aus Schuppen","Aus Schleim","Aus Gas"], a:0 }
    ]},
    { type:"label", id:"b8", extra:true, title:"Beschrifte den Fischkopf – ohne Hilfe", diagram:"gills", state:"in", mode:"write" },
    { type:"write", id:"b9", extra:true, title:"Beschreibe das Ein- und Ausatmen", prompt:"Beschreibe das Ein- und Ausatmen des Fisches. Beachte dabei das Maul und die Kiemendeckel.", keywords:["Maul geöffnet","Kiemendeckel geschlossen","sauerstoffreiches Wasser","Kiemenblättchen","Maul geschlossen","Kiemendeckel geöffnet","sauerstoffarmes Wasser"],
      muster:"Beim Einatmen öffnet der Fisch sein Maul. Die Kiemendeckel sind dabei geschlossen. Sauerstoffreiches Wasser strömt durch die Mundhöhle an den Kiemenblättchen vorbei und der Sauerstoff gelangt ins Blut. Beim Ausatmen schließt der Fisch sein Maul und die Kiemendeckel öffnen sich. Das sauerstoffarme Wasser mit dem Kohlenstoffdioxid wird an der Seite des Kopfes nach außen gedrückt." }
  ],
  cards: [
    ["Kiemen", "Atmungsorgane der Fische, an beiden Seiten hinter dem Kopf."],
    ["Kiemendeckel", "Harte Deckel, die die Kiemen schützen. Sie lassen sich öffnen und schließen."],
    ["Kiemenbogen", "Knöcherner Bogen, an dem die Kiemenblättchen befestigt sind."],
    ["Kiemenblättchen", "Hunderte hauchdünne, stark durchblutete Blättchen – hier gelangt der Sauerstoff ins Blut."],
    ["Mundhöhle", "Durch sie strömt das Wasser zu den Kiemen, wenn der Fisch das Maul öffnet."],
    ["Kiemenhöhle", "Der Raum bei den Kiemen unter dem Kiemendeckel."],
    ["Einströmen", "Maul offen, Kiemendeckel geschlossen – sauerstoffreiches Wasser strömt in die Kiemen."],
    ["Ausstoßen", "Maul geschlossen, Kiemendeckel geöffnet – sauerstoffarmes Wasser strömt hinaus."],
    ["Gasaustausch", "Sauerstoff geht vom Wasser ins Blut, Kohlenstoffdioxid vom Blut ins Wasser."],
    ["Kohlenstoffdioxid", "Gas, das der Fisch über die Kiemen an das Wasser abgibt."],
    ["Oberflächenvergrößerung", "Viele dünne Kiemenblättchen ergeben eine riesige Fläche – so kann viel Sauerstoff aufgenommen werden."]
  ],
  test: [
    { t:"open", q:"Womit atmen Fische?", keys:[["kieme"]], muster:"Mit Kiemen." },
    { t:"open", q:"Woraus nehmen Fische den Sauerstoff auf?", keys:[["wasser"]], muster:"Aus dem Wasser (gelöster Sauerstoff)." },
    { t:"open", q:"Was ist beim Ausstoßen geöffnet: das Maul oder die Kiemendeckel?", keys:[["kiemendeck","deckel"]], muster:"Die Kiemendeckel (das Maul ist geschlossen)." },
    { t:"open", q:"Wie heißt der Vorgang, bei dem Sauerstoff und Kohlenstoffdioxid ausgetauscht werden?", keys:[["gasaustausch"]], muster:"Gasaustausch." },
    { t:"open", q:"Woran sind die Kiemenblättchen befestigt?", keys:[["kiemenbog","bogen","boegen"]], muster:"An den knöchernen Kiemenbögen." },
    { t:"mc", q:"Was gilt beim Einströmen?", opts:["Maul offen, Kiemendeckel geschlossen","Maul geschlossen, Kiemendeckel offen","Maul und Kiemendeckel offen","Maul und Kiemendeckel geschlossen"], a:0 },
    { t:"mc", q:"Welches Wasser strömt in die Kiemen?", opts:["Sauerstoffarmes","Sauerstoffreiches","Wasser ohne Sauerstoff","Salzwasser"], a:1 },
    { t:"mc", q:"Was wird vom Blut an das Wasser abgegeben?", opts:["Sauerstoff","Kohlenstoffdioxid","Nährstoffe","Schleim"], a:1 },
    { t:"mc", q:"Warum sind die Kiemenblättchen stark durchblutet?", opts:["Damit viel Sauerstoff ins Blut aufgenommen werden kann","Damit der Fisch rot aussieht","Damit sie warm bleiben","Damit sie nicht brechen"], a:0 },
    { t:"mc", q:"Was stimmt?", opts:["Fische haben eine Lunge","Fische atmen nur an der Wasseroberfläche","Fische können gleichzeitig ein- und ausatmen","Fische atmen durch die Schuppen"], a:2 }
  ]
},
// ================================================================ 3
{
  id: "schwimmblase", emoji: "🎈", color: "#7a5cc4", title: "Die Schwimmblase",
  short: "Steigen, schweben und sinken",
  learn: `
  <div class="box def">Wie schaffen es Fische, sich im Wasser nach oben oder unten zu bewegen? Die meisten Fische haben dafür eine <b>Schwimmblase</b>. Sie befindet sich im Körper und ist <b>mit Gas gefüllt</b>.</div>
  <p>Bei der Forelle liegt die Schwimmblase <b>direkt unter der Wirbelsäule</b>. Es ist ein mit Gas gefüllter Sack.</p>
  <div class="dg" data-d="fishBladder"></div>

  <h3>So funktioniert die Schwimmblase</h3>
  <p>Je nach Bedarf können die Fische ihre Schwimmblase mit Gas <b>füllen</b> oder <b>entleeren</b>. Die Gase gelangen <b>über das Blut</b> in die Schwimmblase und so auch wieder hinaus. Mit der Schwimmblase können Fische also entscheiden, in welcher Wassertiefe sie schwimmen wollen.</p>
  <div data-w="bladder"></div>
  <table class="tbl fintbl">
    <tr><th>Der Fisch will …</th><th>Was passiert mit der Schwimmblase?</th></tr>
    <tr><td>⬆ steigen</td><td>Sie füllt sich mit Gas und wird <b>größer</b>. Der Fisch bekommt <b>Auftrieb</b>.</td></tr>
    <tr><td>↔ schweben</td><td>Die Gasmenge bleibt <b>gleich</b>.</td></tr>
    <tr><td>⬇ sinken</td><td>Gas wird aus der Schwimmblase entlassen (an das Blut abgegeben). Sie wird <b>kleiner</b>.</td></tr>
  </table>
  <p>Außerdem dient die Schwimmblase der <b>Lagestabilisierung</b>: Der Fisch liegt so immer aufrecht im Wasser.</p>
  <p class="small">Im Buch steht außerdem: Je tiefer der Fisch schwimmt, desto höher ist der Schweredruck des Wassers. In manchen Texten steht „Luft“ statt „Gas“ – gemeint ist dasselbe.</p>

  <h3>Der Modellversuch</h3>
  <p>Im Buch gibt es einen Modellversuch zur Schwimmblase:</p>
  <ul>
    <li><b>Material:</b> eine mit Wasser gefüllte Plastikflasche, ein Luftballon, ein Gummischlauch und ein Gefäß mit Wasser.</li>
    <li><b>A:</b> Die Flasche ist mit Wasser gefüllt und liegt unten im Gefäß.</li>
    <li><b>B:</b> Man pustet durch den Schlauch Luft hinein. Die Luft verdrängt das Wasser – die Flasche <b>steigt nach oben</b>.</li>
    <li>Damit die Flasche in halber Höhe <b>schwebt</b>, muss man genau so viel Luft hineinpusten (oder wieder herauslassen), bis sie weder steigt noch sinkt.</li>
  </ul>
  <details class="check"><summary>Was im Modell wofür steht (mögliche Lösung)</summary>
    <p>Plastikflasche = Körper des Fisches · Luft im Luftballon bzw. in der Flasche = Gas in der Schwimmblase · Gummischlauch = Weg, auf dem das Gas hinein- und hinausgelangt (beim Fisch: über das Blut) · Gefäß mit Wasser = Gewässer, in dem der Fisch lebt.</p>
    <p>Das Modell zeigt nicht alles: Beim Fisch kommt das Gas aus dem Blut und nicht von außen. Und die Lagestabilisierung zeigt das Modell auch nicht.</p>
  </details>
  <h3>⭐ Das Wichtigste für Montag</h3>
  <div class="box sum"><ul><li>Die <b>Schwimmblase</b> ist mit <b>Gas</b> gefüllt und liegt bei der Forelle unter der Wirbelsäule. Das Gas kommt <b>über das Blut</b> hinein und hinaus.</li><li>Gas hinein → Blase <b>größer</b> → Fisch <b>steigt</b> (Auftrieb).</li><li>Gasmenge <b>gleich</b> → Fisch <b>schwebt</b>.</li><li>Gas hinaus → Blase <b>kleiner</b> → Fisch <b>sinkt</b>.</li><li>Außerdem hält sie den Fisch <b>aufrecht</b> (Lagestabilisierung).</li></ul></div>`,
  practice: [
    { type:"sort", id:"c1", title:"Steigen, schweben oder sinken?", prompt:"Ordne jeden Satz zu: Steigt, schwebt oder sinkt der Fisch?",
      cats:[["up","⬆ steigen"],["keep","↔ schweben"],["down","⬇ sinken"]],
      items:[["Die Schwimmblase füllt sich mit Gas.","up"],["Die Schwimmblase wird größer.","up"],["Gas gelangt aus dem Blut in die Schwimmblase.","up"],["Die Gasmenge bleibt gleich.","keep"],["Der Fisch bleibt in seiner Wassertiefe.","keep"],["Gas wird aus der Schwimmblase entlassen.","down"],["Die Schwimmblase wird kleiner.","down"],["Die Schwimmblase gibt Gas an das Blut ab.","down"]] },
    { type:"pick", id:"c2", title:"Lückentext: sinken, steigen, schweben", prompt:"Wie auf dem Arbeitsblatt: Tippe das passende Wort an.", lines:[
      "Um zu {sinken|*steigen|schweben}, füllt sich die Schwimmblase mit Gas.",
      "Um zu {sinken|steigen|*schweben}, bleibt die Gasmenge gleich.",
      "Um zu {*sinken|steigen|schweben}, wird Gas aus der Schwimmblase entlassen."
    ]},
    { type:"pick", id:"c3", title:"Wie groß ist die Schwimmblase?", prompt:"Wie auf dem Arbeitsblatt: Welche Größe hat die Schwimmblase bei den drei Fischen?", lines:[
      "Der Fisch, der steigt, hat eine {*große|mittlere|kleine} Schwimmblase.",
      "Der Fisch, der schwebt, hat eine {große|*mittlere|kleine} Schwimmblase.",
      "Der Fisch, der sinkt, hat eine {große|mittlere|*kleine} Schwimmblase."
    ]},
    { type:"quiz", id:"c4", title:"Fragen zur Schwimmblase", questions:[
      { t:"open", q:"Womit ist die Schwimmblase gefüllt?", keys:[["=gas","gas","luft"]], muster:"Mit Gas." },
      { t:"mc", q:"Wo liegt die Schwimmblase bei der Forelle?", opts:["Im Kopf","Direkt unter der Wirbelsäule","In der Schwanzflosse","Außen auf der Haut"], a:1 },
      { t:"open", q:"Was passiert mit dem Fisch, wenn sich die Schwimmblase mit Gas füllt?", keys:[["steig","oben","auftrieb","hoch"]], muster:"Er bekommt Auftrieb und steigt nach oben." },
      { t:"mc", q:"Was passiert, wenn der Fisch Gas aus der Schwimmblase hinauslässt?", opts:["Er steigt","Er sinkt","Er schwebt","Er dreht sich um"], a:1 },
      { t:"open", q:"Auf welchem Weg gelangt das Gas in die Schwimmblase und wieder hinaus?", keys:[["blut"]], muster:"Über das Blut." },
      { t:"mc", q:"Was passiert mit der Schwimmblase, wenn der Fisch sinkt?", opts:["Sie wird größer","Sie wird kleiner","Sie platzt","Sie bleibt genau gleich"], a:1 },
      { t:"open", q:"Was muss mit der Gasmenge passieren, damit der Fisch schwebt?", keys:[["gleich"]], muster:"Die Gasmenge bleibt gleich." },
      { t:"mc", q:"Welche zweite Aufgabe hat die Schwimmblase?", opts:["Sie hilft beim Atmen","Lagestabilisierung – der Fisch liegt immer aufrecht","Sie speichert Nahrung","Sie wärmt den Fisch"], a:1 },
      { t:"open", q:"Erkläre, warum ein Fisch in unterschiedlichen Wassertiefen schweben kann.", keys:[["gas","luft"]], muster:"Er kann die Gasmenge in seiner Schwimmblase verändern. Hat er die passende Menge Gas, bleibt die Menge gleich und er schwebt in dieser Tiefe." },
      { t:"mc", q:"Wie viele Fische haben eine Schwimmblase?", opts:["Kein Fisch","Die meisten Fische","Nur Haie","Nur Fische im Meer"], a:1 }
    ]},
    { type:"sort", id:"c5", extra:true, title:"Modellversuch: Was steht wofür?", prompt:"Ordne die Teile des Modellversuchs den Teilen beim Fisch zu.",
      cats:[["koerper","Körper des Fisches"],["blase","Gas in der Schwimmblase"],["blut","Weg des Gases (beim Fisch: das Blut)"],["lebensraum","Gewässer (Lebensraum)"]],
      items:[["Plastikflasche","koerper"],["Luft im Luftballon","blase"],["Gummischlauch","blut"],["Gefäß mit Wasser","lebensraum"]] },
    { type:"quiz", id:"c6", extra:true, title:"Fragen zum Modellversuch", questions:[
      { t:"open", q:"Welches Material braucht man für den Modellversuch? Nenne zwei Dinge.", keys:[["flasche","ballon","schlauch","gefaess","gefass","wasser"]], min:2, muster:"Plastikflasche mit Wasser, Luftballon, Gummischlauch, Gefäß mit Wasser." },
      { t:"mc", q:"Wo liegt die mit Wasser gefüllte Flasche am Anfang (Bild A)?", opts:["Sie schwimmt oben","Sie liegt unten im Gefäß","Sie schwebt in der Mitte","Sie liegt neben dem Gefäß"], a:1 },
      { t:"open", q:"Was passiert mit der Flasche, wenn man durch den Schlauch Luft hineinpustet?", keys:[["steig","oben","hoch","auftrieb"]], muster:"Sie steigt nach oben." },
      { t:"mc", q:"Wofür steht der Luftballon mit der Luft?", opts:["Für die Kiemen","Für die Schwimmblase","Für das Maul","Für die Schuppen"], a:1 },
      { t:"open", q:"Was musst du tun, damit die Flasche in halber Höhe schwebt?", keys:[["luft","gas","puste"]], muster:"Genau so viel Luft hineinpusten (oder herauslassen), bis die Flasche weder steigt noch sinkt." },
      { t:"mc", q:"Was zeigt der Modellversuch NICHT?", opts:["Dass Gas Auftrieb gibt","Dass mehr Gas zum Steigen führt","Dass das Gas beim Fisch aus dem Blut kommt","Dass die Flasche mit wenig Luft unten liegt"], a:2 }
    ]},
    { type:"write", id:"c7", extra:true, title:"Beschreibe die Aufgabe der Schwimmblase", prompt:"Beschreibe mit eigenen Worten, wie der Fisch mit seiner Schwimmblase steigt, schwebt und sinkt.", keywords:["Gas","steigen","schweben","sinken","Blut","größer","kleiner"],
      muster:"Die Schwimmblase ist mit Gas gefüllt. Will der Fisch steigen, gelangt mehr Gas über das Blut in die Schwimmblase. Sie wird größer und der Fisch bekommt Auftrieb. Will er schweben, bleibt die Gasmenge gleich. Will er sinken, gibt die Schwimmblase Gas an das Blut ab und wird kleiner. Außerdem sorgt die Schwimmblase dafür, dass der Fisch immer aufrecht im Wasser liegt." }
  ],
  cards: [
    ["Schwimmblase", "Mit Gas gefüllter Sack im Körper der meisten Fische (bei der Forelle direkt unter der Wirbelsäule)."],
    ["steigen", "Die Schwimmblase füllt sich mit Gas und wird größer – Auftrieb."],
    ["schweben", "Die Gasmenge in der Schwimmblase bleibt gleich."],
    ["sinken", "Gas wird aus der Schwimmblase entlassen – sie wird kleiner."],
    ["Auftrieb", "Kraft, die den Fisch nach oben bringt, wenn die Schwimmblase mehr Gas enthält."],
    ["Blut und Schwimmblase", "Die Gase gelangen über das Blut in die Schwimmblase und wieder hinaus."],
    ["Lagestabilisierung", "Die Schwimmblase sorgt dafür, dass der Fisch immer aufrecht im Wasser liegt."],
    ["Modellversuch", "Flasche mit Wasser, Luftballon, Schlauch, Gefäß: Pustet man Luft hinein, steigt die Flasche."]
  ],
  test: [
    { t:"open", q:"Womit ist die Schwimmblase gefüllt?", keys:[["=gas","gas","luft"]], muster:"Mit Gas." },
    { t:"open", q:"Was passiert mit dem Fisch, wenn mehr Gas in die Schwimmblase gelangt?", keys:[["steig","oben","auftrieb","hoch"]], muster:"Er steigt nach oben (Auftrieb)." },
    { t:"open", q:"Wie bleibt der Fisch in einer bestimmten Wassertiefe (schwebt)?", keys:[["gleich"]], muster:"Die Gasmenge in der Schwimmblase bleibt gleich." },
    { t:"open", q:"Worüber gelangt das Gas in die Schwimmblase?", keys:[["blut"]], muster:"Über das Blut." },
    { t:"open", q:"Was passiert im Modellversuch mit der Flasche, wenn Luft hineingepustet wird?", keys:[["steig","oben","hoch"]], muster:"Sie steigt nach oben." },
    { t:"mc", q:"Der Fisch will sinken. Was passiert?", opts:["Die Schwimmblase füllt sich mit Gas","Gas wird aus der Schwimmblase entlassen","Die Gasmenge bleibt gleich","Die Kiemendeckel öffnen sich"], a:1 },
    { t:"mc", q:"Die Schwimmblase wird größer. Was macht der Fisch?", opts:["Er sinkt","Er steigt","Er schwebt","Er atmet aus"], a:1 },
    { t:"mc", q:"Wo liegt die Schwimmblase der Forelle?", opts:["Direkt unter der Wirbelsäule","Im Kopf","In der Rückenflosse","Hinter dem Auge"], a:0 },
    { t:"mc", q:"Wofür sorgt die Schwimmblase außerdem?", opts:["Dass der Fisch immer aufrecht im Wasser liegt","Dass der Fisch schneller schwimmt","Dass der Fisch besser sieht","Dass der Fisch Eier legt"], a:0 },
    { t:"mc", q:"Welcher Fisch hat die kleinste Schwimmblase?", opts:["Der Fisch, der steigt","Der Fisch, der schwebt","Der Fisch, der sinkt","Alle gleich"], a:2 }
  ]
},
// ================================================================ 4
{
  id: "fortpflanzung", emoji: "🥚", color: "#e0793a", title: "Fortpflanzung",
  short: "Laichen, Befruchtung und Entwicklung",
  learn: `
  <div class="box def">Bei der Fortpflanzung der Fische reifen im <b>Weibchen</b> sehr viele <b>Fischeier</b> heran. Das Weibchen legt die Eier auf Wasserpflanzen oder auf den Wassergrund ab. Diesen Vorgang nennt man <b>Laichen</b>. Die unbefruchteten Fischeier heißen <b>Laich</b>.</div>
  <p>Wie viele Eier es sind, hängt von der Fischart ab: Im Arbeitsheft steht „bis zu einer Million“. Das Forellenweibchen legt bis zu 1500 Eier ab.</p>

  <h3>Die Befruchtung</h3>
  <p>Im Anschluss <b>besamt das Männchen die Eier</b>: Es gibt sein Sperma, eine milchige Flüssigkeit, über den Eiern ab. Die Spermienzellen darin „schwimmen“ zu den Eiern und befruchten sie. Weil das <b>außerhalb des Körpers</b> des Weibchens passiert, spricht man von <b>äußerer Befruchtung</b>. Die Fische müssen sich dabei nicht berühren.</p>
  <div class="box tip">🐟 <b>Die Forelle:</b> Mit der Schwanzflosse schlägt das Forellenweibchen mehrmals ins Bachbett. In diese Grube legt es seine Eier. Bei der Paarung schwimmen Weibchen und Männchen ganz dicht zusammen – so treffen die Spermienzellen die Eier. Nach der Befruchtung bedeckt das Weibchen die Eier mit Kies und überlässt sie sich selbst.</div>

  <h3>Die Entwicklung der Forelle</h3>
  <div class="dg" data-d="cycle"></div>
  <ol>
    <li><b>Paarung und Laichen:</b> Das Weibchen legt den Laich ab, das Männchen gibt die Spermienflüssigkeit dazu.</li>
    <li><b>Befruchtete Eizelle:</b> Eizelle und Spermienzelle verschmelzen. Das nennt man Befruchtung.</li>
    <li><b>Embryo:</b> Im befruchteten Ei entwickelt sich ein Embryo.</li>
    <li><b>Larve:</b> Nach einigen Wochen (bei der Forelle nach etwa zwei Monaten) schlüpfen die <b>Larven</b>. Sie sind fast durchsichtig und nur wenige Millimeter groß. Sie ernähren sich zuerst von den Nährstoffen im <b>Dottersack</b> an ihrer Bauchseite. Der Dottersack wird dadurch nach und nach aufgebraucht und kleiner. Die Larven verstecken sich zwischen den Kieselsteinen, damit sie nicht von Fressfeinden gefressen werden.</li>
    <li><b>Jungforelle:</b> Wenn der Dottersack fast aufgebraucht ist, verlässt sie das Bachbett und sucht im offenen Wasser nach Nahrung, zum Beispiel kleinen Wassertieren. Am Ende des ersten Jahres ist sie etwa 10 bis 12 cm groß.</li>
    <li><b>Erwachsene Forelle:</b> Nach ungefähr drei Jahren (im Buch: zwei bis vier Jahre) ist sie etwa 30 cm groß und <b>geschlechtsreif</b>. Jetzt kann sie sich selbst fortpflanzen.</li>
  </ol>
  <p class="small">Die Zeitangaben sind im Heft und im Buch etwas unterschiedlich. Merk dir: Die Larven schlüpfen nach einigen Wochen; geschlechtsreif sind Fische nach ungefähr drei Jahren.</p>

  <h3>Wichtige Begriffe</h3>
  <table class="tbl fintbl">
    <tr><td>Laich</td><td>unbefruchtete Fischeier</td></tr>
    <tr><td>Eizelle</td><td>weibliche Geschlechtszelle</td></tr>
    <tr><td>Spermienzelle</td><td>männliche Geschlechtszelle</td></tr>
    <tr><td>Zygote</td><td>befruchtete Eizelle</td></tr>
    <tr><td>Paarung</td><td>Weibchen und Männchen treffen sich zur Abgabe der Geschlechtszellen</td></tr>
    <tr><td>äußere Befruchtung</td><td>Befruchtung außerhalb des Körpers</td></tr>
    <tr><td>geschlechtliche Fortpflanzung</td><td>Fortpflanzung durch Geschlechtszellen</td></tr>
    <tr><td>Larve</td><td>Entwicklungsstadium eines Fisches</td></tr>
  </table>

  <div class="box tip">💡 <b>Warum so viele Eier?</b> Die Eier und Larven werden allein gelassen und viele davon werden gefressen. Wenn das Weibchen sehr viele Eier legt, überleben trotzdem genug, damit neue Fische heranwachsen.</div>
  <div class="box def">🦈 Es gibt auch Fische, die ihre Nachkommen <b>lebend gebären</b>, zum Beispiel der <b>Weiße Hai</b>. Wenn die Haijungen geboren werden, sind sie sofort selbstständig überlebensfähig.</div>
  <h3>⭐ Das Wichtigste für Montag</h3>
  <div class="box sum"><ul><li>Das <b>Weibchen</b> legt viele Eier (<b>Laich</b>) auf Wasserpflanzen oder den Grund – das heißt <b>Laichen</b>.</li><li>Das <b>Männchen</b> gibt sein Sperma über die Eier: <b>äußere Befruchtung</b> (außerhalb des Körpers, ohne Berührung).</li><li>Entwicklung: befruchtetes Ei → <b>Embryo</b> → <b>Larve</b> mit <b>Dottersack</b> → Jungfisch → erwachsener Fisch.</li><li>Nach ungefähr <b>drei Jahren</b> sind Fische geschlechtsreif.</li><li>Der <b>Weiße Hai</b> bringt lebende Junge zur Welt.</li></ul></div>`,
  practice: [
    { type:"sort", id:"d1", title:"Richtig oder falsch?", prompt:"Wie auf dem Arbeitsblatt: Ist die Aussage richtig oder falsch?",
      cats:[["r","✅ Richtig"],["f","❌ Falsch"]],
      items:[["Bei den Fischen findet eine äußere Befruchtung statt.","r"],["Fische müssen sich zur Fortpflanzung berühren.","f"],["Das Ablegen der Eier durch das Weibchen nennt man Laichen.","r"],["Das Männchen verteilt sein Sperma über die Eier, nachdem das Weibchen sie abgelegt hat.","r"],["Das Männchen legt die Eier ab.","f"],["Die Larven ernähren sich zuerst vom Dottersack.","r"],["Fische sind schon nach wenigen Wochen geschlechtsreif.","f"],["Der Weiße Hai bringt lebende Junge zur Welt.","r"]] },
    { type:"order", id:"d2", title:"Bringe die Sätze in die richtige Reihenfolge", prompt:"Wie auf dem Arbeitsblatt: Tippe die Sätze zur Fortpflanzung in der richtigen Reihenfolge an.", items:[
      "Das Weibchen legt viele tausende, manchmal auch bis zu einer Million Eier ab.",
      "Das Männchen besamt die Eier, indem es sein Sperma über den Eiern verteilt. Weil dies außerhalb des Weibchens erfolgt, spricht man von äußerer Befruchtung.",
      "Die Fischlarven schlüpfen innerhalb von einigen Wochen aus den Eiern. Sie ernähren sich von den Nährstoffen im Dottersack.",
      "Die Nachkommen sind nach etwa drei Jahren geschlechtsreif und können sich selbst fortpflanzen."
    ]},
    { type:"label", id:"d3", extra:true, title:"Entwicklung der Forelle beschriften", diagram:"cycle", prompt:"Tippe ein Stadium an und dann die passende Nummer im Bild." },
    { type:"order", id:"d4", extra:true, title:"Vom Ei zur Forelle", prompt:"Tippe die Stadien der Forelle in der richtigen Reihenfolge an.", items:["Paarung und Laichen","befruchtete Eizelle","Embryo im Ei","Larve mit Dottersack","Jungforelle","erwachsene Forelle"] },
    { type:"sort", id:"d5", title:"Begriffe verbinden", prompt:"Tippe einen Begriff an und dann die passende Erklärung.",
      cats:[["laich","unbefruchtete Fischeier"],["zyg","befruchtete Eizelle"],["aeuss","Befruchtung außerhalb des Körpers"],["geschl","Fortpflanzung durch Geschlechtszellen"],["larve","Entwicklungsstadium eines Fisches"],["paar","Weibchen und Männchen treffen sich zur Abgabe der Geschlechtszellen"],["sperm","männliche Geschlechtszelle"],["ei","weibliche Geschlechtszelle"]],
      items:[["Laich","laich"],["Zygote","zyg"],["äußere Befruchtung","aeuss"],["geschlechtliche Fortpflanzung","geschl"],["Larve","larve"],["Paarung","paar"],["Spermienzelle","sperm"],["Eizelle","ei"]] },
    { type:"quiz", id:"d6", title:"Fragen zur Fortpflanzung", questions:[
      { t:"open", q:"Wie nennt man das Ablegen der Eier durch das Weibchen?", keys:[["laich"]], muster:"Laichen." },
      { t:"mc", q:"Wo legt das Weibchen die Eier ab?", opts:["In einem Nest an Land","Auf Wasserpflanzen oder auf den Wassergrund","Im Maul des Männchens","An der Wasseroberfläche in der Luft"], a:1 },
      { t:"open", q:"Was macht das Männchen nach dem Laichen?", keys:[["sperma","samen","besamt","spermi","milch"]], muster:"Es gibt sein Sperma über den Eiern ab und besamt sie so." },
      { t:"mc", q:"Warum spricht man bei Fischen von äußerer Befruchtung?", opts:["Weil die Befruchtung außerhalb des Körpers des Weibchens stattfindet","Weil die Fische draußen an Land sind","Weil das Männchen außen Schuppen hat","Weil die Eier eine harte Schale haben"], a:0 },
      { t:"open", q:"Wie nennt man die unbefruchteten Fischeier?", keys:[["laich"]], muster:"Laich." },
      { t:"mc", q:"Wie viele Eier kann ein Fischweibchen laut Arbeitsheft ablegen?", opts:["Genau eins","Etwa zehn","Bis zu einer Million","Höchstens hundert"], a:2 },
      { t:"open", q:"Wie heißt die weibliche Geschlechtszelle?", keys:[["eizelle"]], muster:"Eizelle." },
      { t:"mc", q:"Wie heißt die männliche Geschlechtszelle?", opts:["Eizelle","Spermienzelle","Dottersack","Larve"], a:1 },
      { t:"open", q:"Welcher Fisch bringt seine Jungen lebend zur Welt? Nenne ein Beispiel aus dem Heft.", keys:[["hai"]], muster:"Der Weiße Hai." },
      { t:"mc", q:"Was ist eine Zygote?", opts:["Eine unbefruchtete Eizelle","Eine befruchtete Eizelle","Eine junge Forelle","Ein Teil der Kieme"], a:1 }
    ]},
    { type:"quiz", id:"d7", title:"Fragen zur Entwicklung der Forelle", questions:[
      { t:"open", q:"Was entwickelt sich im befruchteten Ei?", keys:[["embryo"]], muster:"Ein Embryo." },
      { t:"mc", q:"Wie macht das Forellenweibchen die Grube für die Eier?", opts:["Mit dem Maul","Es schlägt mit der Schwanzflosse ins Bachbett","Mit den Brustflossen","Es sucht ein Loch im Stein"], a:1 },
      { t:"open", q:"Wie heißen die Jungtiere, die aus den Eiern schlüpfen?", keys:[["larve"]], muster:"Larven." },
      { t:"mc", q:"Wovon ernähren sich die Larven zuerst?", opts:["Von kleinen Wassertieren","Von Wasserpflanzen","Von den Nährstoffen im Dottersack","Von anderen Larven"], a:2 },
      { t:"open", q:"Warum wird der Dottersack während der Entwicklung immer kleiner?", keys:[["naehrstoff","nahrung","aufgebraucht","verbraucht","ernaehr","isst","frisst"]], muster:"Die Larve ernährt sich von seinen Nährstoffen – er wird nach und nach aufgebraucht." },
      { t:"mc", q:"Warum schwimmt die Larve zwischen den Kieselsteinen?", opts:["Damit sie nicht von Fressfeinden entdeckt wird","Weil es dort wärmer ist","Weil sie dort atmen kann","Weil sie Steine frisst"], a:0 },
      { t:"open", q:"Nach wie vielen Jahren sind Fische ungefähr geschlechtsreif?", keys:[["drei","zwei","vier","3","2","4"]], muster:"Nach ungefähr drei Jahren (Forelle: zwei bis vier Jahre)." },
      { t:"mc", q:"Was macht die Jungforelle, wenn der Dottersack fast aufgebraucht ist?", opts:["Sie bleibt im Ei","Sie verlässt das Bachbett und sucht im offenen Wasser nach Nahrung","Sie legt sofort Eier","Sie verfällt in Kältestarre"], a:1 }
    ]},
    { type:"label", id:"d8", extra:true, title:"Entwicklung der Forelle – ohne Hilfe", diagram:"cycle", mode:"write" },
    { type:"write", id:"d9", extra:true, title:"Von der Larve zur erwachsenen Forelle", prompt:"Beschreibe die Entwicklung der Forelle von der Larve zur erwachsenen Forelle.", keywords:["Larve","Dottersack","Kieselsteine","Jungforelle","Nahrung","geschlechtsreif"],
      muster:"Aus den befruchteten Eiern schlüpfen die Larven. Sie sind fast durchsichtig und nur wenige Millimeter groß. Zuerst ernähren sie sich von ihrem Dottersack und verstecken sich zwischen den Kieselsteinen vor Fressfeinden. Wenn der Dottersack fast aufgebraucht ist, verlässt die Jungforelle das Bachbett und sucht im offenen Wasser nach Nahrung. Nach ungefähr drei Jahren ist die Forelle erwachsen und geschlechtsreif. Dann kann sie sich selbst fortpflanzen." }
  ],
  cards: [
    ["Laichen", "Das Weibchen legt die Eier auf Wasserpflanzen oder auf den Wassergrund ab."],
    ["Laich", "Die unbefruchteten Fischeier."],
    ["äußere Befruchtung", "Das Männchen gibt sein Sperma über die Eier – die Befruchtung passiert außerhalb des Körpers des Weibchens."],
    ["Eizelle", "Weibliche Geschlechtszelle."],
    ["Spermienzelle", "Männliche Geschlechtszelle."],
    ["Zygote", "Befruchtete Eizelle."],
    ["Embryo", "Entwickelt sich im befruchteten Ei."],
    ["Larve", "Jungtier, das aus dem Ei schlüpft. Fast durchsichtig, wenige Millimeter groß."],
    ["Dottersack", "Nährstoffvorrat an der Bauchseite der Larve – wird nach und nach aufgebraucht."],
    ["Jungforelle", "Verlässt das Bachbett, wenn der Dottersack fast aufgebraucht ist, und sucht selbst Nahrung."],
    ["geschlechtsreif", "Nach ungefähr drei Jahren kann der Fisch sich selbst fortpflanzen."],
    ["lebend gebären", "Manche Fische, z. B. der Weiße Hai, bringen lebende Junge zur Welt."]
  ],
  test: [
    { t:"open", q:"Wie nennt man das Ablegen der Eier?", keys:[["laich"]], muster:"Laichen." },
    { t:"open", q:"Was entwickelt sich im befruchteten Ei?", keys:[["embryo"]], muster:"Ein Embryo." },
    { t:"open", q:"Wie heißt das Jungtier, das aus dem Ei schlüpft?", keys:[["larve"]], muster:"Larve." },
    { t:"open", q:"Wovon ernähren sich die Larven zuerst?", keys:[["dotter"]], muster:"Von den Nährstoffen im Dottersack." },
    { t:"open", q:"Erkläre, was „äußere Befruchtung“ bedeutet.", keys:[["ausserhalb","aussen","draussen","im wasser","nicht im"]], muster:"Die Eier werden außerhalb des Körpers des Weibchens befruchtet – im Wasser." },
    { t:"mc", q:"Wer legt die Eier ab?", opts:["Das Männchen","Das Weibchen","Beide zusammen","Die Larve"], a:1 },
    { t:"mc", q:"Müssen sich Fische zur Fortpflanzung berühren?", opts:["Ja, immer","Nein","Nur im Winter","Nur Forellen"], a:1 },
    { t:"mc", q:"Was ist Laich?", opts:["Befruchtete Eier","Unbefruchtete Fischeier","Junge Fische","Das Sperma des Männchens"], a:1 },
    { t:"mc", q:"Nach etwa wie vielen Jahren sind Fische geschlechtsreif?", opts:["Nach einer Woche","Nach etwa drei Jahren","Nach zehn Jahren","Nach einem Monat"], a:1 },
    { t:"mc", q:"Welcher Fisch bringt lebende Junge zur Welt?", opts:["Die Forelle","Der Weiße Hai","Der Karpfen","Kein Fisch"], a:1 }
  ]
}
];

// ================= GROSSER ABSCHLUSSTEST =================
const FINAL_EXAM = {
  minutes: 35,
  grades: [[96,1,"sehr gut"],[80,2,"gut"],[60,3,"befriedigend"],[45,4,"ausreichend"],[16,5,"mangelhaft"],[0,6,"ungenügend"]],
  sections: [
  { title:"Aufbau und Flossen", emoji:"🐟", tasks:[
    { t:"label", pts:5, q:"Schreibe zu jeder Nummer den Namen der Flosse.", diagram:"fish", items:["ruecken","schwanz","after","bauch","brust"] },
    { t:"open", pts:3, q:"Nenne die drei Körperabschnitte des Fisches.", keys:[["kopf"],["rumpf","koerper"],["schwanz"]], muster:"Kopf, Rumpf und Schwanz." },
    { t:"mc", pts:1, q:"Welche Flosse ist der Hauptantrieb?", opts:["Rückenflosse","Brustflosse","Schwanzflosse","Afterflosse"], a:2 },
    { t:"open", pts:2, q:"Welche zwei Flossenarten dienen zum Lenken (Steuern)?", keys:[["brust"],["bauch"]], muster:"Brustflossen und Bauchflossen." },
    { t:"mc", pts:1, q:"Wofür sind Rückenflosse und Afterflosse zuständig?", opts:["Antrieb","Gleichgewicht","Atmung","Steuerung"], a:1 },
    { t:"open", pts:1, q:"Wie heißt das Sinnesorgan, mit dem Fische kleinste Bewegungen im Wasser wahrnehmen?", keys:[["seitenlini"]], muster:"Das Seitenlinienorgan." },
    { t:"mc", pts:1, q:"Wozu führen die Poren des Seitenlinienorgans?", opts:["Zu den Kiemen","Zu Sinneszellen unter der Haut","Zur Schwimmblase","Zu den Augen"], a:1 },
    { t:"open", pts:1, q:"Wegen welcher Körperform gleiten Fische ohne viel Widerstand durchs Wasser?", keys:[["stromlini","spindel"]], muster:"Wegen ihrer stromlinienförmigen (spindelförmigen) Gestalt." },
    { t:"mc", pts:1, q:"Wie sind die Schuppen angeordnet?", opts:["Dachziegelartig, entgegen der Schwimmrichtung","Nebeneinander wie Fliesen","In Schwimmrichtung nach vorn","Nur am Bauch"], a:0 },
    { t:"open", pts:1, q:"Welchen Vorteil hat die Schleimschicht auf den Schuppen?", keys:[["reibung","widerstand","gleit","rutsch"]], muster:"Weniger Reibung – weniger Wasserwiderstand." },
    { t:"mc", pts:1, q:"Warum kann die Forelle gut nach vorn und hinten sehen?", opts:["Sie hat vier Augen","Ihre Augen sitzen seitlich am Kopf","Sie dreht den Kopf","Mit dem Seitenlinienorgan"], a:1 },
    { t:"open", pts:1, q:"Was passiert mit Fischen im Winter am Grund des Gewässers?", keys:[["kaeltestarr","starre","starr"]], muster:"Sie verfallen in eine Kältestarre." },
    { t:"mc", pts:1, q:"Fische sind wechselwarm. Das heißt:", opts:["Ihre Körpertemperatur hängt von der Wassertemperatur ab","Sie sind immer warm","Sie wechseln das Gewässer","Sie sind tagsüber warm und nachts kalt"], a:0 },
    { t:"sort", pts:3, q:"Ordne jedem Körperteil seine Aufgabe zu.", cats:[["a","Antrieb"],["s","Steuerung"],["g","Gleichgewicht"],["sch","Schutz"]],
      items:[["Schwanzflosse","a"],["Brustflossen","s"],["Rückenflosse","g"],["Afterflosse","g"],["Schuppen","sch"],["Kiemendeckel","sch"]] }
  ]},
  { title:"Atmung", emoji:"🫧", tasks:[
    { t:"open", pts:1, q:"Womit atmen Fische?", keys:[["kieme"]], muster:"Mit Kiemen." },
    { t:"mc", pts:1, q:"Woher nehmen Fische den Sauerstoff?", opts:["Aus der Luft","Aus dem Wasser","Aus der Schwimmblase","Aus der Nahrung"], a:1 },
    { t:"label", pts:4, q:"Beschrifte den Fischkopf. Schreibe zu jeder Nummer den richtigen Begriff.", diagram:"gills", state:"in", items:["mund","kh","kb","kbl"] },
    { t:"mc", pts:1, q:"Was gilt beim Einströmen?", opts:["Maul offen, Kiemendeckel geschlossen","Maul zu, Kiemendeckel offen","Beides offen","Beides geschlossen"], a:0 },
    { t:"pick", pts:3, q:"Ausstoßen: Tippe jeweils das richtige Wort an.", lines:["{Sauerstoffreiches|*Sauerstoffarmes} Wasser strömt {in die|*aus den} Kiemen. Die Kiemendeckel sind {geschlossen|*geöffnet}."] },
    { t:"open", pts:1, q:"Wie heißt der Vorgang, bei dem Sauerstoff ins Blut und Kohlenstoffdioxid ins Wasser gelangt?", keys:[["gasaustausch"]], muster:"Gasaustausch." },
    { t:"mc", pts:1, q:"Welches Gas gibt der Fisch an das Wasser ab?", opts:["Sauerstoff","Kohlenstoffdioxid","Stickstoff","Helium"], a:1 },
    { t:"order", pts:2, q:"Bringe die Atmungsvorgänge in die richtige Reihenfolge.", items:["Der Fisch öffnet sein Maul.","Wasser strömt durch die Mundhöhle zu den Kiemenblättchen.","Sauerstoff wird vom Blut aufgenommen.","Kohlenstoffdioxid wird an das Wasser abgegeben.","Der Fisch schließt sein Maul und das Wasser wird nach außen gedrückt."] },
    { t:"open", pts:2, q:"Woraus bestehen die Kiemen? Nenne die zwei Teile.", keys:[["bogen","boegen"],["blaettchen","blattchen"]], muster:"Aus Kiemenbögen und Kiemenblättchen." },
    { t:"mc", pts:1, q:"Warum sind die Kiemenblättchen hauchdünn und stark durchblutet?", opts:["Damit der Sauerstoff leicht ins Blut gelangt","Damit der Fisch leichter ist","Damit sie bunt aussehen","Damit kein Wasser hindurchkommt"], a:0 },
    { t:"open", pts:1, q:"Was schützt die empfindlichen Kiemen?", keys:[["kiemendeck","deckel"]], muster:"Die Kiemendeckel." },
    { t:"mc", pts:1, q:"Was ist beim Fisch anders als beim Menschen?", opts:["Er kann gleichzeitig ein- und ausatmen","Er atmet mit einer Lunge","Er atmet nur nachts","Er braucht keinen Sauerstoff"], a:0 }
  ]},
  { title:"Schwimmblase", emoji:"🎈", tasks:[
    { t:"open", pts:1, q:"Womit ist die Schwimmblase gefüllt?", keys:[["=gas","gas","luft"]], muster:"Mit Gas." },
    { t:"mc", pts:1, q:"Wo liegt die Schwimmblase bei der Forelle?", opts:["Direkt unter der Wirbelsäule","Im Kopf","In der Schwanzflosse","Am Maul"], a:0 },
    { t:"pick", pts:3, q:"Lückentext: Tippe das passende Wort an.", lines:["Um zu {sinken|*steigen|schweben}, füllt sich die Schwimmblase mit Gas.","Um zu {sinken|steigen|*schweben}, bleibt die Gasmenge gleich.","Um zu {*sinken|steigen|schweben}, wird Gas aus der Schwimmblase entlassen."] },
    { t:"open", pts:1, q:"Die Schwimmblase füllt sich mit Gas. Was passiert mit dem Fisch?", keys:[["steig","oben","auftrieb","hoch"]], muster:"Er bekommt Auftrieb und steigt." },
    { t:"mc", pts:1, q:"Die Schwimmblase wird kleiner. Was passiert?", opts:["Der Fisch steigt","Der Fisch sinkt","Der Fisch schwebt","Nichts"], a:1 },
    { t:"mc", pts:1, q:"Wie gelangen die Gase in die Schwimmblase?", opts:["Über das Maul","Über das Blut","Über die Schuppen","Über die Flossen"], a:1 },
    { t:"open", pts:1, q:"Welche zweite Aufgabe hat die Schwimmblase?", keys:[["aufrecht","lage","stabil","gleichgewicht"]], muster:"Lagestabilisierung – der Fisch liegt immer aufrecht im Wasser." },
    { t:"mc", pts:1, q:"Der Fisch schwebt. Was gilt für die Gasmenge?", opts:["Sie wird größer","Sie wird kleiner","Sie bleibt gleich","Sie ist null"], a:2 },
    { t:"sort", pts:2, q:"Modellversuch: Ordne die Teile zu.", cats:[["k","Körper des Fisches"],["b","Gas in der Schwimmblase"],["l","Gewässer"]], items:[["Plastikflasche","k"],["Luft im Luftballon","b"],["Gefäß mit Wasser","l"]] },
    { t:"open", pts:1, q:"Im Modellversuch pustet man Luft in die Flasche. Was passiert?", keys:[["steig","oben","hoch","auftrieb"]], muster:"Die Flasche steigt nach oben." },
    { t:"mc", pts:1, q:"Was stimmt laut Buch?", opts:["Je tiefer, desto höher ist der Schweredruck des Wassers","Je tiefer, desto weniger Druck","Der Druck ist überall gleich","Im Wasser gibt es keinen Druck"], a:0 }
  ]},
  { title:"Fortpflanzung", emoji:"🥚", tasks:[
    { t:"open", pts:1, q:"Wie nennt man das Ablegen der Eier durch das Weibchen?", keys:[["laich"]], muster:"Laichen." },
    { t:"mc", pts:1, q:"Wie viele Eier kann ein Fischweibchen laut Arbeitsheft ablegen?", opts:["Ein paar","Etwa zehn","Bis zu einer Million","Genau hundert"], a:2 },
    { t:"open", pts:1, q:"Erkläre: Was bedeutet äußere Befruchtung?", keys:[["ausserhalb","aussen","draussen","im wasser","nicht im"]], muster:"Die Befruchtung findet außerhalb des Körpers des Weibchens statt." },
    { t:"sort", pts:2, q:"Richtig oder falsch?", cats:[["r","Richtig"],["f","Falsch"]], items:[["Bei Fischen findet eine äußere Befruchtung statt.","r"],["Fische müssen sich zur Fortpflanzung berühren.","f"],["Das Ablegen der Eier nennt man Laichen.","r"],["Das Männchen legt die Eier ab.","f"]] },
    { t:"order", pts:2, q:"Bringe die Entwicklung der Forelle in die richtige Reihenfolge.", items:["befruchtete Eizelle","Embryo im Ei","Larve mit Dottersack","Jungforelle","erwachsene Forelle"] },
    { t:"mc", pts:1, q:"Wovon ernähren sich die Larven zuerst?", opts:["Von Wasserpflanzen","Vom Dottersack","Von Insekten","Von Laich"], a:1 },
    { t:"open", pts:1, q:"Wie heißt das Jungtier, das aus dem Ei schlüpft?", keys:[["larve"]], muster:"Larve." },
    { t:"mc", pts:1, q:"Was entwickelt sich im befruchteten Ei?", opts:["Ein Embryo","Ein Dottersack","Eine Schwimmblase","Laich"], a:0 },
    { t:"label", pts:3, q:"Schreibe zu jeder Nummer das Entwicklungsstadium der Forelle.", diagram:"cycle", items:["ei","embryo","larve","jung","adult"] },
    { t:"open", pts:1, q:"Wie heißt die weibliche Geschlechtszelle?", keys:[["eizelle"]], muster:"Eizelle." },
    { t:"mc", pts:1, q:"Welcher Fisch bringt lebende Junge zur Welt?", opts:["Forelle","Weißer Hai","Karpfen","Hering"], a:1 },
    { t:"open", pts:1, q:"Nach ungefähr wie vielen Jahren sind Fische geschlechtsreif?", keys:[["drei","zwei","vier","3","2","4"]], muster:"Nach ungefähr drei Jahren (Forelle: zwei bis vier)." },
    { t:"mc", pts:1, q:"Was macht das Forellenweibchen vor dem Ablegen der Eier?", opts:["Es baut ein Nest aus Pflanzen","Es schlägt mit der Schwanzflosse eine Grube ins Bachbett","Es sucht ein Schneckenhaus","Es schwimmt ins Meer"], a:1 }
  ]}
  ]
};

// ================= LERNPLAN bis zur Klassenarbeit =================
// Schritte: learn (Lernseite), pflicht (Pflichtübungen), test (Kapiteltest), training, fehler (Fehlerheft leeren), exam (Generalprobe)
const PLAN = {
  examDate: "2026-11-30", title: "Klassenarbeit am Montag",
  days: [
    { date:"2026-11-28", label:"Samstag", goal:"Aufbau & Flossen und Atmung", steps:[
      { k:"learn", ch:"aufbau", min:8 }, { k:"pflicht", ch:"aufbau", min:20 }, { k:"test", ch:"aufbau", min:5 },
      { k:"pause" },
      { k:"learn", ch:"atmung", min:8 }, { k:"pflicht", ch:"atmung", min:17 }, { k:"test", ch:"atmung", min:5 },
      { k:"fehler", min:5 } ]},
    { date:"2026-11-29", label:"Sonntag", goal:"Schwimmblase, Fortpflanzung und Generalprobe", steps:[
      { k:"training", min:5 },
      { k:"learn", ch:"schwimmblase", min:6 }, { k:"pflicht", ch:"schwimmblase", min:11 }, { k:"test", ch:"schwimmblase", min:5 },
      { k:"learn", ch:"fortpflanzung", min:8 }, { k:"pflicht", ch:"fortpflanzung", min:19 }, { k:"test", ch:"fortpflanzung", min:5 },
      { k:"pause" },
      { k:"exam", min:35 }, { k:"fehler", min:10 } ]},
    { date:"2026-11-30", label:"Montag früh", goal:"Kurz auffrischen vor der Schule", steps:[
      { k:"training", min:5 } ]}
  ]
};
