import fs from "node:fs";
import path from "node:path";
import { createCanvas, DOMMatrix, ImageData, Path2D } from "@napi-rs/canvas";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

globalThis.DOMMatrix = DOMMatrix;
globalThis.ImageData = ImageData;
globalThis.Path2D = Path2D;

const sourceDir = path.join(process.cwd(), "materiais-originais");
const outputDir = path.join(process.cwd(), "public", "images", "ebook");

const selections = [
  {
    file: "Terapia_Ocupacional_em_Casa_Ebook_Ilustrado.pdf",
    pages: [57, 65, 71, 78],
    name: (page) => `ebook-atual-atividade-pagina-${page}`,
  },
  {
    file: "Bônus 1 - Rotina Visual Infantil.pdf",
    pages: [2, 5],
    name: (page) => `bonus-rotina-visual-atual-pagina-${page}`,
  },
  {
    file: "Bônus 2 - Cartões de Atividades.pdf",
    pages: [2, 6],
    name: (page) => `bonus-cartoes-atividades-atual-pagina-${page}`,
  },
  {
    file: "Bônus 3 - Diário de Observação Familiar.pdf",
    pages: [2, 3],
    name: (page) => `bonus-diario-observacao-atual-pagina-${page}`,
  },
  {
    file: "Bônus 4 - Guia de Materiais Acessíveis.pdf",
    pages: [2, 5],
    name: (page) => `bonus-materiais-acessiveis-atual-pagina-${page}`,
  },
];

for (const selection of selections) {
  const pdfPath = path.join(sourceDir, selection.file);
  if (!fs.existsSync(pdfPath)) throw new Error(`PDF não encontrado: ${selection.file}`);
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const document = await pdfjs.getDocument({ data }).promise;
  for (const pageNumber of selection.pages) {
    if (pageNumber < 1 || pageNumber > document.numPages) {
      throw new Error(`Página ${pageNumber} inválida em ${selection.file}`);
    }
    const page = await document.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1.65 });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({ canvas, canvasContext: canvas.getContext("2d"), viewport }).promise;
    const outputPath = path.join(outputDir, `${selection.name(pageNumber)}.webp`);
    if (fs.existsSync(outputPath)) throw new Error(`Recusando sobrescrever imagem existente: ${outputPath}`);
    const image = await canvas.encode("webp", 92);
    fs.writeFileSync(outputPath, image, { flag: "wx" });
    console.log(`${selection.file} | página ${pageNumber} | ${path.basename(outputPath)} | ${image.byteLength} bytes`);
  }
}
