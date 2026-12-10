import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { productConfig } from "@/config/product";
import styles from "./nova/nova.module.css";

export const metadata: Metadata = {
  title: "Terapia Ocupacional em Casa | Um guia para famílias",
  description:
    "Um material educativo para compreender o desenvolvimento infantil e encontrar possibilidades de participação na rotina familiar.",
};

const chapters = [
  "Conhecendo a Terapia Ocupacional Infantil",
  "Compreendendo o Desenvolvimento Infantil",
  "Processamento e Experiências Sensoriais",
  "Coordenação Motora Fina",
  "Coordenação Motora Ampla e Consciência Corporal",
  "Autonomia nas Atividades de Vida Diária",
  "Atenção, Organização e Participação",
  "O Brincar como Oportunidade de Desenvolvimento",
  "Adaptando o Ambiente e as Atividades",
  "Construindo uma Rotina de Apoio em Casa",
];

type ActivityPage = {
  src: string;
  title: string;
  area: string;
  pdfPage: number;
  alt: string;
};

const ebookCover = "/images/ebook/ebook-capa.png";

const activityPages: ActivityPage[] = [
  {
    src: "/images/ebook/ebook-atual-atividade-pagina-57.webp",
    title: "Caixa de tecidos",
    area: "Experiências sensoriais",
    pdfPage: 57,
    alt: "Página 57 do ebook: ficha da atividade Caixa de tecidos, com objetivo, materiais, preparação, passos, adaptações e cuidados.",
  },
  {
    src: "/images/ebook/ebook-atual-atividade-pagina-65.webp",
    title: "Passar objetos grandes de um pote a outro",
    area: "Coordenação motora fina",
    pdfPage: 65,
    alt: "Página 65 do ebook: ficha ilustrada Passar objetos grandes de um pote a outro.",
  },
  {
    src: "/images/ebook/ebook-atual-atividade-pagina-71.webp",
    title: "Caminhada dos animais",
    area: "Coordenação motora ampla",
    pdfPage: 71,
    alt: "Página 71 do ebook: ficha ilustrada Caminhada dos animais, com sequência e orientações práticas.",
  },
  {
    src: "/images/ebook/ebook-atual-atividade-pagina-78.webp",
    title: "Lavar as mãos com sequência visual",
    area: "Autonomia no dia a dia",
    pdfPage: 78,
    alt: "Página 78 do ebook: ficha ilustrada Lavar as mãos com sequência visual.",
  },
];

const bonusShowcase = [
  {
    name: "Rotina Visual Infantil",
    number: "Bônus 1",
    description:
      "Sequências para organizar momentos do dia, antecipar transições e apoiar tarefas como lavar as mãos.",
    pages: [
      { src: "/images/ebook/bonus-rotina-visual-atual-pagina-2.webp", label: "Rotinas da manhã e da tarde", page: 2 },
      { src: "/images/ebook/bonus-rotina-visual-atual-pagina-5.webp", label: "Passos de uma tarefa e rotina para sair de casa", page: 5 },
    ],
    accent: "routine" as const,
  },
  {
    name: "Cartões de Atividades e Comunicação",
    number: "Bônus 2",
    description:
      "Cartões ilustrados de atividades e apoios visuais para expressar necessidades, escolhas e pedidos.",
    pages: [
      { src: "/images/ebook/bonus-cartoes-atividades-atual-pagina-2.webp", label: "Cartões de atividades com objetivo, materiais e resumo", page: 2 },
      { src: "/images/ebook/bonus-cartoes-atividades-atual-pagina-6.webp", label: "Cartões visuais de necessidades, escolhas e pedidos", page: 6 },
    ],
    accent: "cards" as const,
  },
  {
    name: "Diário de Observação Familiar",
    number: "Bônus 3",
    description:
      "Fichas para acompanhar atividades, preferências, participação e situações da rotina da criança.",
    pages: [
      { src: "/images/ebook/bonus-diario-observacao-atual-pagina-2.webp", label: "Ficha diária para anotações familiares", page: 2 },
      { src: "/images/ebook/bonus-diario-observacao-atual-pagina-3.webp", label: "Panorama semanal e situações do cotidiano", page: 3 },
    ],
    accent: "diary" as const,
  },
  {
    name: "Guia de Materiais Acessíveis",
    number: "Bônus 4",
    description:
      "Tabelas com materiais do cotidiano, possibilidades de exploração e cuidados para usar em casa.",
    pages: [
      { src: "/images/ebook/bonus-materiais-acessiveis-atual-pagina-2.webp", label: "Materiais de papel e de cozinha", page: 2 },
      { src: "/images/ebook/bonus-materiais-acessiveis-atual-pagina-5.webp", label: "Materiais para movimento e exploração", page: 5 },
    ],
    accent: "materials" as const,
  },
];

function CheckoutLink({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <a
      className={className}
      href={productConfig.hotmartUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function ProductMockup({ className }: { className: string }) {
  return (
    <figure className={`${styles.productMockup} ${className}`} aria-label="Mockup do ebook e dos quatro materiais complementares, com páginas reais dos PDFs">
      <div className={styles.mockBook}>
        <Image
          src={ebookCover}
          alt="Capa oficial do ebook Terapia Ocupacional em Casa"
          fill
          sizes="(max-width: 760px) 48vw, 28vw"
        />
      </div>
      <div className={styles.mockBonus} aria-label="Mockups dos quatro bônus com páginas internas">
        {bonusShowcase.map((bonus, index) => (
          <div className={styles.mockBonusCover} key={bonus.name}>
            <div className={styles.mockBonusPages}>
              {bonus.pages.map((page) => (
                <div className={styles.mockBonusPage} key={page.src}>
                  <Image src={page.src} alt="" fill sizes="(max-width: 760px) 15vw, 8vw" />
                </div>
              ))}
            </div>
            <span>0{index + 1}</span>
          </div>
        ))}
      </div>
      <figcaption className={styles.mockupCaption}>
        <span>Páginas reais dos arquivos atuais</span>
        <strong>Ebook principal + 4 materiais complementares</strong>
      </figcaption>
    </figure>
  );
}

function ActivityPagePreview({
  page,
  mode,
}: {
  page: ActivityPage;
  mode: "tablet" | "phone" | "paper";
}) {
  return (
    <div
      className={`${styles.activityPagePreview} ${mode === "phone" ? styles.activityPagePhone : ""} ${mode === "paper" ? styles.activityPagePaper : ""}`}
      aria-label={`${page.title}, página real do ebook`}
    >
      <Image src={page.src} alt="" fill sizes="(max-width: 760px) 32vw, 24vw" />
    </div>
  );
}

function HeroProductShowcase() {
  return (
    <figure
      className={styles.heroShowcase}
      aria-label="Mockups de livro, tablet, página e celular exibindo fichas reais do banco de atividades"
    >
      <div className={styles.heroTablet} aria-hidden="true">
        <div className={styles.heroTabletShell}>
          <div className={styles.heroTabletScreen}>
            <ActivityPagePreview page={activityPages[1]} mode="tablet" />
          </div>
        </div>
      </div>
      <div className={styles.heroPrintedBook} aria-hidden="true">
        <div className={styles.heroPrintedCover}>
          <Image src={ebookCover} alt="" fill sizes="200px" />
        </div>
        <span className={styles.heroSpiral}>
          {Array.from({ length: 13 }, (_, index) => (
            <i key={index} />
          ))}
        </span>
      </div>
      <div className={styles.heroPhone} aria-hidden="true">
        <div className={styles.heroPhoneScreen}>
          <ActivityPagePreview page={activityPages[3]} mode="phone" />
        </div>
        <span className={styles.heroPhoneSpeaker} />
      </div>
      <span className={styles.showcaseDecoration} aria-hidden="true">✳</span>
      <figcaption className={styles.showcaseNote}>
        Fichas verdadeiras do banco de atividades práticas.
      </figcaption>
    </figure>
  );
}
function FamilyPhoto({ scene }: { scene: "play" | "routine" }) {
  const isRoutine = scene === "routine";
  const photo = isRoutine
    ? "/images/ebook/participacao-familiar-pexels-4474039.jpg"
    : "/images/ebook/familia-brincadeira-pexels-12788412.jpg";
  return (
    <Image
      className={`${styles.familyPhoto} ${isRoutine ? styles.familyPhotoRoutine : styles.familyPhotoPlay}`}
      src={photo}
      alt={
        isRoutine
          ? "Adulto e criança compartilham uma atividade cotidiana em casa"
          : "Responsável e criança brincam juntas no chão da sala"
      }
      fill
      sizes="(max-width: 760px) 100vw, 52vw"
    />
  );
}

export default function NovaPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#conteudo-principal">
        Ir para o conteúdo
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#inicio" aria-label="Início">
            <span className={styles.brandSeal} aria-hidden="true">
              TO
            </span>
            <span>
              Terapia Ocupacional
              <small>em casa</small>
            </span>
          </a>
          <nav className={styles.navigation} aria-label="Navegação principal">
            <a href="#guia">O guia</a>
            <a href="#materiais">Materiais</a>
            <a className={styles.navCta} href="#guia">
              Quero conhecer o guia <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo-principal">
        <section className={styles.hero} id="inicio">
          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <p className={styles.heroEyebrow}>
                <span aria-hidden="true" />
                Um guia digital para famílias
              </p>
              <h1>
                O{"\u00a0"}desenvolvimento infantil{" "}
                <em>também acontece em casa.</em>
              </h1>
              <p className={styles.heroLead}>
                Atividades, orientações e recursos para compreender melhor o
                desenvolvimento do seu filho e encontrar novas possibilidades
                no dia a dia.
              </p>
              <CheckoutLink className={styles.primaryButton}>
                Quero conhecer o guia <span aria-hidden="true">↗</span>
              </CheckoutLink>
              <p className={styles.heroDisclaimer}>
                Um material educativo. A família participa da rotina — não
                precisa assumir o papel de terapeuta.
              </p>
              <div className={styles.heroFacts} aria-label="O que vem no material">
                <div>
                  <strong>100</strong>
                  <span>páginas</span>
                </div>
                <div>
                  <strong>{chapters.length}</strong>
                  <span>capítulos</span>
                </div>
                <div>
                  <strong>42</strong>
                  <span>fichas práticas</span>
                </div>
              </div>
            </div>

            <div className={styles.heroStage}>
              <HeroProductShowcase />
            </div>
          </div>
          <div className={styles.heroTicker} aria-label="Temas do material">
            <span>Desenvolvimento</span>
            <i aria-hidden="true" />
            <span>Brincar</span>
            <i aria-hidden="true" />
            <span>Autonomia</span>
            <i aria-hidden="true" />
            <span>Vida em família</span>
          </div>
        </section>

        <section className={styles.editorial} id="familias">
          <div className={styles.editorialImage}>
            <FamilyPhoto scene="play" />
            <span className={styles.imageIndex}>01 / BRINCADEIRA</span>
            <p className={styles.imageNote}>
              O cotidiano não precisa ser perfeito para ser cheio de
              possibilidades.
            </p>
          </div>
          <div className={styles.editorialCopy}>
            <p className={styles.eyebrow}>Para quem cuida, ama e acompanha</p>
            <h2>
              Entre uma refeição, uma brincadeira e a hora de sair, surgem
              perguntas.
            </h2>
            <p>
              Por que algumas tarefas parecem mais difíceis? Como acompanhar
              os interesses da criança? O que pode tornar uma atividade mais
              convidativa?
            </p>
            <div className={styles.editorialQuestions}>
              <p>
                <span>“</span> Como apoiar sem pressionar?
              </p>
              <p>
                <span>“</span> Por onde começar em casa?
              </p>
              <p>
                <span>“</span> O que observar no dia a dia?
              </p>
            </div>
            <a className={styles.underlinedLink} href="#proposta">
              Conheça a proposta do guia <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className={styles.method} id="proposta">
          <div className={styles.methodIntro}>
            <p className={styles.eyebrow}>Um olhar mais atento para a rotina</p>
            <h2>
              Conhecer. <em>Observar.</em> Participar.
            </h2>
            <p>
              O guia organiza conhecimentos e sugestões para que a família
              compreenda melhor o cotidiano da criança — sem transformar a
              casa em clínica.
            </p>
          </div>
          <ol className={styles.methodPath}>
            <li>
              <span className={styles.methodGlyph} aria-hidden="true">
                ◌
              </span>
              <span className={styles.methodNumber}>01</span>
              <h3>Entenda o contexto</h3>
              <p>Conheça aspectos do desenvolvimento presentes na rotina.</p>
            </li>
            <li>
              <span className={styles.methodGlyph} aria-hidden="true">
                ◎
              </span>
              <span className={styles.methodNumber}>02</span>
              <h3>Observe a criança</h3>
              <p>Considere interesses, preferências e limites individuais.</p>
            </li>
            <li>
              <span className={styles.methodGlyph} aria-hidden="true">
                ↗
              </span>
              <span className={styles.methodNumber}>03</span>
              <h3>Participe do cotidiano</h3>
              <p>Explore possibilidades junto com a criança, sem cobranças.</p>
            </li>
          </ol>
          <p className={styles.methodFootnote}>
            Sugestões educativas não são diagnóstico, tratamento ou promessa
            de resultado.
          </p>
        </section>

        <section className={styles.guideSection} id="guia">
          <div className={styles.guideVisual}>
            <div className={styles.guideHalo} aria-hidden="true" />
            <ProductMockup className={styles.guideMockup} />
          </div>
          <div className={styles.guideCopy}>
            <p className={styles.eyebrow}>Conheça o material principal</p>
            <h2>
              Um guia para compreender antes de sair procurando respostas
              prontas.
            </h2>
            <p>
              O PDF tem 100 páginas, dez capítulos e 42 fichas práticas ilustradas em diferentes áreas do desenvolvimento.
            </p>
            <div className={styles.chapterListHeading}>
              <span>NO EBOOK</span>
              <span>10 CAPÍTULOS</span>
            </div>
            <ol className={styles.chapterList}>
              {chapters.map((chapter, index) => (
                <li key={chapter}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {chapter}
                </li>
              ))}
            </ol>
            <a className={styles.underlinedLink} href="#atividades">
              Ver exemplos de páginas <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>




        <section className={styles.activitySection} id="atividades">
          <div className={styles.activityHeading}>
            <div>
              <p className={styles.eyebrow}>Banco de atividades práticas</p>
              <h2>Fichas para olhar de perto.</h2>
            </div>
            <p>
              As páginas reais mostram propostas, materiais e orientações
              organizadas para consulta — sempre como possibilidades de
              participação, não como protocolo terapêutico.
            </p>
          </div>
          <p className={styles.currentPdfLabel}>
            Páginas reais dos arquivos atuais
          </p>
          <div className={styles.activityCatalog}>
            {activityPages.map((page, index) => (
              <figure className={styles.catalogCard} key={page.src}>
                <span className={styles.catalogNumber}>FICHA PRÁTICA · 0{index + 1}</span>
                <a
                  className={styles.catalogImage}
                  href={page.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir página ${page.pdfPage} ampliada: ${page.title}`}
                >
                  <Image
                    src={page.src}
                    alt={page.alt}
                    fill
                    sizes="(max-width: 760px) 72vw, (max-width: 1100px) 42vw, 23vw"
                  />
                </a>
                <figcaption>
                  <strong>{page.title}</strong>
                  <span>{page.area} · página {page.pdfPage}</span>
                </figcaption>
              </figure>
            ))}
            <div className={styles.catalogNote}>
              <span aria-hidden="true">✳</span>
              <p>
                As atividades incluem materiais, etapas, adaptações e pontos
                para observar.
              </p>
              <a href="#materiais">
                Veja os materiais complementares <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className={styles.bonusSection} id="materiais">
          <div className={styles.bonusHeader}>
            <div>
              <p className={styles.eyebrow}>Materiais complementares</p>
              <h2>Quatro bônus para apoiar a rotina em casa.</h2>
            </div>
            <p>
              Junto ao ebook Terapia Ocupacional em Casa, você recebe recursos
              práticos para organizar, observar e explorar atividades do dia a dia.
            </p>
          </div>
          <div className={styles.bonusShowcase}>
            {bonusShowcase.map((bonus, index) => (
              <article
                className={`${styles.bonusFeature} ${styles[`bonusFeature${index + 1}`]} ${styles[`bonusFeature${bonus.accent}`]}`}
                key={bonus.name}
              >
                <div className={styles.bonusFeatureVisual}>
                  <div className={styles.bonusPageStack}>
                    {bonus.pages.map((page, pageIndex) => (
                      <a
                        className={`${styles.bonusPage} ${pageIndex === 0 ? styles.bonusPageFront : styles.bonusPageBack}`}
                        href={page.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir página ${page.page} ampliada: ${page.label}`}
                        key={page.src}
                      >
                        <Image
                          src={page.src}
                          alt={page.label}
                          fill
                          sizes="(max-width: 760px) 42vw, (max-width: 1100px) 23vw, 18vw"
                        />
                      </a>
                    ))}
                  </div>
                  <span className={styles.bonusPreviewLabel}>Páginas internas do PDF</span>
                  <span className={styles.bonusVisualIndex}>0{index + 1}</span>
                </div>
                <div className={styles.bonusFeatureCopy}>
                  <span className={styles.bonusFeatureNumber}>{bonus.number} <i aria-hidden="true">·</i> PDF</span>
                  <h3>{bonus.name}</h3>
                  <p>{bonus.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.holidaySection} id="ferias">
          <div className={styles.holidayPhoto}>
            <Image
              src="/images/ebook/ferias-atividades-criativas-pexels-7104393.jpg"
              alt="Família reunida em casa enquanto crianças desenham e pintam"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
            />
            <span>IDEIAS SIMPLES PARA VIVER O COTIDIANO JUNTOS</span>
          </div>
          <div className={styles.holidayCopy}>
            <p className={styles.eyebrow}>Um período com mais tempo em casa</p>
            <h2>As férias também podem ser momentos de desenvolvimento</h2>
            <p>
              Com a mudança da rotina, pode surgir a dúvida sobre o que fazer em
              casa. O guia reúne ideias e orientações para explorar brincadeiras
              e tarefas do cotidiano com a criança, respeitando seu ritmo,
              interesses e possibilidades.
            </p>
            <ul className={styles.holidayIdeas}>
              <li>Brincadeiras com movimento e coordenação</li>
              <li>Pequenas tarefas que convidam à autonomia</li>
              <li>Experiências sensoriais com materiais acessíveis</li>
              <li>Momentos de participação e interação em família</li>
            </ul>
            <p className={styles.holidayNote}>
              São sugestões educativas para inspirar momentos em casa — não um
              tratamento ou uma promessa de resultado.
            </p>
          </div>
        </section>
        <section className={styles.routine}>
          <div className={styles.routineImage}>
            <FamilyPhoto scene="routine" />
            <span className={styles.routineImageLabel}>
              O cotidiano também é lugar de descoberta.
            </span>
          </div>
          <div className={styles.routineCopy}>
            <p className={styles.eyebrow}>Uma leitura para o dia a dia</p>
            <h2>Consulte no seu tempo. Converse em família.</h2>
            <p>
              Uma página pode inspirar uma pergunta. Uma observação pode ajudar
              a explicar uma situação a quem acompanha a criança. O material
              serve como apoio informativo para essas conversas.
            </p>
            <div className={styles.routineMoments}>
              <span>Na hora de brincar</span>
              <span>Nas tarefas do dia</span>
              <span>Ao conversar com profissionais</span>
            </div>
            <p className={styles.educationalNote}>
              O guia não substitui avaliação ou acompanhamento profissional.
            </p>
          </div>
        </section>

        <section className={styles.offer} id="oferta">
          <div className={styles.offerHeading}>
            <p className={styles.eyebrow}>Conhecimento que cabe na rotina</p>
            <h2>O guia completo, em formato digital.</h2>
          </div>
          <div className={styles.offerPanel}>
            <div className={styles.offerArtwork}>
              <ProductMockup className={styles.offerMockup} />
              <span className={styles.offerSeal}>
                MATERIAL
                <strong>EDUCATIVO</strong>
              </span>
            </div>
            <div className={styles.offerDetails}>
              <span className={styles.offerKicker}>
                TERAPIA OCUPACIONAL EM CASA
              </span>
              <h3>Um guia para famílias que querem compreender mais.</h3>
              <ul className={styles.offerList}>
                <li>Ebook com 100 páginas, {chapters.length} capítulos e 42 fichas práticas ilustradas.</li>
                <li>Banco com 42 atividades práticas organizadas em fichas ilustradas.</li>
                {bonusShowcase.map((bonus) => (
                  <li key={bonus.name}>{bonus.name}</li>
                ))}
              </ul>
              <div className={styles.offerPrice}>
                <span>Preço atual</span>
                <strong>{productConfig.price}</strong>
              </div>
              <CheckoutLink className={styles.offerButton}>
                Quero garantir meu acesso <span aria-hidden="true">↗</span>
              </CheckoutLink>
              <div className={styles.offerGuarantee}>
                <span aria-hidden="true">7</span>
                <p>
                  <strong>7 dias de garantia</strong>
                  Você tem 7 dias para conhecer o material. Se não ficar
                  satisfeito(a), poderá solicitar o reembolso dentro desse
                  prazo, conforme as condições da plataforma.
                </p>
              </div>
              <p className={styles.offerFinePrint}>
                O pagamento e o acesso são tratados pela Hotmart. Confira no
                checkout as condições vigentes da compra.
              </p>
            </div>
          </div>
          <div className={styles.deliveryStrip}>
            <span>01 · Finalize pela Hotmart</span>
            <i aria-hidden="true" />
            <span>02 · Confira o e-mail após a confirmação</span>
            <i aria-hidden="true" />
            <span>03 · Acesse os arquivos digitais</span>
          </div>
        </section>

        <section className={styles.faqSection} id="duvidas">
          <div className={styles.faqIntro}>
            <p className={styles.eyebrow}>Perguntas frequentes</p>
            <h2>Antes de escolher o guia.</h2>
            <p>
              Se a sua dúvida for específica sobre a criança, converse com um
              profissional que possa orientar a família.
            </p>
          </div>
          <div className={styles.faqList}>
            <details>
              <summary>Para quem este material foi pensado?</summary>
              <p>
                Para mães, pais e cuidadores que desejam compreender melhor o
                desenvolvimento infantil e o cotidiano da criança.
              </p>
            </details>
            <details>
              <summary>O ebook substitui terapia ou avaliação?</summary>
              <p>
                Não. É um material educativo e informativo; não diagnostica,
                não prescreve tratamento e não substitui acompanhamento
                profissional.
              </p>
            </details>
            <details>
              <summary>Preciso aplicar as atividades como terapeuta?</summary>
              <p>
                Não. A proposta é oferecer informação e possibilidades de
                participação familiar, sem atribuir à família o papel de
                terapeuta.
              </p>
            </details>
            <details>
              <summary>Quais materiais complementares acompanham o ebook?</summary>
              <p>
                Rotina Visual Infantil, Cartões de Atividades e Comunicação, Diário de
                Observação Familiar e Guia de Materiais Acessíveis.
              </p>
            </details>
            <details>
              <summary>Como recebo os arquivos?</summary>
              <p>
                Após a confirmação do pagamento, confira o e-mail enviado pela
                Hotmart e siga as orientações para acessar e baixar os
                materiais digitais.
              </p>
            </details>
            <details>
              <summary>Como funciona a garantia?</summary>
              <p>
                Você tem 7 dias para conhecer o material. Se não ficar
                satisfeito(a), poderá solicitar o reembolso dentro desse prazo,
                conforme as condições da plataforma.
              </p>
            </details>
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.finalContent}>
            <p className={styles.eyebrow}>Um passo de cada vez</p>
            <h2>
              Mais compreensão para acompanhar a infância como ela acontece.
            </h2>
            <p>
              Conheça o conteúdo completo e decida se o guia faz sentido para a
              sua família.
            </p>
            <CheckoutLink className={styles.primaryButton}>
              Quero começar em casa <span aria-hidden="true">↗</span>
            </CheckoutLink>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <a className={styles.brand} href="#inicio">
            <span className={styles.brandSeal} aria-hidden="true">
              TO
            </span>
            <span>
              Terapia Ocupacional
              <small>em casa</small>
            </span>
          </a>
          <p>
            Material educativo e informativo. Não substitui avaliação ou
            acompanhamento profissional.
          </p>
          <a className={styles.footerTop} href="#inicio">
            Voltar ao início ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
