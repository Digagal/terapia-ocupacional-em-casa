import Image from "next/image";
import {
  kitMaterials,
  productConfig,
  seasonalCampaign,
} from "@/config/product";

export default function Home() {
  const topics = [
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

  const challenges = [
    {
      title: "Mais tempo juntos",
      text: "O que fazer para aproveitar melhor as horas em casa?",
      imageClass: "challenge-photo-one",
    },
    {
      title: "Escolhas com sentido",
      text: "Como descobrir atividades que façam sentido para a criança?",
      imageClass: "challenge-photo-two",
    },
    {
      title: "Pequenas autonomias",
      text: "Como incentivar atitudes espontâneas no cotidiano?",
      imageClass: "challenge-photo-three",
      imageSrc: "/images/ebook/pequenas-autonomias.png",
    },
  ];

  const faqs = [
    {
      question: "Para quem este guia foi pensado?",
      answer:
        "Para mães, pais e cuidadores que desejam compreender melhor o desenvolvimento infantil e conhecer possibilidades de apoio no cotidiano familiar.",
    },
    {
      question: "O ebook substitui acompanhamento terapêutico?",
      answer:
        "Não. O conteúdo é educativo e informativo e não substitui avaliação ou acompanhamento de profissionais especializados.",
    },
    {
      question: "Preciso ter formação em Terapia Ocupacional?",
      answer:
        "Não. O material foi pensado para tornar conceitos da área compreensíveis para famílias.",
    },
    {
      question: "Como saber se as orientações são adequadas?",
      answer:
        "Considere a idade, os interesses e as necessidades reais da criança. Para dúvidas específicas ou condições de saúde, procure orientação profissional.",
    },
  ];

  const hotmartUrl = productConfig.hotmartUrl;

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#inicio" aria-label="Início">
            <span className="brand-mark">TO</span>
            <span>{productConfig.name}</span>
          </a>
          <a className="nav-link" href="#oferta">Conhecer o guia</a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          {seasonalCampaign.enabled && (
            <div className="campaign-strip">
              <span>{seasonalCampaign.title}</span>
              <p>{seasonalCampaign.highlight}</p>
            </div>
          )}
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Um guia educativo para mães, pais e cuidadores</p>
              <h1>Nas férias, cada momento pode ser uma nova oportunidade de desenvolvimento.</h1>
              <p className="hero-text">
                Descubra como aproveitar momentos simples em casa para brincar, conhecer melhor as necessidades do seu filho e apoiar sua autonomia no dia a dia.
              </p>
              <a className="button button-primary" href="#oferta">
                Quero conhecer o guia
              </a>
            </div>

            <div className="hero-visual">
              <div className="family-photo" role="img" aria-label="Espaço reservado para fotografia acolhedora de família">
                <span>Imagem familiar</span>
              </div>
              <div className="hero-book" aria-label="Mockup do ebook">
                <Image
                  src="/images/ebook/ebook-capa.webp"
                  alt="Capa do ebook Terapia Ocupacional em Casa"
                  fill
                  sizes="220px"
                  priority
                />
              </div>
              <div className="hero-caption">
                <span>Mais compreensão</span>
                <i />
                <span>Mais conexão</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section routine-section">
          <div className="container">
            <div className="section-heading routine-heading">
              <p className="eyebrow">As férias em casa</p>
              <h2>Com as crianças em casa por mais tempo, surgem novas oportunidades e também algumas dúvidas.</h2>
            </div>
            <div className="challenge-grid">
              {challenges.map((challenge, index) => (
                <article className="challenge-card" key={challenge.title}>
                  <div className={`challenge-photo ${challenge.imageClass}`}>
                    {"imageSrc" in challenge && challenge.imageSrc && (
                      <Image
                        className="challenge-photo-image"
                        src={challenge.imageSrc}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    )}
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="challenge-copy">
                    <h3>{challenge.title}</h3>
                    <p>{challenge.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section approach-section">
          <div className="container approach-grid">
            <div className="approach-quote">
              <p className="eyebrow">Uma nova forma de olhar para o cotidiano</p>
              <h2>Você não precisa transformar sua casa em uma clínica.</h2>
              <span className="quote-mark">“</span>
            </div>
            <div className="approach-copy">
              <p className="lead">
                Nem assumir o papel de terapeuta. Pode começar compreendendo melhor seu filho e descobrindo novas maneiras de participar do seu desenvolvimento no cotidiano.
              </p>
              <p>
                O guia apresenta conhecimentos educativos sobre Terapia Ocupacional Infantil, desenvolvimento e possibilidades de apoio familiar, ajudando você a observar, adaptar e participar da rotina com mais intenção.
              </p>
              <div className="approach-values">
                <span>Compreender</span>
                <span>Observar</span>
                <span>Apoiar</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section content-section" id="conteudo">
          <div className="container">
            <div className="section-heading content-heading">
              <p className="eyebrow">O que você vai encontrar</p>
              <h2>Conhecimento organizado para acompanhar a rotina real da família.</h2>
            </div>
            <div className="ebook-facts" aria-label="Características do ebook">
              <div><strong>84</strong><span>páginas</span></div>
              <div><strong>10</strong><span>capítulos</span></div>
              <div><strong>1</strong><span>banco de atividades práticas</span></div>
            </div>
            <div className="topics-grid">
              {topics.map((topic, index) => (
                <article className="topic-card" key={topic}>
                  <span className="topic-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{topic}</h3>
                </article>
              ))}
            </div>
            <div className="bonus-list">
              {kitMaterials.map((bonus, index) => (
                <article className="bonus-list-card" key={bonus.name}>
                  <Image
                    src={bonus.cover}
                    alt={`Capa do bônus ${bonus.name}`}
                    width={180}
                    height={240}
                  />
                  <div>
                    <span>Bônus {index + 1} · {bonus.pages} páginas</span>
                    <h3>{bonus.name}</h3>
                    <p>{bonus.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section difference-section">
          <div className="container difference-grid">
            <div className="difference-copy">
              <p className="eyebrow">Mais do que ideias de brincadeiras</p>
              <h2>Conhecimento que dá contexto às atividades.</h2>
              <p>
                O guia não é apenas uma lista de brincadeiras encontradas na internet. Ele apresenta conceitos educativos e relaciona atividades às habilidades funcionais e à participação da criança no cotidiano.
              </p>
            </div>
            <div className="difference-layers">
              <article>
                <span>01</span>
                <h3>Compreenda</h3>
                <p>Como o desenvolvimento aparece nas atividades de cada dia.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Observe</h3>
                <p>Quais necessidades e interesses tornam uma atividade significativa.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Adapte</h3>
                <p>O ambiente e a rotina para ampliar participação e autonomia.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section product-gallery">
          <div className="container">
            <div className="section-heading gallery-heading">
              <p className="eyebrow">Conheça o material por dentro</p>
              <h2>Um guia pensado para ser consultado e vivido no cotidiano.</h2>
            </div>
            <div className="gallery-grid">
              <article className="gallery-card gallery-cover kit-main-cover">
                <Image
                  src="/images/ebook/ebook-capa.webp"
                  alt="Capa real do ebook Terapia Ocupacional em Casa"
                  fill
                  sizes="(max-width: 640px) 100vw, 56vw"
                />
              </article>
              <article className="gallery-card kit-sumario">
                <Image
                  src="/images/ebook/ebook-pagina-1.webp"
                  alt="Sumário do ebook"
                  fill
                  sizes="(max-width: 640px) 100vw, 44vw"
                />
                <span>Sumário do ebook</span>
              </article>
              <article className="gallery-card kit-internal">
                <Image
                  src="/images/ebook/ebook-pagina-3.webp"
                  alt="Página interna representativa do ebook"
                  fill
                  sizes="(max-width: 640px) 100vw, 44vw"
                />
                <span>Página interna</span>
              </article>
              <article className="gallery-card kit-bonus-preview">
                {kitMaterials.map((bonus) => (
                  <Image
                    key={bonus.name}
                    src={bonus.cover}
                    alt={`Capa do bônus ${bonus.name}`}
                    width={150}
                    height={210}
                  />
                ))}
              </article>
            </div>
          </div>
        </section>

        <section className="offer" id="oferta">
          <div className="container offer-grid">
            <div className="offer-product">
              <div className="kit-composition">
                <div className="kit-ebook">
                  <Image
                    src="/images/ebook/ebook-capa.webp"
                    alt="Capa do ebook Terapia Ocupacional em Casa"
                    fill
                    sizes="260px"
                  />
                </div>
                <div className="kit-bonus-stack">
                  {kitMaterials.map((bonus) => (
                    <Image
                      key={bonus.name}
                      src={bonus.cover}
                      alt={`Capa do bônus ${bonus.name}`}
                      width={130}
                      height={184}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="offer-copy">
              <p className="eyebrow">Tenha o guia completo</p>
              <h2>{productConfig.name}</h2>
              <p>
                Conheça conceitos educativos e possibilidades de apoio para participar com mais consciência do desenvolvimento e da rotina da criança.
              </p>
              <p className="offer-kit-list">
                Ebook de 84 páginas + Rotina Visual Infantil + Cartões de Atividades + Diário de Observação Familiar + Guia de Materiais Acessíveis.
              </p>
              <div className="offer-price">
                <span>Acesso ao guia</span>
                <strong>{productConfig.price}</strong>
              </div>
              <a
                className="button button-primary offer-button"
                href={hotmartUrl}
                target={hotmartUrl.startsWith("http") ? "_blank" : undefined}
                rel={hotmartUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                Quero meu guia
              </a>
            </div>
          </div>
        </section>

        <section className="section faq">
          <div className="container faq-grid">
            <div className="faq-heading">
              <p className="eyebrow">Perguntas frequentes</p>
              <h2>Dúvidas antes de conhecer o guia</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div>
            <strong>{productConfig.name}</strong>
            <p>Conteúdo educativo para famílias.</p>
          </div>
          <a href="#inicio">Voltar ao início</a>
        </div>
      </footer>
    </>
  );
}
