// Playbook "Bessere Bedingungen für studentische Hilfskräfte": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

const A2 = `<a data-doc="hg" data-seite="87" data-stelle="Die Stelle überwacht die Beachtung geltenden Rechts bei der Auswahl" data-bis="das Entsprechende veranlasst.">§ 46a Abs. 2 HG</a>`;

export default netzweg({
  titel: "Bessere Bedingungen für studentische Hilfskräfte",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder, die bei den Arbeitsbedingungen von SHKs mitreden. Dazu kommen die SHK-Vertretung und die Lehrstühle. Geh die Schritte oben der Reihe nach durch.",
  nur: ["hg", "go", "landtag", "rektorat", "senat", "stupa", "asta", "studis"],
  extra: [
    { id: "shkv", name: "SHK-Vertretung", typ: "person", ebene: "zentral", spalte: 5, farbe: "b", url: "/gremien/shk-vertretung/",
      info: "Zwei gewählte Studierende. Behandeln Beschwerden, können Maßnahmen beanstanden (§ 46a HG)." },
    { id: "inst", name: "Lehrstühle, Institute", typ: "stelle", ebene: "fak", spalte: 2, farbe: "a",
      info: "Stellen SHKs ein und legen Vertragsdauer, Stunden und Aufgaben fest." },
    { id: "shks", name: "Hilfskräfte (SHK)", typ: "person", ebene: "stud", spalte: 4, farbe: "b",
      info: "Studierende, die an der TU als studentische Hilfskraft arbeiten." },
    { id: "ini", name: "Eure Initiative", typ: "person", ebene: "stud", spalte: 1, farbe: "s",
      info: "Eine Gruppe von SHKs, eine Liste, der AStA oder eine Gewerkschaftsgruppe." },
  ],
  schritte: [
    {
      titel: "Fälle sammeln",
      wer: ["shks", "ini", "shkv"],
      kanten: [["shks", "ini", "Erfahrungen"], ["shks", "shkv", "Beschwerde"]],
      text: `<p>Sammelt anonym, was schiefläuft: sehr kurze Verträge, unbezahlte Mehrarbeit, kein Urlaub, Nacharbeiten nach Krankheit. Was einzelne SHKs dürfen, steht in der FAQ <a href="/faq/rechte-als-shk/">Welche Rechte habe ich als SHK?</a> Die SHK-Vertretung behandelt Beschwerden von Betroffenen (${A2}).</p>`,
    },
    {
      titel: "Auskunft verlangen",
      wer: ["shkv", "inst", "rektorat"],
      kanten: [["shkv", "inst", "Auskunft"], ["shkv", "rektorat", "Auskunft"]],
      text: `<p>Rektorat, Fakultäten und Einrichtungen müssen der SHK-Vertretung Auskunft geben (<a data-doc="hg" data-seite="87" data-stelle="Im Rahmen der Aufgaben nach Absatz 2 sind das Rektorat" data-bis="der Stelle gegenüber auskunftspflichtig.">§ 46a Abs. 3 HG</a>). Fragt schriftlich nach Zahlen, etwa zur üblichen Vertragsdauer an einer Fakultät. Mit Zahlen wird aus Einzelfällen ein Muster.</p>`,
    },
    {
      titel: "Beanstanden",
      wer: ["shkv", "inst", "rektorat"],
      normen: ["hg"],
      kanten: [["shkv", "inst", "Beanstandung (stoppt vorerst)"], ["shkv", "rektorat", "keine Abhilfe"]],
      text: `<p>Verstößt eine Stelle gegen geltendes Recht, kann die SHK-Vertretung die Maßnahme beanstanden. Die Beanstandung hat aufschiebende Wirkung. Hilft die Stelle nicht ab, wird das Rektorat beteiligt und veranlasst im Rahmen seiner Befugnisse das Nötige (${A2}).</p>`,
    },
    {
      titel: "Hochschulweit regeln",
      wer: ["ini", "stupa", "asta", "senat", "rektorat"],
      kanten: [["ini", "stupa", "Antrag"], ["stupa", "senat", "studentische Senator*innen"], ["senat", "rektorat", "Empfehlung"], ["asta", "rektorat", "Gespräch"]],
      text: `<p>Für Regeln, die an der ganzen TU gelten sollen, etwa Mindestlaufzeiten für Verträge, ist das Rektorat als Arbeitgeberin der Ansprechpartner. Der Senat kann Empfehlungen und Stellungnahmen in Angelegenheiten von Lehre und Studium von grundsätzlicher Bedeutung abgeben (<a data-doc="hg" data-seite="46" data-stelle="Empfehlungen und Stellungnahmen in Angelegenheiten der Forschung, Kunst, Lehre und des">§ 22 Abs. 1 Nr. 6 HG</a>); viele SHKs arbeiten in Tutorien und damit in der Lehre. Ein StuPa-Beschluss und ein Antrag der studentischen Senator*innen machen das Thema sichtbar. <span class="ass">Ob es an der TU eigene Richtlinien zur SHK-Beschäftigung gibt, ist noch zu prüfen.</span></p>`,
    },
    {
      titel: "Die Vertretung stark machen",
      gesamtbild: false,
      wer: ["stupa", "studis", "shkv"],
      normen: ["go"],
      kanten: [["stupa", "shkv", "Wahlvorschlag"], ["studis", "shkv", "wählen"]],
      text: `<p>Die SHK-Vertretung wird von allen Studierenden gewählt, auf Vorschlag der Studierendenschaft (<a data-doc="grundordnung" data-seite="17" data-stelle="Die Vertreterinnen und Vertreter der Belange studentischer Hilfskräfte sowie vier" data-bis="bestellt. Wiederwahl ist möglich.">§ 13a Abs. 2 GO</a>). Gute Kandidat*innen und eine bekannte Vertretung sind der wichtigste Hebel. Wer selbst an der TU beschäftigt ist, wird für das Amt angemessen freigestellt (<a data-doc="grundordnung" data-seite="17" data-stelle="Sofern die Vertreterinnen und Vertreter der Belange studentischer Hilfskräfte nach Absatz 1">§ 13a Abs. 5 GO</a>).</p>`,
    },
    {
      titel: "Land",
      wer: ["landtag", "ini"],
      normen: ["hg"],
      kanten: [["ini", "landtag", "Forderungen"], ["landtag", "hg", "ändert"]],
      text: `<p>Die Rechte der SHK-Vertretung stehen im Hochschulgesetz, und der Landtag hat § 46a erst zum 4. August 2026 geändert (<a data-doc="hg" data-seite="86" data-stelle="Absatz 1 neu gefasst und Absatz 2 geändert durch Artikel 1 des Gesetzes vom 21. Juli 2026,">Fußnote zu § 46a HG</a>). Weitergehende Forderungen, etwa ein eigener Tarifvertrag, richten sich an Land und Gewerkschaften. <span class="ass">Stand der Tarifverhandlungen nicht geprüft.</span></p>`,
    },
  ],
});
