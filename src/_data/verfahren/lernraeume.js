// Playbook "Lernräume und Studienbedingungen verbessern": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

const STQG = `<a href="https://recht.nrw.de/gvnrw/2011-s165-0">§ 4 Studiumsqualitätsgesetz</a>`;
const QVK = `<a data-doc="grundordnung" data-seite="12" data-stelle="Die Kommission zur Qualitätsverbesserung von Lehre und Studium." data-bis="muss der Senat behandeln.">§ 7 Abs. 2 Nr. 6 GO</a>`;

export default netzweg({
  titel: "Lernräume und Studienbedingungen verbessern",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder, die über Geld für Lehre und Studienbedingungen mitreden. Geh die Schritte oben der Reihe nach durch.",
  nur: ["hg", "go", "hsr", "rektorat", "senat", "qvk", "stupa", "asta", "fsrk", "fr", "fsr", "studis"],
  extra: [
    { id: "stqg", name: "Studiumsqualitäts­gesetz", typ: "norm", ebene: "recht", spalte: 2, farbe: "l",
      info: "Landesgesetz über die Qualitätsverbesserungsmittel: zweckgebunden für Lehre und Studienbedingungen, Kommission mit studentischer Mehrheit." },
    { id: "qvkf", name: "QV-Kommission der Fakultät", typ: "gremium", ebene: "fak", spalte: 4, farbe: "a", url: "/gremien/qv-kommission-fakultaet/",
      info: "Wie die zentrale QV-Kommission, aber für die Mittel der Fakultät (§ 11 Abs. 10 GO)." },
    { id: "ini", name: "Eure Initiative", typ: "person", ebene: "stud", spalte: 1, farbe: "s",
      info: "Eine Fachschaft, eine Liste oder eine Gruppe, die z. B. mehr Lernplätze oder längere Öffnungszeiten will." },
  ],
  schritte: [
    {
      titel: "Bedarf belegen",
      wer: ["studis", "fsr", "ini"],
      kanten: [["studis", "ini", "Umfrage"], ["fsr", "ini", "Erfahrung"]],
      text: `<p>Zählt, was fehlt: Wie viele Lernplätze gibt es, wie voll sind sie in der Prüfungszeit, wann schließen sie? Eine kurze Umfrage über die Fachschaften liefert Zahlen, mit denen Kommissionen arbeiten können. <span class="ass">Aus der Praxis, keine Vorschrift.</span></p>`,
    },
    {
      titel: "Den richtigen Topf kennen",
      wer: ["qvk", "rektorat"],
      normen: ["stqg"],
      kanten: [["stqg", "qvk", "studentische Mehrheit"], ["qvk", "rektorat", "berät"]],
      text: `<p>Das Land gibt den Hochschulen Qualitätsverbesserungsmittel, die nur für bessere Lehre und Studienbedingungen ausgegeben werden dürfen (<a href="https://recht.nrw.de/gvnrw/2011-s165-0">§ 2 Studiumsqualitätsgesetz</a>). Eine Kommission berät die Hochschulleitung dazu; mehr als die Hälfte ihrer stimmberechtigten Mitglieder sind Studierende (${STQG}). An der TU haben die Studierenden 6 von 11 Stimmen in der <a href="/gremien/qv-kommission/">QV-Kommission</a> (${QVK}). <span class="ass">Wir zitieren das Gesetz in der Fassung von 2011; spätere Änderungen sind nicht geprüft. Nach der <a href="https://recht.nrw.de/lrgv/rechtsverordnung/04082026-verordnung-zum-studiumsqualitaetsgesetz/">Studiumsqualitätsverordnung</a> muss ein großer Teil der Mittel in Personal für die Lehre fließen; wie viel für Räume und Ausstattung bleibt, ist an der TU noch zu prüfen.</span></p>`,
    },
    {
      titel: "Vorschlag in die QV-Kommission",
      wer: ["ini", "asta", "fsrk", "qvk", "qvkf"],
      kanten: [["ini", "qvk", "Vorschlag"], ["asta", "qvk", "1 Sitz"], ["fsrk", "qvk", "1 Sitz"], ["ini", "qvkf", "Vorschlag (Fakultät)"]],
      text: `<p>Die Kommission kann von sich aus Vorschläge machen, wie die Mittel verwendet werden sollen; die Hochschulleitung soll sie berücksichtigen (${STQG}). Von den sechs Studierenden bestimmt je eine Person der AStA und die FsRK, vier die studentischen Senator*innen (${QVK}). Sprecht sie direkt an. Geht es um die eigene Fakultät, ist die <a href="/gremien/qv-kommission-fakultaet/">QV-Kommission der Fakultät</a> zuständig (<a data-doc="grundordnung" data-seite="16" data-stelle="Die Fakultäten richten Kommissionen zur Qualitätsverbesserung von Lehre und Studium ein">§ 11 Abs. 10 GO</a>).</p>`,
    },
    {
      titel: "Senat muss sich befassen",
      wer: ["qvk", "senat", "stupa"],
      kanten: [["qvk", "senat", "Vorlage (Pflicht zu beraten)"], ["stupa", "senat", "Rückenwind"]],
      text: `<p>Empfehlungen und Beschlussvorlagen der QV-Kommission muss der Senat behandeln, auch wenn er sie nicht annehmen muss (${QVK}). Außerdem gibt der Senat Stellungnahmen zum Wirtschaftsplan und zur Verteilung von Stellen und Mitteln ab (<a data-doc="hg" data-seite="46" data-stelle="zum Wirtschaftsplan, zu den Grundsätzen der Verteilung der Stellen und Mittel">§ 22 Abs. 1 Nr. 5 HG</a>). Ein StuPa-Beschluss zeigt, dass viele Studierende dahinterstehen.</p>`,
    },
    {
      titel: "Rektorat und Hochschulrat",
      wer: ["rektorat", "hsr"],
      normen: ["hg"],
      kanten: [["rektorat", "hsr", "Wirtschaftsplan"]],
      text: `<p>Über das Geld der Hochschule entscheidet am Ende das <a href="/gremien/rektorat/">Rektorat</a>; der <a href="/gremien/hochschulrat/">Hochschulrat</a> muss dem Wirtschaftsplan zustimmen (<a data-doc="hg" data-seite="43" data-stelle="die Zustimmung zum Wirtschaftsplan">§ 21 Abs. 1 Nr. 3 HG</a>). <span class="ass">Wer an der TU über Räume und Öffnungszeiten entscheidet (Rektorat, Verwaltung, Bibliothek), ist noch zu prüfen.</span> Bittet um ein Gespräch mit dem für Studium zuständigen Mitglied des Rektorats, wenn ihr einen ausgearbeiteten Vorschlag habt.</p>`,
    },
    {
      titel: "Nachhalten",
      gesamtbild: false,
      wer: ["qvk", "ini"],
      normen: ["stqg"],
      kanten: [["qvk", "ini", "Bericht"]],
      text: `<p>Die Hochschule berichtet dem Land regelmäßig, was sie mit den Mitteln verbessert hat, und die Kommission gibt dazu ein Votum ab (${STQG}). Das ist der Moment, zu fragen, ob die versprochenen Lernplätze gekommen sind.</p>`,
    },
  ],
});
