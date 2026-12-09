import fs from "node:fs";
import path from "node:path";
import {
  createCanvas,
  DOMMatrix,
  ImageData,
  Path2D,
} from "@napi-rs/canvas";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

globalThis.DOMMatrix = DOMMatrix;
globalThis.ImageData = ImageData;
globalThis.Path2D = Path2D;

const root = process.cwd();
const sourceDir = path.join(root, "materiais-originais");
const outputDir = path.join(root, "public", "images", "ebook");
fs.mkdirSync(outputDir, { recursive: true });

const materials = [
  ["Terapia_Ocupacional_em_Casa_Ebook.pdf", "ebook"],
  ["Bonus_1_Rotina_Visual_Infantil.pdf", "bonus-rotina-visual"],
  ["Bonus_2_Cart_es_de_Atividades.pdf", "bonus-cartoes-atividades"],
  ["Bonus_3_Di_rio_de_Observa_o_Familiar.pdf", "bonus-diario-observacao"],
  ["Bonus_4_Guia_de_Materiais_Acess_veis.pdf", "bonus-materiais-acessiveis"],
];

async function extractMaterial(fileName, slug) {
  const data = new Uint8Array(fs.readFileSync(path.join(sourceDir, fileName)));
  const document = await pdfjs.getDocument({ data }).promise;
  const pageCount = document.numPages;
  const textByPage = [];

  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    const page = await document.getPage(pageNumber);
    const textContent = await page.getTextContent();
    textByPage.push(
      textContent.items.map((item) => ("str" in item ? item.str : "")).join(" "),
    );
  }

  async function renderPage(pageNumber, outputName, scale = 1.5) {
    const page = await document.getPage(pageNumber);
    const viewport = page.getViewport({ scale });
    const canvas = createCanvas(
      Math.ceil(viewport.width),
      Math.ceil(viewport.height),
    );
    await page.render({
      canvas: canvas,
      canvasContext: canvas.getContext("2d"),
      viewport,
    }).promise;
    fs.writeFileSync(
      path.join(outputDir, `${outputName}.webp`),
      await canvas.encode("webp", 88),
    );
  }

  await renderPage(1, `${slug}-capa`);

  const tocIndex = textByPage.findIndex((text, index) =>
    index > 0 &&
    /sum[aá]rio|conte[uú]do|cap[ií]tulo/i.test(text),
  );

  const output = {
    fileName,
    slug,
    pageCount,
    tocPage: tocIndex >= 0 ? tocIndex + 1 : null,
  };

  if (slug === "ebook") {
    const candidates = [
      tocIndex >= 0 ? tocIndex + 1 : 2,
      4,
      Math.min(12, pageCount),
      Math.min(24, pageCount),
    ];
    const uniqueCandidates = [...new Set(candidates)];
    for (const [index, pageNumber] of uniqueCandidates.entries()) {
      await renderPage(pageNumber, `ebook-pagina-${index + 1}`, 1.35);
    }
  } else {
    const candidates = [
      1,
      Math.min(2, pageCount),
      Math.min(4, pageCount),
    ];
    const uniqueCandidates = [...new Set(candidates)];
    for (const [index, pageNumber] of uniqueCandidates.entries()) {
      await renderPage(pageNumber, `${slug}-pagina-${index + 1}`, 1.35);
    }
  }

  console.log(JSON.stringify(output));
}

for (const [fileName, slug] of materials) {
  await extractMaterial(fileName, slug);
}
