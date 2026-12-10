import type { Metadata } from "next";
import { productConfig } from "@/config/product";
import MetaPixel from "./meta-pixel";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terapia Ocupacional em Casa | Guia educativo para famílias",
  description:
    "Conheça o ebook Terapia Ocupacional em Casa e descubra caminhos educativos para apoiar o desenvolvimento e a autonomia no cotidiano.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <MetaPixel pixelId={productConfig.metaPixelId} />
      </body>
    </html>
  );
}
