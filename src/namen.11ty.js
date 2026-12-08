// /namen.json: welche Namen im Text automatisch auf welche Seite zeigen (für assets/vorschau.js).
// Quelle: Titel und Frontmatter "namen: [...]" der Gremien- und Ordnungsseiten,
// dazu "namen" aus src/_data/dokumente.json für die eingebetteten Texte (/texte/<id>/).
export default class {
  data() {
    return { permalink: "/namen.json", eleventyExcludeFromCollections: true };
  }
  render(data) {
    const namen = {};
    const setze = (n, url) => { if (n && !namen[n]) namen[n] = url; };
    for (const tag of ["gremien", "ordnungen", "glossar"]) {
      for (const p of data.collections[tag] || []) {
        (p.data.namen || []).forEach((n) => setze(n, p.url));
        setze(p.data.title, p.url);
      }
    }
    for (const [id, d] of Object.entries(data.dokumente.liste)) {
      if (!d.datei) continue;
      (d.namen || []).forEach((n) => setze(n, "/texte/" + id + "/"));
    }
    return JSON.stringify(namen);
  }
}
