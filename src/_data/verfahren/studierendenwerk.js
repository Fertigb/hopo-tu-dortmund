// Playbook "Mensapreise, Mieten und Sozialbeitrag beeinflussen": Startseiten-Grafik, reduziert. Aufbau siehe src/_lib/netzweg.js.
import netzweg from "../../_lib/netzweg.js";

export default netzweg({
  titel: "Mensapreise, Mieten und Sozialbeitrag beeinflussen",
  intro: "Die Grafik ist die von der Startseite, reduziert auf die Felder rund um das Studierendenwerk. Geh die Schritte oben der Reihe nach durch.",
  nur: ["landtag", "mkw", "stwvr", "stwgf", "stupa", "asta", "studis"],
  extra: [
    { id: "stwg", name: "Studierendenwerks­gesetz", typ: "norm", ebene: "recht", spalte: 0, farbe: "l", url: "/ordnungen/studierendenwerksgesetz/",
      info: "Landesgesetz: Aufgaben, Verwaltungsrat, Geschäftsführung, Finanzierung und Aufsicht der Studierendenwerke." },
    { id: "stwbo", name: "Beitragsordnung Studierendenwerk", typ: "norm", ebene: "recht", spalte: 5, farbe: "w",
      info: "Legt den Sozialbeitrag fest: 97 € pro Semester für TU-Studierende seit dem Wintersemester 2025/26." },
    { id: "ini", name: "Eure Initiative", typ: "person", ebene: "stud", spalte: 1, farbe: "s",
      info: "Eine Liste, der AStA oder eine Gruppe, die Preise, Mieten oder den Sozialbeitrag zum Thema macht." },
  ],
  schritte: [
    {
      titel: "Wer entscheidet was",
      wer: ["stwvr", "stwgf"],
      normen: ["stwg", "stwbo"],
      kanten: [["stwvr", "stwbo", "beschließt"], ["stwvr", "stwgf", "Wirtschaftsplan, Kontrolle"]],
      text: `<p>Der <a href="/gremien/verwaltungsrat/">Verwaltungsrat</a> beschließt die Beitragsordnung, also den Sozialbeitrag, und den jährlichen Wirtschaftsplan (<a data-doc="stwg" data-seite="6" data-stelle="Erlass und Änderung der Beitragsordnung,">§ 6 Abs. 1 Nr. 2</a>, <a data-doc="stwg" data-seite="7" data-stelle="Beschlussfassung über den jährlichen Wirtschaftsplan einschließlich der Stellenübersicht,">Nr. 6 StWG</a>). Die <a href="/gremien/geschaeftsfuehrung-studierendenwerk/">Geschäftsführung</a> leitet das Studierendenwerk und führt seine Geschäfte (<a data-doc="stwg" data-seite="9" data-stelle="Die Geschäftsführung leitet das Studierendenwerk und führt dessen Geschäfte.">§ 9 Abs. 1</a>). <span class="ass">Einzelne Mensapreise und Mieten setzt nach unserem Verständnis die Geschäftsführung im Rahmen des Wirtschaftsplans fest; das ist nicht im Einzelnen geprüft.</span> Mensen und Wohnheime müssen ihre Kosten decken, aber ohne Gewinn (<a data-doc="stwg" data-seite="10" data-stelle="Wirtschaftsbetriebe und Wohnheime sind so zu führen, dass">§ 11 Abs. 1</a>).</p>`,
    },
    {
      titel: "Studentische Sitze besetzen",
      wer: ["stupa", "stwvr", "ini"],
      kanten: [["stupa", "stwvr", "wählt studentische Mitglieder"], ["ini", "stupa", "Kandidat*innen"]],
      text: `<p>Vier der elf Sitze im Verwaltungsrat gehören Studierenden. Gewählt werden sie von den Studierendenparlamenten der Hochschulen, die das Studierendenwerk betreut (<a data-doc="stwg" data-seite="5" data-stelle="Die Mitglieder des Verwaltungsrates im Sinne des § 4 Absatz 1 Nummer 1 werden durch das" data-bis="Zuständigkeitsbereich des Studierendenwerks gewählt.">§ 5 Abs. 1 StWG</a>). Wer im StuPa eine Mehrheit hat, bestimmt also mit, wer dort sitzt. Im Verwaltungsrat sind die Mitglieder aber nicht an Weisungen gebunden (<a data-doc="stwg" data-seite="8" data-stelle="Die Mitglieder des Verwaltungsrates sind bei der Ausübung des Stimmrechts an Weisungen" data-bis="nicht gebunden.">§ 7 Abs. 2</a>). Sucht also Leute aus, denen ihr vertraut, und haltet Kontakt.</p>`,
    },
    {
      titel: "Zahlen besorgen",
      wer: ["stwvr", "stwgf", "ini"],
      kanten: [["stwgf", "stwvr", "Auskunft"], ["stwvr", "ini", "berichten"]],
      text: `<p>Der Verwaltungsrat kann jederzeit Auskunft von der Geschäftsführung verlangen (<a data-doc="stwg" data-seite="7" data-stelle="Er kann sich jederzeit über die Geschäftsführung unterrichten und Auskunft der Mitglieder der Geschäftsführung anfordern.">§ 6 Abs. 1</a>). Der Jahresabschluss muss an den Hochschulen und im Internet veröffentlicht werden (<a data-doc="stwg" data-seite="10" data-stelle="Der Jahresabschluss ist in den Hochschulen im Zuständigkeitsbereich des Studierendenwerks und zusätzlich auf dessen Internetseite zu veröffentlichen.">§ 11 Abs. 4</a>). Die Sitzungen selbst sind nicht öffentlich, wenn die Satzung nichts anderes sagt (<a data-doc="stwg" data-seite="8" data-stelle="Die Sitzungen des Verwaltungsrates sind nicht öffentlich, soweit die Satzung nichts anderes" data-bis="bestimmt.">§ 7 Abs. 3</a>). Mit Zahlen zu Kosten, Auslastung und Rücklagen lässt sich viel besser argumentieren als mit „zu teuer“.</p>`,
    },
    {
      titel: "Druck und Bündnis",
      gesamtbild: false,
      wer: ["ini", "studis", "asta", "stupa"],
      kanten: [["studis", "ini", "Umfrage, Unterschriften"], ["asta", "ini", "Öffentlichkeit"], ["stupa", "ini", "Beschluss, Stellungnahme"]],
      text: `<p>Ein StuPa-Beschluss, eine Umfrage unter Studierenden oder eine gemeinsame Erklärung mit den Studierendenschaften der anderen Dortmunder Hochschulen gibt den studentischen Mitgliedern im Verwaltungsrat Rückenwind. <span class="ass">Aus der Praxis, keine Vorschrift.</span></p>`,
    },
    {
      titel: "Mehrheit im Verwaltungsrat",
      wer: ["stwvr", "stwgf"],
      normen: ["stwbo"],
      kanten: [["stwvr", "stwbo", "einfache Mehrheit"]],
      text: `<p>Der Verwaltungsrat beschließt mit einfacher Mehrheit der Anwesenden (<a data-doc="stwg" data-seite="8" data-stelle="Beschlüsse werden mit einfacher Mehrheit der anwesenden Mitglieder gefasst" data-bis="Stimme der vorsitzenden Person.">§ 7 Abs. 1</a>). Die vier Studierenden brauchen also Verbündete, etwa die zwei Beschäftigten des Studierendenwerks oder die externen Fachleute. Die Geschäftsführung sitzt mit beratender Stimme dabei (<a data-doc="stwg" data-seite="5" data-stelle="Die Geschäftsführung nimmt an den Sitzungen des Verwaltungsrates mit beratender Stimme">§ 4 Abs. 3</a>).</p>`,
    },
    {
      titel: "Land: Zuschüsse und Aufsicht",
      wer: ["landtag", "mkw", "stwvr"],
      normen: ["stwg"],
      kanten: [["landtag", "stwvr", "Zuschüsse"], ["mkw", "stwvr", "Rechtsaufsicht"]],
      text: `<p>Ein großer Teil des Geldes kommt vom Land, „nach Maßgabe des Landeshaushalts“ (<a data-doc="stwg" data-seite="11" data-stelle="Das Land Nordrhein-Westfalen stellt den Studierendenwerken Zuschüsse nach Maßgabe des">§ 12 Abs. 2 StWG</a>). Steigen Preise, weil die Zuschüsse nicht mitwachsen, hilft nur Druck auf den <a href="/gremien/landtag/">Landtag</a>. Das <a href="/gremien/ministerium/">Ministerium</a> prüft nur, ob das Recht eingehalten wird (<a data-doc="stwg" data-seite="12" data-stelle="Aufsichtsbehörde ist das Ministerium" data-bis="Beschlüsse und Maßnahmen aufheben.">§ 14 Abs. 1–2</a>).</p>`,
    },
  ],
});
