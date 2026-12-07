// Verfahren "Prüfungsordnung ändern" für die Vernetzungsgrafik (src/_includes/netz.njk).
// Vorlage für weitere Verfahren: Datei kopieren, Knoten und Schritte anpassen,
// auf der Seite im Frontmatter "netz: <dateiname>" setzen (Layout layouts/breit.njk).
//
// ebenen:  Zeilen der Grafik (von oben nach unten).
// knoten:  typ = norm (Gesetz/Ordnung), gremium, person (gewählte Person/Amt), stelle (Verwaltung, Medium).
//          spalte = Position von links (0 bis 6). farbe = a, s, b, w oder l (Land/neutral).
//          url = Seite auf dieser Website (falls es sie gibt; ihr Text erscheint im großen Fenster).
//          lang = ausführliche Erklärung (HTML) für das große Fenster, solange es keine eigene Seite gibt.
//          doc + seite = Dokument in der Seitenansicht; stelle (+ bis) = Text, der dort gelb markiert wird.
// schritte: wer = beteiligte Knoten, normen = Regeln, die in diesem Schritt gelten,
//          kanten = Pfeile [von, nach, Beschriftung]. text = Erklärung (HTML erlaubt).
//          gesamtbild: false = Pfeile dieses Schritts nicht im Gesamtbild zeigen (Nebenwege).
//          Links auf Dokumente: <a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 HG</a>

export default {
  titel: "Prüfungsordnung ändern (Fachstudiengang)",
  ebenen: [
    { id: "recht", label: "Regeln" },
    { id: "land", label: "Land NRW" },
    { id: "zentral", label: "TU zentral" },
    { id: "fak", label: "Fakultät" },
    { id: "stud", label: "Studierende" },
  ],
  knoten: [
    // Regeln
    { id: "hg", name: "HG NRW", typ: "norm", ebene: "recht", spalte: 1, farbe: "l", doc: "hg", seite: 116, stelle: "Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt", bis: "des Studienbeirats zu erlassen sind.",
      info: "Gesetz des Landes. § 64 legt fest, wer eine Prüfungsordnung erlässt und was in ihr stehen muss." },
    { id: "go", name: "Grundordnung", typ: "norm", ebene: "recht", spalte: 2, farbe: "a", doc: "grundordnung", seite: 15, stelle: "Stimmberechtigte Mitglieder des Fakultätsrats sind", bis: "im Verhältnis 6:2:1:2",
      info: "Verfassung der TU. Regelt Zusammensetzung des Fakultätsrats (§ 11 Abs. 7) und die Amtlichen Mitteilungen (§ 16)." },
    { id: "fako", name: "Fakultätsordnung", typ: "norm", ebene: "recht", spalte: 3, farbe: "a",
      info: "Regelt das Stimmgewicht im Studienbeirat (§ 28 Abs. 8 HG). Je Fakultät verschieden. <span class=\"ass\">Noch nicht in der Dokumentenliste.</span>" },
    { id: "rpo", name: "Rahmen-PO / Allg. Bestimmungen", typ: "norm", ebene: "recht", spalte: 4, farbe: "a",
      info: "Hochschulweiter Rahmen, den der Senat erlässt (§ 22 Abs. 1 Nr. 3 HG). <span class=\"ass\">Ob es für deinen Studiengang einen gibt, ist noch zu prüfen (z. B. Lehramt).</span>" },
    { id: "po", name: "Prüfungsordnung", typ: "norm", ebene: "recht", spalte: 5, farbe: "a", ziel: true, doc: "po-etit-ba", url: "/ordnungen/pruefungsordnung/",
      info: "Das Ziel: eine Satzung je Studiengang. Alles zu Prüfungen und ihren Voraussetzungen darf nur hier stehen (§ 64 Abs. 2 HG)." },
    { id: "fsro", name: "Fachschaftsrahmen­ordnung", typ: "norm", ebene: "recht", spalte: 0, farbe: "s", doc: "fsro", seite: 3, stelle: "Die Fachschaft hat unbeschadet der Zuständigkeit", bis: "Selbstverwaltung der",
      info: "Regelt Aufgaben von Fachschaftsrat und Fachschaftsvollversammlung (§§ 3, 5, 14)." },

    // Land
    { id: "landtag", name: "Landtag", typ: "gremium", ebene: "land", spalte: 1, farbe: "l",
      info: "Beschließt das Hochschulgesetz. Zuletzt geändert mit Wirkung zum 4. August 2026." },
    { id: "mkw", name: "Ministerium (MKW)", typ: "stelle", ebene: "land", spalte: 3, farbe: "l",
      info: "Rechtsaufsicht über die Hochschule. Muss nur bei Studiengängen mit Staatsprüfung zustimmen (§ 64 Abs. 4 HG)." },

    // TU zentral
    { id: "qvk", name: "QV-Kommission des Senats", typ: "gremium", ebene: "zentral", spalte: 1, farbe: "a", url: "/gremien/qv-kommission/",
      info: "6 von 11 Stimmen haben Studierende. Kann sich selbst mit Themen befassen; ihre Vorlagen muss der Senat behandeln (Grundordnung § 7 Abs. 2 Nr. 6)." },
    { id: "senat", name: "Senat", typ: "gremium", ebene: "zentral", spalte: 2, farbe: "a", url: "/gremien/senat/",
      info: "Erlässt Rahmenordnungen und Rahmenprüfungsordnungen (§ 22 Abs. 1 Nr. 3 HG). 5 von 27 Sitzen für Studierende. Die Stimmen sind so gewichtet, dass jede Gruppe gleich stark ist: Studierende haben ein Viertel (Grundordnung § 6 Abs. 1).",
      lang: `<h4>Was er entscheidet</h4>
<p>Der Senat erlässt und ändert die Grundordnung (mit zwei Dritteln), Rahmenordnungen und Rahmenprüfungsordnungen sowie die Ordnungen der Hochschule, soweit nicht andere zuständig sind. Er gibt Empfehlungen und Stellungnahmen zu Fragen von Lehre und Studium, die die ganze Hochschule betreffen (<a data-doc="hg" data-seite="46" data-stelle="Der Senat ist für die nachfolgend aufgeführten Angelegenheiten zuständig" data-bis="von grundsätzlicher Bedeutung sind.">§ 22 Abs. 1 HG</a>, <a data-doc="grundordnung" data-seite="10" data-stelle="Der Senat ist zuständig für" data-bis="Mehrheit von zwei Dritteln seiner gewichteten Stimmen.">Grundordnung § 6 Abs. 3–4</a>).</p>
<h4>Wer drin sitzt</h4>
<p>12 Professor*innen, je 5 akademische Mitarbeitende, Mitarbeitende aus Technik und Verwaltung und Studierende. Die Stimmen werden so gewichtet, dass alle vier Gruppen gleich stark sind. Ohne Stimmrecht sitzen u. a. Rektorat, Dekan*innen und die AStA-Sprecher*in dabei (<a data-doc="grundordnung" data-seite="10" data-stelle="Mitglieder des Senats sind:" data-bis="dem Faktor 5 dividiert wird.">Grundordnung § 6</a>).</p>
<h4>Rolle bei der Prüfungsordnung</h4>
<p>Über einzelne Prüfungsordnungen entscheidet der Senat nicht. Wichtig wird er, wenn ein Problem viele Studiengänge betrifft: über eine Rahmenprüfungsordnung oder eine Empfehlung. Seit August 2026 kann die Grundordnung den studentischen Senatsmitgliedern oder dem AStA ein Vorschlagsrecht für Rahmenprüfungsordnungen geben (<a data-doc="hg" data-seite="117" data-stelle="Die Grundordnung kann vorsehen, dass Rahmenprüfungsordnungen" data-bis="des Allgemeinen Studierendenausschusses">§ 64 Abs. 1a HG</a>). Die Grundordnung der TU tut das bisher nicht.</p>` },
    { id: "rektorat", name: "Rektorat", typ: "gremium", ebene: "zentral", spalte: 4, farbe: "a", url: "/gremien/rektorat/",
      info: "Prüft jede PO auf Rechtmäßigkeit und Vereinbarkeit mit dem Hochschulentwicklungsplan (§ 2 Abs. 4, § 64 Abs. 1 HG). Kann Gremien eine Frist zur Entscheidung setzen (§ 16 Abs. 5 HG).",
      lang: `<h4>Rolle bei der Prüfungsordnung</h4>
<p>Keine PO ohne das Rektorat: Es prüft jede Prüfungsordnung vor dem Erlass und vor der Veröffentlichung auf ihre Rechtmäßigkeit und darauf, ob sie zum Hochschulentwicklungsplan passt (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 HG</a>, <a data-doc="hg" data-seite="13" data-stelle="Prüfungsordnungen sind vor ihrer Veröffentlichung vom Rektorat" data-bis="Hochschulentwicklungsplan zu überprüfen.">§ 2 Abs. 4 HG</a>). Über den Inhalt entscheidet es nicht, das tun Studienbeirat und Fakultätsrat.</p>
<h4>Hebel für Studierende</h4>
<ul><li>Das Rektorat kann von jedem Gremium verlangen, dass es in einer angemessenen Frist über eine Sache berät und entscheidet (<a data-doc="hg" data-seite="38" data-stelle="Das Rektorat kann von allen übrigen Organen" data-bis="beraten und entscheiden.">§ 16 Abs. 5 Satz 3 HG</a>). Hilfreich, wenn ein Antrag liegen bleibt.</li>
<li>Einmal im Semester muss es den studentischen Senatsmitgliedern Gelegenheit zur Information und Beratung über Fragen des Studiums geben (<a data-doc="hg" data-seite="38" data-stelle="Das Rektorat gibt den Vertreterinnen oder Vertretern der Gruppe der Studierenden im Senat" data-bis="in Angelegenheiten des Studiums.">§ 16 Abs. 5 Satz 4 HG</a>).</li></ul>` },
    { id: "rektorin", name: "Rektor*in", typ: "person", ebene: "zentral", spalte: 5, farbe: "a",
      info: "Fertigt alle Ordnungen aus, also unterschreibt sie (Grundordnung § 16 Abs. 2)." },
    { id: "am", name: "Amtliche Mitteilungen", typ: "stelle", ebene: "zentral", spalte: 6, farbe: "l",
      info: "Verkündungsblatt der TU. Eine PO gilt erst nach der Veröffentlichung hier (§ 2 Abs. 4 HG, Grundordnung § 16)." },

    // Fakultät
    { id: "studiendekan", name: "Studiendekan*in", typ: "person", ebene: "fak", spalte: 1, farbe: "a", url: "/gremien/dekanat/",
      info: "Ein Mitglied des Dekanats (Grundordnung § 11 Abs. 3). Leitet den Studienbeirat (§ 28 Abs. 8 HG). Erste Ansprechperson für einen Änderungswunsch." },
    { id: "sb", name: "Studienbeirat", typ: "gremium", ebene: "fak", spalte: 2, farbe: "a", url: "/gremien/studienbeirat/",
      info: "Halb Lehrende, halb Studierende, beide Hälften gleich stark (§ 28 Abs. 8 HG). Macht den Vorschlag für die PO (§ 64 Abs. 1 HG)." },
    { id: "qvkf", name: "QV-Kommission der Fakultät", typ: "gremium", ebene: "fak", spalte: 3, farbe: "a", url: "/gremien/qv-kommission-fakultaet/",
      info: "Kommission zur Qualitätsverbesserung (Grundordnung § 11 Abs. 10). <span class=\"ass\">Zusammensetzung wie bei der Senatskommission (dort 6 von 11 Studierende), wenn die Fakultätsordnung nichts anderes regelt. Noch zu prüfen.</span>" },
    { id: "fr", name: "Fakultätsrat", typ: "gremium", ebene: "fak", spalte: 4, farbe: "a", url: "/gremien/fakultaetsrat/",
      info: "Erlässt die PO (§ 64 Abs. 1 HG). 15 Stimmen: 8 Professor*innen, 3 akademische Mitarbeitende, 1 Technik/Verwaltung, 3 Studierende (Grundordnung § 11 Abs. 7).",
      lang: `<h4>Was er entscheidet</h4>
<p>Der Fakultätsrat beschließt über alle Angelegenheiten der Fakultät, für die nicht das Dekanat oder ein anderes Organ zuständig ist. Dazu gehören die Fakultätsordnung und alle anderen Ordnungen der Fakultät, also auch die Prüfungsordnungen (<a data-doc="hg" data-seite="53" data-stelle="Dem Fachbereichsrat obliegt die Beschlussfassung" data-bis="sonstigen Ordnungen für den Fachbereich zuständig.">§ 28 Abs. 1 HG</a>).</p>
<h4>Wer drin sitzt</h4>
<p>Höchstens 15 stimmberechtigte Mitglieder (<a data-doc="hg" data-seite="53" data-stelle="Stimmberechtigte Mitglieder des Fachbereichsrats sind insgesamt höchstens 15" data-bis="die auch die Amtszeit bestimmt.">§ 28 Abs. 2 HG</a>). An der TU: 8 Professor*innen, 3 akademische Mitarbeitende, 1 Person aus Technik und Verwaltung, 3 Studierende. In Fakultäten mit weniger als 16 wahlberechtigten Professor*innen 6 : 2 : 1 : 2. Studierende werden für ein Jahr gewählt, die anderen für zwei. Die Dekanin oder der Dekan leitet die Sitzungen, ohne Stimmrecht (<a data-doc="grundordnung" data-seite="15" data-stelle="Stimmberechtigte Mitglieder des Fakultätsrats sind" data-bis="Vorsitzende/Vorsitzender des Fakultätsrats.">Grundordnung § 11 Abs. 7–8</a>).</p>
<h4>Wo Studierende Gewicht haben</h4>
<p>Bei einer Prüfungsordnung gilt der Vorschlag des Studienbeirats. Bei organisatorischen Regeln (Zahl der Prüfungen und Module, Prüfungsverfahren, Anwesenheitspflichten) braucht der Fakultätsrat zwei Drittel seiner Stimmen, um davon abzuweichen (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 HG</a>). Das sind 10 von 15. Studierende und akademische Mitarbeitende haben zusammen 6 und können das verhindern.</p>
<p>Ein Drittel der stimmberechtigten Mitglieder kann eine Sitzung mit eigener Tagesordnung verlangen (<a data-doc="grundordnung" data-seite="17" data-stelle="Das Gremium ist unverzüglich einzuberufen" data-bis="Tagesordnungspunkte verlangt.">Grundordnung § 14 Abs. 3</a>). Die Studierenden allein haben dafür nicht genug Stimmen, gemeinsam mit einer weiteren Gruppe schon.</p>` },
    { id: "pa", name: "Prüfungsausschuss", typ: "gremium", ebene: "fak", spalte: 6, farbe: "a",
      info: "Wendet die PO an und entscheidet Einzelfälle. Zusammensetzung steht in der PO selbst (Grundordnung § 14 Abs. 1)." },

    // Studierende
    { id: "studis", name: "Studierende im Studiengang", typ: "person", ebene: "stud", spalte: 0, farbe: "s",
      info: "Merken zuerst, wo eine Regel nicht funktioniert. Wählen Fachschaftsrat und ihre Vertreter*innen in Senat und Fakultätsrat." },
    { id: "fvv", name: "Fachschafts­vollversammlung", typ: "gremium", ebene: "stud", spalte: 1, farbe: "s", url: "/gremien/fachschaftsvollversammlung/",
      info: "Oberstes Organ der Fachschaft. Muss auf Verlangen von 5 % der Fachschaft einberufen werden (FsRO § 14 Abs. 2)." },
    { id: "fsr", name: "Fachschaftsrat", typ: "gremium", ebene: "stud", spalte: 2, farbe: "s", url: "/gremien/fachschaftsrat/",
      info: "Nimmt die fachlichen Belange wahr und soll mit den Vertreter*innen in den Fakultätsgremien zusammenarbeiten (FsRO §§ 3, 5)." },
    { id: "stumi", name: "Studentische Gremien­mitglieder", typ: "person", ebene: "stud", spalte: 3, farbe: "s",
      info: "Die gewählten Studierenden in Studienbeirat und Fakultätsrat. Haben Antrags- und Stimmrecht. Über sie kommt ein Änderungswunsch offiziell auf die Tagesordnung." },
    { id: "fsrk", name: "FsRK", typ: "gremium", ebene: "stud", spalte: 4, farbe: "s",
      info: "Fachschaftsrätekonferenz. Koordiniert die Fachschaften (FsRO § 5 Abs. 3) und bestimmt ein Mitglied der QV-Kommission des Senats." },
    { id: "asta", name: "AStA", typ: "gremium", ebene: "stud", spalte: 5, farbe: "s",
      info: "Vertritt die Studierendenschaft hochschulweit. Bestimmt ein Mitglied der QV-Kommission des Senats (Grundordnung § 7 Abs. 2 Nr. 6)." },
  ],
  schritte: [
    {
      titel: "Problem sammeln",
      wer: ["studis", "fvv", "fsr"],
      normen: ["fsro"],
      kanten: [["studis", "fsr", "melden Fälle"], ["studis", "fvv", "5 % berufen ein"], ["fvv", "fsr", "Beschluss"]],
      text: `<p>Ihr sammelt, wo die PO im Alltag nicht funktioniert: Umfrage, Fälle aus der Sprechstunde, Vergleich mit anderen Studiengängen. Der Fachschaftsrat vertritt die fachlichen Belange (<a data-doc="fsro" data-seite="3" data-stelle="Die Fachschaft hat unbeschadet der Zuständigkeit" data-bis="Selbstverwaltung der">FsRO § 3</a>). Für Rückenwind kann die Fachschaftsvollversammlung abstimmen; 5 % der Fachschaft können sie verlangen (<a data-doc="fsro" data-seite="5" data-stelle="Der FsR führt mindestens einmal im Jahr" data-bis="schriftlich verlangen.">FsRO § 14 Abs. 2</a>).</p>`,
    },
    {
      titel: "Antrag schreiben",
      wer: ["fsr", "stumi", "studiendekan"],
      normen: ["po", "hg"],
      kanten: [["fsr", "stumi", "Antragstext"], ["stumi", "studiendekan", "Gespräch, Tagesordnung"]],
      text: `<p>Schreibt einen konkreten Änderungstext: alte und neue Fassung nebeneinander, mit Begründung. Prüft vorher, ob die Regel überhaupt in die PO gehört (<a data-doc="hg" data-seite="117" data-stelle="Regelungen betreffend Prüfungen einschließlich ihrer Teilnahmevoraussetzungen" data-bis="in der Hochschulprüfungsordnung getroffen werden.">§ 64 Abs. 2 HG</a>). Sprecht früh mit der Studiendekanin oder dem Studiendekan: Diese Person leitet den Studienbeirat und setzt die Tagesordnung.</p>`,
    },
    {
      titel: "Studienbeirat",
      wer: ["studiendekan", "sb", "stumi"],
      normen: ["hg", "fako", "po"],
      kanten: [["stumi", "sb", "Antrag"], ["studiendekan", "sb", "leitet"]],
      text: `<p>Der Studienbeirat beschließt den <strong>Vorschlag</strong> für die neue PO (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 HG</a>). Die Hälfte der Stimmen gehört den Studierenden (<a data-doc="hg" data-seite="54" data-stelle="In Angelegenheiten der Lehre und des Studiums, insbesondere in Angelegenheiten der Studienreform" data-bis="stehen im gleichen Verhältnis zueinander.">§ 28 Abs. 8 HG</a>). Gegen die studentische Hälfte gibt es hier keinen Vorschlag. Das genaue Stimmgewicht regelt die Fakultätsordnung.</p>`,
    },
    {
      titel: "Rechtsprüfung",
      wer: ["rektorat", "sb"],
      normen: ["hg", "rpo"],
      kanten: [["sb", "rektorat", "Entwurf"], ["rpo", "rektorat", "Maßstab"]],
      text: `<p>Das Rektorat prüft den Entwurf auf Rechtmäßigkeit und auf den Hochschulentwicklungsplan. Das Gesetz verlangt die Prüfung <em>vor</em> dem Erlass (<a data-doc="hg" data-seite="116" data-stelle="Hochschulprüfungen werden auf Grund von Prüfungsordnungen abgelegt" data-bis="des Studienbeirats zu erlassen sind.">§ 64 Abs. 1 Satz 1 HG</a>) und vor der Veröffentlichung (<a data-doc="hg" data-seite="13" data-stelle="Prüfungsordnungen sind vor ihrer Veröffentlichung vom Rektorat" data-bis="Hochschulentwicklungsplan zu überprüfen.">§ 2 Abs. 4 HG</a>). <span class="ass">Wie die Vorprüfung in der Verwaltung genau läuft (zuständiges Dezernat, Fristen), ist noch zu klären.</span></p>`,
    },
    {
      titel: "Fakultätsrat",
      wer: ["fr", "stumi", "sb"],
      normen: ["hg", "go"],
      kanten: [["sb", "fr", "Vorschlag"], ["rektorat", "fr", "geprüft"], ["stumi", "fr", "stimmen mit"]],
      text: `<p>Der Fakultätsrat <strong>erlässt</strong> die PO. Will er vom Vorschlag des Studienbeirats abweichen, braucht er bei organisatorischen Regeln eine Zwei-Drittel-Mehrheit: Zahl der Prüfungen und Module, Prüfungsverfahren, Anwesenheitspflichten. Bei allem anderen reicht die einfache Mehrheit (<a data-doc="hg" data-seite="116" data-stelle="Falls der Fachbereichsrat einem Vorschlag" data-bis="ohne einen Vorschlag entscheiden;">§ 64 Abs. 1 Satz 2–3 HG</a>). Studierende haben 3 von 15 Stimmen (<a data-doc="grundordnung" data-seite="15" data-stelle="Stimmberechtigte Mitglieder des Fakultätsrats sind" data-bis="im Verhältnis 6:2:1:2">Grundordnung § 11 Abs. 7</a>).</p>`,
    },
    {
      titel: "Veröffentlichung",
      wer: ["fr", "rektorin", "am", "po"],
      normen: ["hg", "go", "po"],
      kanten: [["fr", "rektorin", "Beschluss"], ["rektorin", "am", "fertigt aus"], ["am", "po", "in Kraft"]],
      text: `<p>Die Rektorin oder der Rektor fertigt die Ordnung aus. Sie erscheint in den Amtlichen Mitteilungen und tritt, wenn sie nichts anderes sagt, am Tag danach in Kraft (<a data-doc="grundordnung" data-seite="19" data-stelle="Ordnungen und zu veröffentlichende Beschlüsse der Universität" data-bis="in den Amtlichen Mitteilungen in Kraft.">Grundordnung § 16</a>, <a data-doc="hg" data-seite="13" data-stelle="Prüfungsordnungen sind vor ihrer Veröffentlichung vom Rektorat" data-bis="Hochschulentwicklungsplan zu überprüfen.">§ 2 Abs. 4 HG</a>). <span class="ass">Meist enthält die Änderung Übergangsregeln für laufende Jahrgänge.</span></p>`,
    },
    {
      titel: "Anwenden",
      gesamtbild: false,
      wer: ["po", "pa", "studis", "fsr"],
      normen: ["po"],
      kanten: [["po", "pa", "gilt für"], ["pa", "studis", "Einzelfälle"], ["fsr", "studis", "informiert"]],
      text: `<p>Ab jetzt entscheidet der Prüfungsausschuss nach der neuen Fassung. Haltet nach: Wurde das Modulhandbuch angepasst? Wissen Lehrende Bescheid? Gebt euren Antrag an die FsRK weiter, damit andere Fachschaften ihn nutzen können.</p>`,
    },
    {
      titel: "Wenn es hakt",
      gesamtbild: false,
      wer: ["qvk", "senat", "asta", "fsrk", "rektorat", "fr"],
      normen: ["hg", "go", "rpo"],
      kanten: [["fsrk", "qvk", "1 Mitglied"], ["asta", "qvk", "1 Mitglied"], ["qvk", "senat", "Vorlage"], ["senat", "rpo", "erlässt"], ["rektorat", "fr", "Frist setzen"]],
      text: `<p>Kommt der Fakultätsrat nicht in die Gänge, kann das Rektorat ihm eine Frist zur Entscheidung setzen (<a data-doc="hg" data-seite="38" data-stelle="Das Rektorat kann von allen übrigen Organen" data-bis="beraten und entscheiden.">§ 16 Abs. 5 HG</a>). Betrifft das Problem viele Studiengänge, gehört es hochschulweit auf den Tisch: Die QV-Kommission des Senats hat eine studentische Mehrheit, und ihre Vorlagen muss der Senat behandeln (<a data-doc="grundordnung" data-seite="12" data-stelle="Die Kommission zur Qualitätsverbesserung von Lehre und Studium." data-bis="muss der Senat behandeln.">Grundordnung § 7 Abs. 2 Nr. 6</a>). Der Senat erlässt Rahmenprüfungsordnungen (<a data-doc="hg" data-seite="46" data-stelle="Erlass und Änderung der Grundordnung, von Rahmenordnungen" data-bis="soweit dieses Gesetz nichts anderes bestimmt;">§ 22 Abs. 1 Nr. 3 HG</a>).</p>`,
    },
  ],
};
