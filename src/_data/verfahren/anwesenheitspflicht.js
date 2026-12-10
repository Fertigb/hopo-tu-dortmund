// Playbook "Anwesenheitspflichten kippen": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

const HG64 = `<a data-doc="hg" data-seite="117" data-stelle="Die Anordnung einer verpflichtenden Teilnahme von Studierenden an einer Lehrveranstaltung ist nur zulässig" data-bis="bei der Betreuung von Kindern geregelt sind.">§ 64 Abs. 1 HG</a>`;

export default netzweg({
  titel: "Anwesenheitspflichten kippen",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder, die bei Anwesenheitspflichten eine Rolle spielen. Geh die Schritte oben der Reihe nach durch.",
  nur: ["hg", "po", "rektorat", "senat", "qvk", "asta", "fsrk", "fr", "dekanat", "sb", "fsr", "fvv", "studis"],
  aendern: {
    po: { ziel: true },
    dekanat: { name: "Dekanat (Studiendekan*in)" },
  },
  extra: [
    { id: "stumi", name: "Studentische Gremien­mitglieder", typ: "person", ebene: "stud", spalte: 4, farbe: "s",
      info: "Die gewählten Studierenden in Studienbeirat und Fakultätsrat. Über sie kommt ein Antrag offiziell auf die Tagesordnung." },
    { id: "am", name: "Amtliche Mitteilungen", typ: "stelle", ebene: "zentral", spalte: 6, farbe: "l", url: "/glossar/amtliche-mitteilungen/",
      info: "Verkündungsblatt der TU. Eine geänderte PO gilt erst nach der Veröffentlichung hier." },
  ],
  schritte: [
    {
      titel: "Bestandsaufnahme",
      wer: ["studis", "fsr"],
      normen: ["po", "hg"],
      kanten: [["studis", "fsr", "melden Pflichten"], ["po", "fsr", "nachlesen"]],
      text: `<p>Legt PO und Modulhandbuch nebeneinander: Welche Veranstaltung verlangt Anwesenheit? Steht das in der PO selbst? Gibt es eine Regel für Fehlzeiten bei Krankheit, Pflege und Kinderbetreuung? Nur dann ist eine Pflicht zulässig (${HG64}). Eine kurze Umfrage zeigt, wo es im Alltag drückt.</p>`,
    },
    {
      titel: "Rechtswidriges melden",
      wer: ["fsr", "dekanat"],
      normen: ["hg"],
      kanten: [["fsr", "dekanat", "Liste, Bitte um Klarstellung"]],
      text: `<p>Pflichten, die nur im Modulhandbuch stehen oder keine Fehlzeitenregel haben, gelten schon heute nicht. Schickt eine Liste an die Studiendekanin oder den Studiendekan und bittet um eine Klarstellung gegenüber den Lehrenden. Das allein ändert oft die Praxis. <span class="ass">Hilft das nicht, kann man sich an das Prüfungsdezernat oder das Rektorat wenden.</span></p>`,
    },
    {
      titel: "Bündnis und Antrag",
      wer: ["fsr", "fvv", "stumi"],
      kanten: [["fvv", "fsr", "Rückenwind"], ["fsr", "stumi", "Antragstext"]],
      text: `<p>Schreibt einen konkreten Änderungstext für die PO: Pflichten nur für benannte Veranstaltungsarten wie Praktika und Exkursionen, Nachholen statt Ausschluss. Holt Unterstützung: eine Fachschaftsvollversammlung, wissenschaftliche Mitarbeitende und Lehrende, die das Kontrollieren leid sind.</p>`,
    },
    {
      titel: "Studienbeirat",
      wer: ["stumi", "sb", "dekanat"],
      normen: ["hg", "po"],
      kanten: [["stumi", "sb", "Antrag"], ["dekanat", "sb", "leitet"]],
      text: `<p>Der Studienbeirat beschließt den Vorschlag für die PO (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 HG</a>). Die Hälfte der Stimmen gehört den Studierenden (<a data-doc="hg" data-seite="54" data-stelle="Der Studienbeirat besteht in seiner einen Hälfte">§ 28 Abs. 8 HG</a>). Ohne eure Hälfte gibt es keinen Vorschlag für neue Pflichten.</p>`,
    },
    {
      titel: "Rektorat prüft",
      wer: ["sb", "rektorat"],
      normen: ["hg"],
      kanten: [["sb", "rektorat", "Entwurf"]],
      text: `<p>Das Rektorat prüft den Entwurf auf Rechtmäßigkeit, bevor der Fakultätsrat ihn erlässt (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 HG</a>). Eine Pflicht ohne Fehlzeitenregel fällt hier spätestens auf.</p>`,
    },
    {
      titel: "Fakultätsrat",
      wer: ["fr", "stumi", "sb"],
      normen: ["hg"],
      kanten: [["sb", "fr", "Vorschlag"], ["rektorat", "fr", "geprüft"], ["stumi", "fr", "stimmen mit"]],
      text: `<p>Der Fakultätsrat erlässt die PO. Bei Anwesenheitspflichten kann er vom Vorschlag des Studienbeirats nur mit zwei Dritteln abweichen (<a data-doc="hg" data-seite="116" data-stelle="Falls der Fachbereichsrat einem Vorschlag" data-bis="ohne einen Vorschlag entscheiden;">§ 64 Abs. 1 Satz 2–3 HG</a>). Studierende und akademische Mitarbeitende zusammen können eine solche Mehrheit oft verhindern. Zählt vorher die Stimmen.</p>`,
    },
    {
      titel: "In Kraft",
      wer: ["fr", "rektorat", "am", "po"],
      kanten: [["fr", "rektorat", "Beschluss"], ["rektorat", "am", "fertigt aus"], ["am", "po", "gilt"]],
      text: `<p>Die Rektorin oder der Rektor fertigt die geänderte PO aus, sie erscheint in den <a href="/glossar/amtliche-mitteilungen/">Amtlichen Mitteilungen</a> und gilt dann (<a data-doc="grundordnung" data-seite="19" data-stelle="Ordnungen und zu veröffentlichende Beschlüsse der Universität" data-bis="in den Amtlichen Mitteilungen in Kraft.">Grundordnung § 16</a>). Haltet nach, ob das Modulhandbuch angepasst wird.</p>`,
    },
    {
      titel: "Hochschulweit",
      gesamtbild: false,
      wer: ["fsrk", "asta", "qvk", "senat"],
      kanten: [["fsrk", "qvk", "1 Mitglied"], ["asta", "qvk", "1 Mitglied"], ["qvk", "senat", "Vorlage"]],
      text: `<p>Betrifft das Thema viele Studiengänge, gebt eure Vorlage an die FsRK. Die QV-Kommission des Senats hat eine studentische Mehrheit, und ihre Vorlagen muss der Senat behandeln (<a data-doc="grundordnung" data-seite="12" data-stelle="Die Kommission zur Qualitätsverbesserung von Lehre und Studium." data-bis="muss der Senat behandeln.">Grundordnung § 7 Abs. 2 Nr. 6</a>).</p>`,
    },
  ],
});
