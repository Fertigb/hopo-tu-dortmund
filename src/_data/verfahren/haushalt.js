// Playbook "Haushalt der Studierendenschaft mitgestalten": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

const HG57 = `<a data-doc="hg" data-seite="102" data-stelle="Der Haushaltsplan und etwaige Nachträge werden" data-bis="sind beizufügen.">§ 57 Abs. 3 HG</a>`;
const S40C = `<a data-doc="satzung" data-seite="22" data-stelle="Der Entwurf des Haushaltsplans ist sechs Wochen vor Beginn des Haushaltsjahres" data-bis="Stellungnahme des Haushaltsausschusses und der ergangenen Sondervoten seiner Mitglieder.">§ 40c Satzung</a>`;

export default netzweg({
  titel: "Haushalt der Studierendenschaft mitgestalten",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder, die beim Haushalt der Studierendenschaft mitreden. Geh die Schritte oben der Reihe nach durch.",
  nur: ["hg", "satzung", "fsro", "beitrag", "rektorat", "stupa", "hha", "asta", "aref", "fsrk", "fsr", "studis"],
  extra: [
    { id: "finrl", name: "Finanzrichtlinie", typ: "norm", ebene: "recht", spalte: 2, farbe: "s", url: "/ordnungen/finanzrichtlinie/",
      info: "Regeln für Ausgaben: Belege, Angebote, Zustimmung des StuPa ab 1.000 €." },
    { id: "rpa", name: "Rechnungsprüfungs­ausschuss", typ: "gremium", ebene: "studz", spalte: 6, farbe: "s",
      info: "Drei Mitglieder, nicht aus dem AStA. Prüft Kasse und Rechnungen (§ 14 Satzung)." },
    { id: "ini", name: "Eure Initiative", typ: "person", ebene: "stud", spalte: 1, farbe: "s",
      info: "Eine Liste, Fachschaft, AG oder Gruppe, die Geld anders verteilen will." },
  ],
  schritte: [
    {
      titel: "Haushalt lesen",
      wer: ["ini"],
      normen: ["satzung", "beitrag"],
      kanten: [["satzung", "ini", "öffentlich"]],
      text: `<p>Der Haushaltsplan enthält alle Einnahmen und Ausgaben eines Jahres und muss spätestens 30 Tage nach dem Beschluss öffentlich bekannt gemacht werden (<a data-doc="satzung" data-seite="22" data-stelle="Alle Einnahmen und Ausgaben müssen für das Haushaltsjahr veranschlagt" data-bis="öffentlich bekanntzumachen.">§ 40b Satzung</a>). Das Haushaltsjahr beginnt am 1. April (<a data-doc="satzung" data-seite="21" data-stelle="Das Haushaltsjahr der Studierendenschaft beginnt am 01. April eines jeden Jahres.">§ 39</a>). Fast alles Geld kommt aus dem Beitrag; über 90 % davon sind für das Semesterticket gebunden (<a href="/ordnungen/beitragsordnung/">Beitragsordnung</a>).</p>`,
    },
    {
      titel: "Bedarf anmelden",
      wer: ["ini", "asta", "aref", "fsr", "fsrk"],
      normen: ["finrl", "fsro"],
      kanten: [["ini", "asta", "Bedarf, Vorschlag"], ["aref", "asta", "Haushaltsplan"], ["fsr", "fsrk", "abstimmen"], ["fsrk", "asta", "Schlüssel Fachschaften"]],
      text: `<p>Den Entwurf stellt der AStA auf (${HG57}). Autonome Referate und AGs melden ihren Bedarf vorab an (<a data-doc="finanzrichtlinie" data-seite="3" data-stelle="Die Autonomen Referate und alle Arbeitsgemeinschaft benennen dem AStA">§ 4 Abs. 1 FinRL</a>). Für die Fachschaften schlägt die FsRK einen Verteilungsschlüssel vor, den der Haushalt berücksichtigen soll (<a data-doc="satzung" data-seite="18" data-stelle="Die FsRK schlägt einen Schlüssel vor, nach dem die für die Fachschaften" data-bis="vorgesehenen Anteil">§ 31 Abs. 6 Satzung</a>). Wer etwas Neues will, spricht jetzt mit dem Finanzreferat, nicht erst im StuPa.</p>`,
    },
    {
      titel: "Haushaltsausschuss",
      wer: ["asta", "hha", "ini"],
      kanten: [["asta", "hha", "Entwurf bis Mitte Februar"], ["ini", "hha", "Argumente"]],
      text: `<p>Sechs Wochen vor dem 1. April, also etwa Mitte Februar, geht der Entwurf an den Haushaltsausschuss. Er nimmt zu jedem Ansatz Stellung, und jedes Mitglied kann Sondervoten abgeben (${S40C}). Hier lässt sich am besten im Detail verhandeln: Sprecht die Mitglieder eurer Liste oder befreundeter Listen an.</p>`,
    },
    {
      titel: "StuPa beschließt",
      wer: ["hha", "stupa", "ini"],
      kanten: [["hha", "stupa", "Stellungnahme + Sondervoten"], ["ini", "stupa", "Änderungsantrag"]],
      text: `<p>Das StuPa berät und beschließt jeden Ansatz, mit Blick auf die Stellungnahme und die Sondervoten (${S40C}). Änderungsanträge zu einzelnen Ansätzen stellt eine Liste oder, ohne Mandat, jedes Mitglied der Studierendenschaft mit 50 Unterschriften (<a data-doc="satzung" data-seite="9" data-stelle="jedes Mitglied der Studierendenschaft, sofern ein entsprechender Antrag von">§ 10 Nr. 7 Satzung</a>). Später ändern geht nur mit einem Nachtragshaushalt, der denselben Weg nimmt (<a data-doc="satzung" data-seite="22" data-stelle="Änderungen und Ergänzungen des" data-bis="zum Haushalt beschlossen werden.">§ 40b Abs. 1</a>).</p>`,
    },
    {
      titel: "Rektorat",
      wer: ["stupa", "rektorat"],
      normen: ["hg"],
      kanten: [["stupa", "rektorat", "binnen 2 Wochen"]],
      text: `<p>Der beschlossene Haushalt geht innerhalb von zwei Wochen an das Rektorat, mit der Stellungnahme des Haushaltsausschusses und allen Sondervoten (${HG57}). Ein Sondervotum landet also auch dort. <span class="ass">Was das Rektorat bei Bedenken tut, regelt seine Rechtsaufsicht; Einzelheiten sind hier nicht geprüft.</span></p>`,
    },
    {
      titel: "Kontrolle im Jahr danach",
      wer: ["rpa", "hha", "stupa", "studis"],
      kanten: [["rpa", "stupa", "Prüfbericht"], ["hha", "stupa", "Stellungnahme"], ["stupa", "studis", "öffentlich"]],
      text: `<p>Nach dem Jahr prüft der Rechnungsprüfungsausschuss Kasse und Rechnungen (<a data-doc="satzung" data-seite="12" data-stelle="Der Ausschuss führt die Kassen- und Rechnungsprüfung der Studierendenschaft">§ 14 Abs. 3 Satzung</a>). Das Rechnungsergebnis geht an den Haushaltsausschuss und wird mindestens zwei Wochen vor der Entscheidung über die Entlastung des AStA hochschulöffentlich bekannt gemacht (<a data-doc="hg" data-seite="102" data-stelle="Das Rechnungsergebnis ist mindestens einen Monat vor Beschlussfassung" data-bis="hochschulöffentlich bekannt zu geben.">§ 57 Abs. 4 HG</a>). Dann entscheidet das StuPa (<a data-doc="satzung" data-seite="23" data-stelle="Das Studierendenparlament berät und beschließt über die Entlastung des AStA">§ 40f Abs. 3</a>). Wurde Geld anders ausgegeben als beschlossen, ist das der Moment, nachzufragen.</p>`,
    },
  ],
});
