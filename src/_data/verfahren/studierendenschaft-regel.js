// Playbook "Regeln der Studierendenschaft ändern": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

const S56 = `<a data-doc="satzung" data-seite="30" data-stelle="Eine Änderung dieser Satzung oder einer Ergänzungsordnung muss im Wortlaut" data-bis="Die Genehmigung darf nur aus Rechtsgründen untersagt werden.">§ 56 Satzung</a>`;

export default netzweg({
  titel: "Regeln der Studierendenschaft ändern",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder, die bei Satzung, Beitragsordnung und anderen Ordnungen der Studierendenschaft mitreden. Geh die Schritte oben der Reihe nach durch.",
  nur: ["hg", "satzung", "fsro", "beitrag", "rektorat", "vv", "stupa", "hha", "asta", "fsrk", "fsr", "studis"],
  aendern: { satzung: { ziel: true } },
  extra: [
    { id: "am", name: "Amtliche Mitteilungen", typ: "stelle", ebene: "zentral", spalte: 6, farbe: "l", url: "/glossar/amtliche-mitteilungen/",
      info: "Satzung und Ergänzungsordnungen Nr. 1 bis 6 werden hier veröffentlicht und gelten dann (§ 55 Abs. 1 Satzung)." },
    { id: "ini", name: "Eure Initiative", typ: "person", ebene: "stud", spalte: 1, farbe: "s",
      info: "Eine Liste, eine Fachschaft oder eine Gruppe von Studierenden, die eine Regel ändern will." },
  ],
  schritte: [
    {
      titel: "Regel finden",
      wer: ["ini"],
      normen: ["satzung", "beitrag", "fsro"],
      kanten: [["satzung", "ini", "Mehrheit? Genehmigung?"]],
      text: `<p>Klärt zuerst, wo die Regel steht. Davon hängt alles ab: Die Satzung braucht zwei Drittel der StuPa-Mitglieder, eine <a href="/glossar/ergaenzungsordnung/">Ergänzungsordnung</a> die Mehrheit der Mitglieder. Satzung und Ordnungen Nr. 1 bis 6 muss das Rektorat genehmigen (${S56}).</p>`,
    },
    {
      titel: "Text und Unterstützung",
      wer: ["ini", "studis", "fsr", "fsrk"],
      kanten: [["studis", "ini", "Unterschriften"], ["fsr", "fsrk", "abstimmen"], ["fsrk", "ini", "Rückhalt"]],
      text: `<p>Schreibt die Änderung aus, alte und neue Fassung nebeneinander (${S56}). Lasst rechtliche Fragen vorher prüfen, damit das Rektorat später keinen Grund zur Ablehnung hat. Sammelt Unterstützung, etwa bei Fachschaften und in der FsRK.</p>`,
    },
    {
      titel: "Ins StuPa bringen",
      wer: ["ini", "stupa", "asta"],
      kanten: [["ini", "stupa", "Antrag (50 Unterschriften)"], ["asta", "stupa", "kann beantragen"]],
      text: `<p>Ohne eigenes Mandat braucht euer Antrag 50 Unterschriften von Studierenden (<a data-doc="satzung" data-seite="9" data-stelle="Abweichend von § 45 sind im Studierendenparlament antragsberechtigt:" data-bis="unterzeichnet wurde.">§ 10 Satzung</a>). Einfacher ist es, wenn eine Liste im StuPa oder der AStA den Antrag übernimmt.</p>`,
    },
    {
      titel: "Druck machen",
      gesamtbild: false,
      wer: ["studis", "vv", "stupa"],
      kanten: [["studis", "vv", "100 Unterschr. / 5 %"], ["vv", "stupa", "Empfehlung oder bindend ab 20 %"]],
      text: `<p>Optional: Mit 100 Unterschriften muss der AStA eine Vollversammlung einberufen; sie gibt eine Empfehlung (<a data-doc="verfo-svv" data-seite="1">§ 3 VerfO-SVV</a>). Mit fünf Prozent aller Studierenden muss das StuPa eine Urabstimmung durchführen. Bindend ist ihr Ergebnis nur, wenn mindestens 20 % aller Studierenden zustimmen (<a data-doc="satzung" data-seite="20" data-stelle="Das Studierendenparlament hat in allen grundsätzlichen Angelegenheiten der" data-bis="Empfehlungen an die Organe der Studierendenschaft.">§ 35 Satzung</a>).</p>`,
    },
    {
      titel: "StuPa beschließt",
      wer: ["stupa", "hha"],
      normen: ["satzung", "beitrag"],
      kanten: [["hha", "stupa", "berät Geldfragen"], ["stupa", "satzung", "2/3 bzw. Mehrheit"]],
      text: `<p>Das StuPa beschließt. Es zählt die Mehrheit der <em>Mitglieder</em>, nicht der Anwesenden: Jede fehlende Stimme wirkt wie ein Nein (<a href="/glossar/mehrheiten/">Mehrheiten</a>). Geht es um Geld, etwa die Beitragsordnung, berät vorher meist der Haushaltsausschuss. <span class="ass">Ob er bei Beitragsänderungen beteiligt werden muss, ist hier nicht geprüft.</span></p>`,
    },
    {
      titel: "Genehmigung und Veröffentlichung",
      wer: ["stupa", "rektorat", "am"],
      normen: ["hg"],
      kanten: [["stupa", "rektorat", "zur Genehmigung"], ["rektorat", "am", "veröffentlicht"]],
      text: `<p>Das Rektorat darf die Genehmigung nur aus Rechtsgründen verweigern (${S56}); bei der Beitragsordnung verlangt das auch das HG (<a data-doc="hg" data-seite="101" data-stelle="nach Maßgabe einer Beitragsordnung, die vom Studierendenparlament beschlossen wird und der Genehmigung des Rektorats bedarf.">§ 57 Abs. 1 HG</a>). Danach erscheint die Änderung in den Amtlichen Mitteilungen und gilt am Tag darauf (<a data-doc="satzung" data-seite="30" data-stelle="Die Satzung der Studierendenschaft sowie die Ergänzungsordnungen nach § 54" data-bis="Veröffentlichung in Kraft.">§ 55 Abs. 1 Satzung</a>).</p>`,
    },
  ],
});
