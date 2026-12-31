import type { Lang } from "@/consts";
import { metrics } from "@/metrics";

const MP = metrics("pt");
const ME = metrics("en");

/**
 * All user-facing UI strings, per locale.
 * Blog post bodies live in src/content/blog/<lang>/ instead.
 */
export const ui = {
  pt: {
    "nav.work": "Trabalho",
    "nav.brendi": "Brendi",
    "nav.writing": "Escrita",
    "nav.about": "Sobre",
    "nav.now": "Agora",
    "nav.life": "Vida",

    "hero.role": "Product Engineer",
    "hero.tagline":
      "Product engineer que constrói agentes de IA em produção.",
    "hero.lede":
      `Construí e lidero a engenharia de aquisição da Brendi, onde um agente que projetei gere os anúncios de ${MP.monthlyAdvertisers} restaurantes por mês. Desde 2024: ${MP.restaurants} restaurantes atendidos, ${MP.media} em mídia gerida e ${MP.sales} em vendas rastreadas.`,
    "hero.location": "São José dos Campos, Brasil",
    "parallax.toast":
      "Modo Parallax — meu apelido na UFLA. Dizem que eu usava o efeito até demais.",
    "hero.cta.work": "Ver o que construí",
    "hero.cta.writing": "Ver o agente em ação · 2 min",

    "stats.restaurants": "restaurantes atendidos",
    "stats.media": "em mídia gerida (acum.)",
    "stats.sales": "em vendas rastreadas (acum.)",
    "stats.months": "meses construindo",

    "work.title": "O que construí",
    "work.subtitle": "Um produto, construído desde os seis primeiros restaurantes.",
    "work.cta": "Ver o case completo na Brendi →",

    "case.metaads.title": "Plataforma autônoma de anúncios para restaurantes",
    "case.metaads.desc": `O produto que gere os anúncios de ${MP.monthlyAdvertisers} restaurantes por mês, com um agente LLM cuidando das campanhas de cada um. Sou o principal engenheiro e lidero o time.`,
    "case.bullets": [
      "Anderson, o agente LLM: 82 mil rodadas semanais, cerca de US$0,12 cada",
      "Guardrails em código: 7 regras que vetam o modelo, 3.500 decisões barradas",
      `Camada financeira: da cobrança ao repasse, ${MP.monthly} por mês em verba`,
      `Atribuição: ${MP.sales} em vendas rastreadas do anúncio ao pedido`,
    ],

    "stack.title": "Stack",
    "stack.subtitle": "Ferramentas que uso no dia a dia.",

    "contact.title": "Vamos conversar",
    "contact.body": "Gosto de conversar sobre produto, IA e crescimento. Se está construindo algo interessante ou tem uma pergunta, fique a vontade.",
    "contact.email": "Enviar email",

    "case.platform.title": "Anúncios automatizados",
    "case.platform.desc":
      "O produto que restaurantes usam: Painel com métricas, investimento automatizado, cadastro e operação em escala.",
    "case.platform.points": [
      "Investimento e cobrança recorrente integrados",
      "Painel de resultados pensado para o dono do restaurante, não para o gestores",
    ],

    "case.ai.title": "Campanhas de anúncios com IA",
    "case.ai.desc":
      "A camada autônoma: decide, cria e otimiza campanhas de anúncios sem intervenção manual.",
    "case.ai.points": [
      "Decisão autônoma de orçamento e segmentação",
      "Geração e rotação de criativos",
      "Rotina de otimização semanal por restaurante",
    ],

    "case.data.title": "Data & Attribution Layer",
    "case.data.desc":
      "A fonte da verdade: Dados como ROAS, cohorts, atribuição de vendas e rastreamento ponta a ponta.",
    "case.data.points": [
      `Atribuição de vendas a campanhas (${MP.sales} rastreados)`,
      "Análise de cohorts e churns por ICP",
      "Rastreamento ponta a ponta do clique à venda",
    ],

    "highlight.label": "Estudo de caso em destaque",
    "highlight.title": "Versão 3: como mudar o destino do anúncio fez vender 10× mais",
    "highlight.body":
      "A versão 3 da plataforma mudou o destino dos anúncios do WhatsApp para o cardápio digital. Uma mudança técnica pequena que gerou um impacto desproporcional: clientes vendendo 10× mais, retenção subindo e o faturamento da Brendi crescendo semana a semana de forma constante.",
    "highlight.metricBefore": "WhatsApp",
    "highlight.metricAfter": "Cardápio",
    "highlight.metricValueBefore": "1×",
    "highlight.metricValueAfter": "10×",
    "highlight.read": "Ler o estudo completo",

    "about.title": "Sobre",
    "about.body":
      "Sou Leonardo Basso, product engineer formado em Ciência da Computação pela Universidade Federal de Lavras (UFLA). Entrei no founding team da Brendi em 2024 e construí o produto de aquisição desde os seis primeiros restaurantes: a plataforma, a camada financeira, a atribuição de vendas e o Anderson, o agente LLM que hoje gere as campanhas de cada restaurante.",
    "about.body2":
      "O que mais me interessa é fazer agentes serem seguros e mensuráveis em produção: o modelo propõe, o código decide, e cada mudança passa por evals de replay e por um LLM juiz. Hoje lidero a engenharia de aquisição e continuo no suporte do dia a dia aos restaurantes, porque é ali que aparece a próxima coisa a construir.",
    "about.body3":
      "Fora do código, também me interesso por música, história, artes marciais, filmes, jogos, investimentos, vinho e discussões sobre crescimento em todos os âmbitos da vida — claro, sempre com muito humor.",
    "about.stack": "Trabalho com",
    "interests.title": "Fora do trabalho",
    "interests.subtitle": "O que me forma além do código.",
    "interests.metal.title": "Metal sinfônico & gótico",
    "interests.metal.desc":
      "Nightwish, Theatre of Tragedy, Therion. Gosto de destrinchar letra, contexto e simbolismo.",
    "interests.tkd.title": "Artes Marciais",
    "interests.tkd.desc": "Taekwondo, Boxe, Muay Thai. Disciplina e ritmo que levo pra dentro do trabalho.",
    "interests.intl.title": "História",
    "interests.intl.desc":
      "Quando não estou construindo produto, costumo estar treinando, lendo ou estudando história. Tenho interesse por civilizações, estratégia e disciplina — de Roma ao Brasil Imperial, das artes marciais aos jogos com mundos bem construídos. No fundo, gosto de entender como sistemas nascem, evoluem, quebram e podem ser melhorados.",
    "interests.writing.title": "Escrita manual",
    "interests.writing.desc":
      "Começando a escrever para aprender, lembrar e registrar decisões enquanto os produtos ainda estão vivos.",

    "writing.title": "Escrita",
    "writing.subtitle":
      "Notas sobre o que construí, os desafios de escala e o que aprendi pelo caminho.",
    "writing.picks": "Cinco textos para começar, escolhidos por mim.",
    "writing.empty": "Em breve.",
    "writing.readingTime": "min de leitura",
    "views.one": "visita",
    "views.other": "visitas",
    "writing.back": "Voltar para a escrita",
    "writing.all": "Todos os posts",
    "writing.draft": "Rascunho",
    "writing.startHere": "Comece por aqui",
    "writing.filterAll": "Todos",
    "writing.empty.filter": "Nenhum post nesta categoria ainda.",

    "postFooter.bio":
      "Sou product engineer e lidero a engenharia de aquisição da Brendi. Criei o Anderson, o agente de IA que traz novos clientes para os restaurantes. Aqui eu conto o que construo e o que aprendo no caminho.",
    "postFooter.linkedin": "Falar comigo no LinkedIn",
    "postFooter.resume": "Ver currículo",
    "postFooter.next": "Próximo post",

    "now.title": "Agora",
    "now.subtitle": "No que estou focado neste momento.",

    "life.title": "Vida",
    "life.subtitle": "Carreira, projetos, música, jogos e filmes.",
    "life.close": "Fechar",
    "life.updated": "Atualizado",
    "life.music.title": "Músicas",
    "life.music.recent": "Últimas ouvidas",
    "life.music.top": "Mais ouvidas",
    "life.music.tab.short": "4 semanas",
    "life.music.tab.medium": "6 meses",
    "life.music.tab.long": "Todos os tempos",
    "life.music.empty": "Em breve — Spotify a conectar (veja o README).",
    "life.games.title": "Jogos",
    "life.games.recent": "Jogados recentemente",
    "life.games.top": "Mais jogados",
    "life.games.empty": "Em breve — conectar plataformas.",
    "life.games.note": "Últimas 2 semanas na Steam.",
    "life.games.played": "Favoritos & jogados",
    "life.games.wishlist": "Quero jogar",
    "life.games.wishlist.cta": "Ver wishlist completa na Steam",
    "life.games.steam": "Ver perfil na Steam",
    "life.xbox.title": "Recentemente no Xbox",
    "life.xbox.top": "Mais dedicação no Xbox",
    "life.xbox.cta": "Ver perfil no Xbox",
    "life.video.title": "No YouTube",
    "life.video.empty": "Em breve — canal a conectar.",
    "life.video.cta": "Ver o canal",
    "life.films.title": "Filmes favoritos",
    "life.films.watched": "Assistidos",
    "life.films.watchlist": "Quero ver",
    "life.films.empty": "Lista em breve.",
    "life.films.imdb": "Ver lista completa no Letterboxd",
    "life.minutes": "min nas últimas 2 semanas",

    "footer.built": "Construído com Astro e Tailwind.",
    "footer.rights": "Todos os direitos reservados.",

    "theme.toggle": "Alternar tema",
    "lang.toggle": "English",
    "lang.current": "Português",
  },

  en: {
    "nav.work": "Work",
    "nav.brendi": "Brendi",
    "nav.writing": "Writing",
    "nav.about": "About",
    "nav.now": "Now",
    "nav.life": "Life",

    "hero.role": "Product Engineer",
    "hero.tagline":
      "Product engineer who builds LLM agents in production.",
    "hero.lede":
      `I built and lead acquisition engineering at Brendi, where an agent I designed runs ads for ${ME.monthlyAdvertisers} restaurants a month. Since 2024: ${ME.restaurants} restaurants served, ${ME.media} in media managed and ${ME.sales} in tracked sales.`,
    "hero.location": "São José dos Campos, Brazil · EU citizen",
    "parallax.toast":
      "Parallax mode — my UFLA nickname. They say I overused the effect.",
    "hero.cta.work": "See what I shipped",
    "hero.cta.writing": "Watch the agent · 2 min",

    "stats.restaurants": "restaurants served",
    "stats.media": "in media managed (cum.)",
    "stats.sales": "in tracked sales (cum.)",
    "stats.months": "months building",

    "work.title": "What I shipped",
    "work.subtitle": "One product, built from the first six restaurants.",
    "work.cta": "See the full Brendi case →",

    "case.metaads.title": "Autonomous ads platform for restaurants",
    "case.metaads.desc": `The product that runs ads for ${ME.monthlyAdvertisers} restaurants a month, with an LLM agent in charge of each one's campaigns. I am its primary engineer and lead the team.`,
    "case.bullets": [
      "Anderson, the LLM agent: 82K weekly runs at about US$0.12 each",
      "Guardrails in code: 7 rules that veto the model, 3,500 decisions blocked",
      `Money layer: billing to payouts, ${ME.monthly} a month in ad spend`,
      `Attribution: ${ME.sales} in sales tracked from ad to order`,
    ],

    "stack.title": "Stack",
    "stack.subtitle": "Tools I use day to day.",

    "contact.title": "Let's talk",
    "contact.body": "I like talking about product, AI and growth. If you're building something interesting or have a question, reach out.",
    "contact.email": "Send email",

    "case.platform.title": "Automated ads",
    "case.platform.desc":
      "The product restaurants use: metrics dashboard, automated investment, onboarding, and operation at scale.",
    "case.platform.points": [
      "Integrated investment and recurring billing",
      "A results dashboard built for restaurant owners, not managers",
    ],

    "case.ai.title": "AI-Powered Ad Campaigns",
    "case.ai.desc":
      "The autonomous layer: it decides, creates, and optimizes ad campaigns with no manual work.",
    "case.ai.points": [
      "Autonomous budget and targeting decisions",
      "Creative generation and rotation",
      "Weekly optimization routine, per restaurant",
    ],

    "case.data.title": "Data & Attribution Layer",
    "case.data.desc":
      "The source of truth: data like ROAS, cohorts, sales attribution, and end-to-end tracking.",
    "case.data.points": [
      `Sales attributed to campaigns (${ME.sales} tracked)`,
      "Cohort and churn analysis by ICP",
      "End-to-end tracking from click to sale",
    ],

    "highlight.label": "Featured case study",
    "highlight.title": "Version 3: changing the ad destination drove 10× more sales",
    "highlight.body":
      "Version 3 of the platform redirected ads from WhatsApp to the digital menu. A small technical change that had a disproportionate impact: clients selling 10× more, retention climbing, and Brendi's revenue growing week over week consistently.",
    "highlight.metricBefore": "WhatsApp",
    "highlight.metricAfter": "Menu",
    "highlight.metricValueBefore": "1×",
    "highlight.metricValueAfter": "10×",
    "highlight.read": "Read the full case study",

    "about.title": "About",
    "about.body":
      "I'm Leonardo Basso, a product engineer with a Computer Science degree from the Federal University of Lavras (UFLA). I joined Brendi's founding team in 2024 and built its acquisition product from the first six restaurants: the platform, the money layer, sales attribution, and Anderson, the LLM agent that now runs each restaurant's campaigns.",
    "about.body2":
      "What I care about most is making agents safe and measurable in production: the model proposes, code decides, and every change goes through replay evals and an LLM judge. Today I lead acquisition engineering and still handle day-to-day restaurant support myself, because that is where the next thing to build shows up.",
    "about.body3":
      "Outside the code, I'm also into music, history, martial arts, films, games, investments, wine and conversations about growth in all areas of life — always with a lot of humor.",
    "about.stack": "I work with",
    "interests.title": "Off the clock",
    "interests.subtitle": "What shapes me beyond the code.",
    "interests.metal.title": "Symphonic & gothic metal",
    "interests.metal.desc":
      "Nightwish,Theatre of Tragedy, Therion. I love digging into lyrics, context and symbolism.",
    "interests.tkd.title": "Martial Arts",
    "interests.tkd.desc": "Taekwondo, Boxing, Muay Thai. Discipline and rhythm I carry into the work.",
    "interests.intl.title": "History",
    "interests.intl.desc":
      "When I'm not building product, I'm usually training, reading, or studying history. I'm drawn to civilizations, strategy and discipline — from Rome to Imperial Brazil, from martial arts to games with well-crafted worlds. At the core, I like understanding how systems are born, evolve, break and can be improved.",
    "interests.writing.title": "Writing by hand",
    "interests.writing.desc":
      "I write to learn, remember, and document decisions while the products are still alive.",

    "writing.title": "Writing",
    "writing.subtitle":
      "Notes on what I built, the scaling challenges, and what I learned along the way.",
    "writing.picks": "Five posts to start with, picked by me.",
    "writing.empty": "Coming soon.",
    "writing.readingTime": "min read",
    "views.one": "visit",
    "views.other": "visits",
    "writing.back": "Back to writing",
    "writing.all": "All posts",
    "writing.draft": "Draft",
    "writing.startHere": "Start here",
    "writing.filterAll": "All",
    "writing.empty.filter": "No posts in this category yet.",

    "postFooter.bio":
      "I'm a product engineer leading acquisition engineering at Brendi. I created Anderson, the AI agent that brings new customers to restaurants. Here I write about what I build and what I learn along the way.",
    "postFooter.linkedin": "Reach me on LinkedIn",
    "postFooter.resume": "View resume",
    "postFooter.next": "Next post",

    "now.title": "Now",
    "now.subtitle": "What I'm focused on right now.",

    "life.title": "Life",
    "life.subtitle": "Career, projects, music, games and films.",
    "life.close": "Close",
    "life.updated": "Updated",
    "life.music.title": "Music",
    "life.music.recent": "Recently played",
    "life.music.top": "Most played",
    "life.music.tab.short": "4 weeks",
    "life.music.tab.medium": "6 months",
    "life.music.tab.long": "All time",
    "life.music.empty": "Soon — Spotify to connect (see the README).",
    "life.games.title": "Games",
    "life.games.recent": "Recently played",
    "life.games.top": "Most played",
    "life.games.empty": "Soon — connecting platforms.",
    "life.games.note": "Last 2 weeks on Steam.",
    "life.games.played": "Favorites & played",
    "life.games.wishlist": "Want to play",
    "life.games.wishlist.cta": "View full wishlist on Steam",
    "life.games.steam": "View Steam profile",
    "life.xbox.title": "Recently on Xbox",
    "life.xbox.top": "Most dedicated on Xbox",
    "life.xbox.cta": "View Xbox profile",
    "life.video.title": "On YouTube",
    "life.video.empty": "Soon — channel to connect.",
    "life.video.cta": "Visit the channel",
    "life.films.title": "Favorite films",
    "life.films.watched": "Watched",
    "life.films.watchlist": "Watchlist",
    "life.films.empty": "List coming soon.",
    "life.films.imdb": "See full list on Letterboxd",
    "life.minutes": "min in the last 2 weeks",

    "footer.built": "Built with Astro and Tailwind.",
    "footer.rights": "All rights reserved.",

    "theme.toggle": "Toggle theme",
    "lang.toggle": "Português",
    "lang.current": "English",
  },
} as const;

export type UIKey = keyof (typeof ui)["pt"];
