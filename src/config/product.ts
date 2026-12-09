export const productConfig = {
  name: "Terapia Ocupacional em Casa",
  price: "R$ 37,90",
  hotmartUrl:
    process.env.NEXT_PUBLIC_HOTMART_URL ||
    "https://pay.hotmart.com/X108866560M",
  metaPixelId:
    process.env.NEXT_PUBLIC_META_PIXEL_ID || "152530646309734",
};

export const kitMaterials = [
  {
    name: "Rotina Visual Infantil",
    pages: 4,
    cover: "/images/ebook/bonus-rotina-visual-capa.webp",
    description:
      "Conjunto de imagens e modelos para organizar a sequência de atividades da rotina, com orientação para personalização.",
  },
  {
    name: "Cartões de Atividades",
    pages: 3,
    cover: "/images/ebook/bonus-cartoes-atividades-capa.webp",
    description:
      "Cartões educativos com objetivos, materiais, resumo e atenção para diferentes propostas de atividades práticas.",
  },
  {
    name: "Diário de Observação Familiar",
    pages: 4,
    cover: "/images/ebook/bonus-diario-observacao-capa.webp",
    description:
      "Fichas para registrar situações, preferências, participação e observações cotidianas da criança.",
  },
  {
    name: "Guia de Materiais Acessíveis",
    pages: 3,
    cover: "/images/ebook/bonus-materiais-acessiveis-capa.webp",
    description:
      "Orientações sobre materiais simples e cuidados para explorar recursos do cotidiano de maneira segura.",
  },
];

export const seasonalCampaign = {
  enabled: true,
  title: "Férias escolares",
  highlight:
    "Férias escolares: mais tempo juntos, mais oportunidades de descobrir e apoiar o desenvolvimento infantil.",
  image: "/campaign-family-placeholder.jpg",
};
