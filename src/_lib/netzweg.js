// Baut die Grafik eines Playbooks aus der Vernetzungsgrafik der Startseite (src/_data/verfahren/uebersicht.js).
// So sieht jedes Playbook aus wie die Startseite, nur mit den Feldern, die für diesen Weg wichtig sind,
// und mit nummerierten Schritten.
//   nur:     ids der Startseiten-Felder, die gezeigt werden (alle anderen werden ausgeblendet)
//   extra:   zusätzliche Felder nur für dieses Playbook (auf freie Plätze der Startseite legen)
//   aendern: { id: { ...Felder } } überschreibt einzelne Angaben eines Startseiten-Felds (z. B. info)
//   schritte: wie in po-aendern.js früher: titel, wer, normen, kanten, text, gesamtbild
import basis from "../_data/verfahren/uebersicht.js";

export default function netzweg({ titel, intro, nur, extra = [], aendern = {}, schritte }) {
  const knoten = basis.knoten
    .filter((k) => nur.includes(k.id))
    .map((k) => ({ ...k, ...(aendern[k.id] || {}) }))
    .concat(extra);
  const ids = new Set(knoten.map((k) => k.id));
  const belegt = new Set();
  for (const k of knoten) {
    const p = k.ebene + ":" + k.spalte;
    if (belegt.has(p)) throw new Error(`netzweg "${titel}": Platz ${p} doppelt belegt (${k.id})`);
    belegt.add(p);
  }
  for (const id of nur) if (!ids.has(id)) throw new Error(`netzweg "${titel}": unbekanntes Feld ${id}`);
  const fertig = schritte.map((s) => {
    const wer = s.wer || [], normen = s.normen || [], kanten = s.kanten || [];
    for (const id of [...wer, ...normen, ...kanten.flatMap((x) => [x[0], x[1]])])
      if (!ids.has(id)) throw new Error(`netzweg "${titel}", Schritt "${s.titel}": Feld ${id} fehlt`);
    return { ...s, wer, normen, kanten };
  });
  const ebenen = basis.ebenen.filter((e) => knoten.some((k) => k.ebene === e.id));
  return { titel, intro, ebenen, knoten, kanten: [], schritte: fertig };
}
