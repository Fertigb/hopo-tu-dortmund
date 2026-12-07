import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Schreibt absolute Links (/gremien/...) auf den Unterordner von GitHub Pages um.
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/dokumente");
  // PDF-Betrachter (pdf.js) für die Seitenansicht mit markierten Stellen.
  eleventyConfig.addPassthroughCopy({
    "node_modules/pdfjs-dist/build/pdf.min.mjs": "assets/pdfjs/pdf.min.mjs",
    "node_modules/pdfjs-dist/build/pdf.worker.min.mjs": "assets/pdfjs/pdf.worker.min.mjs",
  });

  // Name im Gremien-Raster -> URL der Seite (aus "raster:" im Frontmatter).
  eleventyConfig.addFilter("rasterLinks", (pages) =>
    Object.fromEntries(pages.filter((p) => p.data.raster).map((p) => [p.data.raster, p.url]))
  );
  // Eingebettete Texte (/texte/<id>/) einer Gruppe aus dokumente.json, in der Reihenfolge der Liste.
  eleventyConfig.addFilter("textGruppe", (pages, gruppe) => pages.filter((p) => p.data.typ === gruppe));
  // Seiten einer Rubrik, sortiert nach Titel.
  eleventyConfig.addFilter("byTitle", (pages) =>
    [...pages].sort((a, b) => a.data.title.localeCompare(b.data.title, "de"))
  );
}

export const config = {
  dir: { input: "src", output: "_site" },
  // Auf GitHub Pages liegt die Seite unter /<repo-name>/; lokal unter /.
  pathPrefix: process.env.PATH_PREFIX || "/",
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
