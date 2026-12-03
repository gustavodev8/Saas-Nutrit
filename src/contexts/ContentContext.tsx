import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { fetchContent, saveContent, type StoredContent } from "@/lib/supabase";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SiteContent {
  identity: {
    brandName: string;
    doctorName: string;
    crn: string;
    specialty: string;
    whatsappNumber: string;
    photoUrl: string;
  };
  hero: {
    badge: string;
    tagline: string;
    taglineHighlight1: string;
    taglineHighlight2: string;
    cta1Text: string;
    cta2Text: string;
    ratingScore: string;
    ratingCount: string;
    socialProofCount: string;
    socialProofText: string;
  };
  about: {
    eyebrow: string;
    title: string;
    bio1: string;
    bio2: string;
    photoUrl: string;
    stats: { label: string; value: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    items: { icon: string; title: string; desc: string }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    plans: {
      title: string;
      price: string;
      period: string;
      features: string[];
      popular: boolean;
      whatsappMessage: string;
    }[];
  };
  schedule: {
    title: string;
    days: { day: string; hours: string; open: boolean }[];
  };
  testimonials: {
    title: string;
    items: { imageUrl: string }[];
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
    whatsappMessage: string;
  };
  contact: {
    address: string;
    neighborhood: string;
    city: string;
    cep: string;
    instagramUrl: string;
    facebookUrl: string;
  };
  modalities: {
    sectionTitle: string;
    onlineTitle: string;
    onlineDesc: string;
    presentialTitle: string;
    presentialDesc: string;
    mapsEmbedUrl: string;
  };
  loja: {
    sectionTitle: string;
    sectionSubtitle: string;
    videoUrl?: string;
    plans: {
      name: string;
      desc: string;
      price: string;
      priceAmount: number;
      badge: string;
      popular: boolean;
      whatsappMessage: string;
      sessionCount: number;
      returnCount: number;
      consultationType: 'online' | 'presencial' | 'both';
    }[];
  };
  produtosDigitais: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      name: string;
      desc: string;
      longDesc: string;
      details: string[];
      price: string;
      priceAmount: number;
      badge: string;
      imageUrl: string;
      pdfUrl: string;
      pdfFiles?: { url: string; label: string }[];
      whatsappMessage: string;
      screenshots?: {
        imageUrl: string;
        caption?: string;
      }[];
    }[];
  };
  resultados: {
    sectionTitle: string;
    sectionSubtitle: string;
    disclaimer: string;
    ctaText: string;
    whatsappMessage: string;
    items: {
      initials: string;
      text: string;
      time: string;
      beforeImageUrl: string;
      afterImageUrl: string;
    }[];
  };
  marketplace: {
    heroTitle: string;
    heroSubtitle: string;
    heroBadge: string;
    heroImages: { desktop: string; mobile: string }[];
  };
  discount: {
    active: boolean;
    percentage: number;
    ebookPercentage: number;
    servicePercentage: number;
    durationHours: number;
    durationValue: number;
    durationUnit: "hours" | "days";
    activatedAt: string | null;
    expiresAt: string | null;
    message: string;
    ebookScope: "all" | "some";
    selectedEbookNames: string[];
    ebookItemPercentages: Record<string, number>;
    serviceScope: "all" | "some";
    selectedServiceNames: string[];
    serviceItemPercentages: Record<string, number>;
  };
}

// ─── Default content ──────────────────────────────────────────────────────────

export const DEFAULT_CONTENT: SiteContent = {
  identity: {
    brandName: "Fillipe David",
    doctorName: "Fillipe David",
    crn: "CRN",
    specialty: "Nutricionista Clínico e Esportivo",
    whatsappNumber: "5575991268688",
    photoUrl: "",
  },
  hero: {
    badge: "Atendimento online e presencial • Brasil e exterior",
    tagline: "Emagreça até 15kg em 90 dias — com método científico e sem dietas genéricas",
    taglineHighlight1: "método científico",
    taglineHighlight2: "sem dietas genéricas",
    cta1Text: "Quero mudar de vida",
    cta2Text: "Consulta Presencial",
    ratingScore: "5.0/5",
    ratingCount: "+200 avaliações",
    socialProofCount: "+7.000",
    socialProofText: "pacientes transformados",
  },
  about: {
    eyebrow: "Quem sou eu",
    title: "10 anos ajudando pessoas a transformarem seu corpo e saúde",
    bio1: "Me chamo Fillipe David, nutricionista clínico especializado em emagrecimento e nutrição esportiva. Com mais de 10 anos de experiência, já ajudei mais de 7 mil pessoas em países como Brasil, China, Estados Unidos e Amsterdã a alcançarem seus objetivos de forma real e duradoura.",
    bio2: "Busquei aprimorar meu conhecimento com 4 pós-graduações na área esportiva e emagrecimento associado à estética. Minha abordagem é baseada em ciência, sem dietas prontas ou genéricas — cada protocolo é construído para a sua realidade, rotina e objetivos.",
    photoUrl: "",
    stats: [
      { label: "Anos de Experiência", value: "10+" },
      { label: "Pacientes Atendidos", value: "7.000+" },
      { label: "Países Atendidos", value: "7" },
      { label: "Pós-Graduações", value: "4" },
    ],
  },
  services: {
    title: "Como posso te ajudar",
    subtitle: "Atendimento personalizado para quem quer resultados reais — sem dietas genéricas.",
    items: [
      { icon: "Video", title: "Consulta Online", desc: "Videochamada de 40min + cardápio individual + acesso ao grupo VIP + desconto de 50% em ebooks." },
      { icon: "MapPin", title: "Consulta Presencial", desc: "1h de atendimento completo + bioimpedância + cardápio personalizado + revisão gratuita + indicação de suplementos." },
      { icon: "Stethoscope", title: "Nutrição Clínica", desc: "Protocolo específico para diabetes, hipertensão, obesidade e condições crônicas — com solicitação de exames e plano individualizado." },
      { icon: "Dumbbell", title: "Nutrição Esportiva", desc: "Plano alimentar para maximizar sua performance, ganho de massa ou definição, com prescrição de treino inclusa nos pacotes." },
      { icon: "CalendarCheck", title: "Acompanhamento Contínuo", desc: "Encontros a cada 21 dias para avaliar progresso e ajustar estratégias. Resultados reais vêm da continuidade, não de uma única consulta." },
      { icon: "Apple", title: "Avaliação Física Completa", desc: "Bioimpedância, dobras subcutâneas, circunferências, densidade muscular e avaliação de pele para um diagnóstico detalhado do seu corpo." },
    ],
  },
  pricing: {
    title: "Investimento na sua saúde",
    subtitle: "Escolha o plano ideal para você.",
    plans: [
      {
        title: "Consulta Online",
        price: "R$ 99",
        period: "à vista ou 1x cartão",
        features: ["Videochamada 40min", "Cardápio individual", "Avaliação de imagem corporal", "Acesso ao grupo VIP", "50% de desconto em ebooks", "Desconto com personal trainer"],
        popular: false,
        whatsappMessage: "Olá! Tenho interesse na Consulta Online.",
      },
      {
        title: "Consulta Clínica Presencial",
        price: "R$ 199",
        period: "à vista ou 1x cartão",
        features: ["Consulta 1h presencial", "Cardápio personalizado", "Avaliação física (circunferências + IMC)", "Protocolo clínico específico", "Solicitação de exames", "Acesso ao grupo VIP"],
        popular: false,
        whatsappMessage: "Olá! Tenho interesse na Consulta Clínica Presencial.",
      },
      {
        title: "Protocolo 90 Dias",
        price: "R$ 1.488",
        period: "à vista ou 4x cartão",
        features: ["5 encontros de 1h", "Bioimpedância em todas as consultas", "Cardápio personalizado + flexível", "Protocolo clínico e metabólico", "5 ebooks gratuitos", "Treino incluso com personal trainer", "Acesso ao grupo VIP"],
        popular: false,
        whatsappMessage: "Olá! Tenho interesse no Protocolo 90 Dias.",
      },
      {
        title: "Pacote Semestral",
        price: "R$ 2.800",
        period: "à vista ou 6x cartão",
        features: ["9 encontros de 1h", "Bioimpedância em todas as consultas", "Cardápio personalizado + flexível", "Protocolo clínico e metabólico", "5 ebooks gratuitos", "Prescrição de treino com personal", "Suporte de psicólogo e educador físico", "Acesso ao grupo VIP"],
        popular: true,
        whatsappMessage: "Olá! Tenho interesse no Pacote Semestral.",
      },
    ],
  },
  schedule: {
    title: "Horários de Atendimento",
    days: [
      { day: "Segunda-feira", hours: "8h às 12h / 14h às 18h", open: true },
      { day: "Terça-feira", hours: "8h às 12h / 14h às 18h", open: true },
      { day: "Quarta-feira", hours: "8h às 12h / 14h às 18h", open: true },
      { day: "Quinta-feira", hours: "8h às 12h / 14h às 18h", open: true },
      { day: "Sexta-feira", hours: "8h às 12h / 14h às 18h", open: true },
      { day: "Sábado", hours: "8h às 12h", open: true },
      { day: "Domingo", hours: "Fechado", open: false },
    ],
  },
  testimonials: {
    title: "O que dizem meus pacientes",
    items: [
      { imageUrl: "" },
      { imageUrl: "" },
      { imageUrl: "" },
    ],
  },
  faq: {
    title: "Perguntas Frequentes",
    items: [
      { q: "Por que o acompanhamento é contínuo?", a: "Em 12 anos de experiência, comprovei que os melhores resultados acontecem com acompanhamento contínuo — não em uma única consulta. A cada 21 dias nos encontramos para avaliar o progresso e ajustar as estratégias conforme sua evolução." },
      { q: "Como funciona a consulta online?", a: "A consulta online é por videochamada de 40min. Você recebe cardápio individual, avaliação de imagem corporal, acesso ao grupo VIP com materiais gratuitos e 50% de desconto em ebooks." },
      { q: "O que inclui a avaliação física completa?", a: "Utilizamos bioimpedância, dobras subcutâneas, medidas corporais, avaliação de densidade muscular, pele e circunferências para um diagnóstico completo — identificando gordura localizada, riscos cardíacos e equilíbrio muscular." },
      { q: "Aceita convênio?", a: "Não. Atendemos somente particular. Para proporcionar atenção e dedicação total a cada paciente, optamos por não trabalhar com planos de saúde. Nosso atendimento é 100% personalizado." },
      { q: "Preciso de pedido médico?", a: "Não é necessário pedido médico. Se tiver exames recentes, traga-os — ajuda a personalizar ainda mais o protocolo." },
      { q: "Os pacotes incluem personal trainer?", a: "Sim! O Protocolo 90 Dias já inclui treino com personal trainer. O Pacote Semestral e Anual incluem prescrição de treino online e suporte de psicólogo e educador físico." },
    ],
  },
  cta: {
    title: "Pronto para transformar seu corpo com método e acompanhamento real?",
    subtitle: "Mais de 7.000 pessoas em 7 países já mudaram sua saúde com o Dr. Fillipe David. A próxima pode ser você.",
    buttonText: "Falar com Dr. Fillipe pelo WhatsApp",
    whatsappMessage: "Olá Dr. Fillipe! Gostaria de saber mais sobre as consultas.",
  },
  contact: {
    address: "Alagoinhas",
    neighborhood: "Alagoinhas",
    city: "Alagoinhas/BA",
    cep: "",
    instagramUrl: "https://instagram.com",
    facebookUrl: "https://facebook.com",
  },
  modalities: {
    sectionTitle: "Modalidades de Atendimento",
    onlineTitle: "Atendimento Online",
    onlineDesc: "Atendo pacientes de todo o Brasil e do exterior com a mesma qualidade do presencial. Consulta por videochamada, cardápio digital e acompanhamento completo onde você estiver.",
    presentialTitle: "Atendimento Presencial",
    presentialDesc: "Consultório em Alagoinhas/BA com avaliação física completa: bioimpedância, dobras subcutâneas, circunferências e densidade muscular.",
    mapsEmbedUrl: "",
  },
  loja: {
    sectionTitle: "Escolha o plano ideal para você",
    sectionSubtitle: "Consultas avulsas ou pacotes com acompanhamento contínuo — do jeito certo, do seu jeito.",
    videoUrl: "",
    plans: [
      {
        name: "Consulta Online",
        desc: "Videochamada 40min + cardápio individual + grupo VIP + 50% off em ebooks",
        price: "R$ 99",
        priceAmount: 99,
        badge: "",
        popular: false,
        whatsappMessage: "Olá Dr. Fillipe! Quero agendar uma Consulta Online.",
        sessionCount: 1,
        returnCount: 0,
        consultationType: "online",
      },
      {
        name: "Consulta Clínica Presencial",
        desc: "1h presencial + bioimpedância + cardápio personalizado + revisão gratuita",
        price: "R$ 199",
        priceAmount: 199,
        badge: "",
        popular: false,
        whatsappMessage: "Olá Dr. Fillipe! Quero agendar uma Consulta Presencial.",
        sessionCount: 1,
        returnCount: 1,
        consultationType: "presencial",
      },
      {
        name: "Protocolo 90 Dias",
        desc: "5 encontros + bioimpedância + treino incluso com personal + 5 ebooks gratuitos",
        price: "R$ 1.488",
        priceAmount: 1488,
        badge: "Mais Escolhido",
        popular: true,
        whatsappMessage: "Olá Dr. Fillipe! Tenho interesse no Protocolo 90 Dias.",
        sessionCount: 5,
        returnCount: 4,
        consultationType: "both",
      },
      {
        name: "Pacote Semestral",
        desc: "9 encontros + equipe completa (nutri + psicólogo + personal) + 6 meses de acompanhamento",
        price: "R$ 2.800",
        priceAmount: 2800,
        badge: "Melhor Resultado",
        popular: false,
        whatsappMessage: "Olá Dr. Fillipe! Tenho interesse no Pacote Semestral.",
        sessionCount: 9,
        returnCount: 8,
        consultationType: "both",
      },
      {
        name: "Protocolo Anual",
        desc: "20 encontros + plataforma de cursos gratuita + equipe completa + máxima transformação",
        price: "R$ 4.550",
        priceAmount: 4550,
        badge: "",
        popular: false,
        whatsappMessage: "Olá Dr. Fillipe! Tenho interesse no Protocolo Anual.",
        sessionCount: 20,
        returnCount: 19,
        consultationType: "both",
      },
    ],
  },
  produtosDigitais: {
    sectionTitle: "E-books e materiais exclusivos",
    sectionSubtitle: "Conteúdo digital para transformar sua relação com a alimentação.",
    items: [
      {
        name: "Guia Completo de Reeducação Alimentar",
        desc: "E-book com 60 páginas sobre como construir hábitos alimentares saudáveis.",
        longDesc: "Um guia passo a passo para transformar sua relação com a comida de forma definitiva. Sem dietas restritivas, sem sofrimento — apenas ciência aplicada ao dia a dia. Ideal para quem quer entender o próprio corpo e criar hábitos que duram para sempre.",
        details: [
          "60 páginas de conteúdo científico e prático",
          "Como montar um prato equilibrado sem contar calorias",
          "Estratégias para lidar com a compulsão alimentar",
          "Dicas para comer bem na correria do dia a dia",
          "Cardápio modelo para a primeira semana",
          "Acesso imediato após o pagamento",
        ],
        price: "R$ 47",
        priceAmount: 47,
        badge: "",
        imageUrl: "",
        pdfUrl: "",
        whatsappMessage: "Olá! Gostaria de comprar o Guia Completo de Reeducação Alimentar.",
        screenshots: [],
      },
      {
        name: "30 Receitas Fit Fáceis e Rápidas",
        desc: "Receitas práticas e deliciosas para o dia a dia, com informações nutricionais.",
        longDesc: "Chega de comer sem sabor achando que saudável precisa ser sem graça! Este e-book traz 30 receitas testadas e aprovadas, com ingredientes simples que você já tem em casa. Cada receita vem com tabela nutricional completa.",
        details: [
          "30 receitas divididas em café da manhã, almoço, lanche e jantar",
          "Tabela nutricional de cada receita (calorias, proteínas, carbos, gorduras)",
          "Tempo de preparo de até 20 minutos por prato",
          "Opções para vegetarianos e intolerantes à lactose",
          "Lista de compras organizada por semana",
          "Acesso imediato após o pagamento",
        ],
        price: "R$ 37",
        priceAmount: 37,
        badge: "",
        imageUrl: "",
        pdfUrl: "",
        whatsappMessage: "Olá! Gostaria de comprar as 30 Receitas Fit.",
      },
      {
        name: "Nutrição Esportiva: Antes e Depois do Treino",
        desc: "E-book com estratégias nutricionais para otimizar seus treinos.",
        longDesc: "A alimentação certa pode ser o diferencial entre um treino mediano e resultados extraordinários. Aprenda o que comer antes, durante e depois do exercício para maximizar seu desempenho, acelerar a recuperação muscular e atingir seus objetivos mais rápido.",
        details: [
          "O que comer antes do treino para ter mais energia",
          "Suplementação: o que realmente vale a pena",
          "Alimentação pós-treino para recuperação muscular ideal",
          "Estratégias para ganho de massa e definição",
          "Plano alimentar para treinos de força e cardio",
          "Acesso imediato após o pagamento",
        ],
        price: "R$ 47",
        priceAmount: 47,
        badge: "",
        imageUrl: "",
        pdfUrl: "",
        whatsappMessage: "Olá! Gostaria de comprar o e-book de Nutrição Esportiva.",
      },
      {
        name: "Dieta Personalizada Express",
        desc: "Questionário + plano alimentar personalizado entregue em 48h, sem consulta ao vivo.",
        longDesc: "Para quem quer um plano alimentar feito especialmente para você, mas sem a necessidade de agendar uma consulta. Você preenche nosso questionário detalhado e em até 48h recebe seu plano 100% personalizado direto no seu e-mail.",
        details: [
          "Questionário completo sobre seus objetivos, rotina e preferências",
          "Plano alimentar personalizado de 4 semanas",
          "Lista de substituições para facilitar o dia a dia",
          "Orientações gerais de hidratação e sono",
          "Entrega em até 48 horas úteis por e-mail",
          "1 ajuste incluso após o envio",
        ],
        price: "R$ 97",
        priceAmount: 97,
        badge: "",
        imageUrl: "",
        pdfUrl: "",
        whatsappMessage: "Olá! Gostaria de pedir uma Dieta Personalizada Express.",
      },
      {
        name: "Combo: E-book + Dieta Personalizada",
        desc: "Escolha 1 e-book + receba uma dieta personalizada express com desconto especial.",
        longDesc: "A combinação perfeita para quem quer começar com tudo! Você escolhe um dos nossos e-books e ainda ganha uma dieta personalizada express por um preço especial. Mais conteúdo, mais resultado, menos gasto.",
        details: [
          "1 e-book à sua escolha (Reeducação Alimentar, Receitas Fit ou Esportiva)",
          "Plano alimentar personalizado de 4 semanas",
          "Questionário individual para personalização",
          "Entrega do plano em até 48 horas úteis",
          "1 ajuste incluso após o envio",
          "Economia de até R$ 44 em relação à compra separada",
        ],
        price: "R$ 120",
        priceAmount: 120,
        badge: "Oferta Especial",
        imageUrl: "",
        pdfUrl: "",
        whatsappMessage: "Olá! Gostaria de comprar o Combo E-book + Dieta.",
      },
    ],
  },
  resultados: {
    sectionTitle: "Antes e Depois",
    sectionSubtitle: "Histórias reais de transformação com acompanhamento nutricional.",
    disclaimer: "*Resultados podem variar de pessoa para pessoa.",
    ctaText: "Quero minha transformação também",
    whatsappMessage: "Olá! Quero minha transformação também!",
    items: [
      { initials: "M.S.", text: "Perdi 12kg em 4 meses com acompanhamento personalizado. Me sinto outra pessoa!", time: "4 meses", beforeImageUrl: "", afterImageUrl: "" },
      { initials: "A.L.", text: "Ganhei 6kg de massa magra com o plano de nutrição esportiva. Resultado incrível!", time: "6 meses", beforeImageUrl: "", afterImageUrl: "" },
      { initials: "C.R.", text: "Consegui controlar minha diabetes tipo 2 só com alimentação. Mudou minha vida!", time: "8 meses", beforeImageUrl: "", afterImageUrl: "" },
      { initials: "J.P.", text: "Emagreci 20kg em 6 meses e mantive o peso. Atendimento humanizado e profissional.", time: "6 meses", beforeImageUrl: "", afterImageUrl: "" },
      { initials: "L.F.", text: "Minha bebê fez introdução alimentar perfeita com o acompanhamento. Super recomendo!", time: "3 meses", beforeImageUrl: "", afterImageUrl: "" },
      { initials: "R.M.", text: "Perdi 8kg e melhorei minha performance nos treinos. Resultados que eu não esperava!", time: "5 meses", beforeImageUrl: "", afterImageUrl: "" },
    ],
  },
  marketplace: {
    heroTitle: "Consultas & Produtos",
    heroSubtitle: "Invista na sua saúde com planos de acompanhamento personalizados e materiais educativos criados pelo Dr. Fillipe David.",
    heroBadge: "Loja",
    heroImages: [],
  },
  discount: {
    active: false,
    percentage: 15,
    ebookPercentage: 15,
    servicePercentage: 15,
    durationHours: 8,
    durationValue: 8,
    durationUnit: "hours",
    activatedAt: null,
    expiresAt: null,
    message: "Aproveite! Desconto especial por tempo limitado.",
    ebookScope: "all",
    selectedEbookNames: [],
    ebookItemPercentages: {},
    serviceScope: "all",
    selectedServiceNames: [],
    serviceItemPercentages: {},
  },
};

// ─── Context ──────────────────────────────────────────────────────────────────

const CACHE_KEY = "nutrivida_content_cache";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

interface ContentContextValue {
  content: SiteContent;
  loading: boolean;
  saveStatus: SaveStatus;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => Promise<void>;
  resetContent: () => Promise<void>;
  whatsappUrl: (message: string) => string;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    // ── 1. Paint from cache immediately (no loading flash) ──────────────────
    let localTs = 0;
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed: StoredContent = JSON.parse(cached);
        localTs = parsed._ts ?? 0;
        setContent(mergeContent(parsed));
      } catch { /* ignore malformed cache */ }
    }

    // ── 2. Fetch Supabase — only override if remote data is NEWER ────────────
    fetchContent().then((remote) => {
      const remoteTs = remote?._ts ?? 0;

      if (remote && remoteTs > localTs) {
        // Supabase has a more recent save (e.g. edited on another device)
        const { _ts, ...data } = remote;
        const merged = mergeContent(data as Partial<SiteContent>);
        setContent(merged);
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ...merged, _ts: remoteTs }));
      }
      setLoading(false);
    });
  }, []);

  const updateContent = useCallback(async (updater: (prev: SiteContent) => SiteContent) => {
    const next = updater(content);
    const ts = Date.now();
    // Update state + cache immediately so the site reflects changes instantly
    setContent(next);
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...next, _ts: ts }));

    setSaveStatus("saving");
    const ok = await saveContent({ ...next, _ts: ts });
    setSaveStatus(ok ? "saved" : "error");
    setTimeout(() => setSaveStatus("idle"), ok ? 3000 : 6000);
  }, [content]);

  const resetContent = useCallback(async () => {
    const ts = Date.now();
    setContent(DEFAULT_CONTENT);
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...DEFAULT_CONTENT, _ts: ts }));
    setSaveStatus("saving");
    const ok = await saveContent({ ...DEFAULT_CONTENT, _ts: ts });
    setSaveStatus(ok ? "saved" : "error");
    if (ok) setTimeout(() => setSaveStatus("idle"), 3000);
  }, []);

  const whatsappUrl = useCallback(
    (message: string) =>
      `https://wa.me/${content.identity.whatsappNumber}?text=${encodeURIComponent(message)}`,
    [content.identity.whatsappNumber]
  );

  // Sem memoizacao, cada render do ContentProvider criava um objeto de
  // contexto novo e re-renderizava todos os consumidores do site.
  const value = useMemo<ContentContextValue>(
    () => ({ content, loading, saveStatus, updateContent, resetContent, whatsappUrl }),
    [content, loading, saveStatus, updateContent, resetContent, whatsappUrl],
  );

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function deepMerge<T extends object>(defaults: T, overrides: Partial<T>): T {
  const result = { ...defaults } as T;
  for (const key in overrides) {
    const k = key as keyof T;
    const ov = overrides[k];
    const dv = defaults[k];
    if (ov !== undefined && ov !== null) {
      if (Array.isArray(ov) || typeof ov !== "object") {
        result[k] = ov as T[keyof T];
      } else if (typeof dv === "object" && !Array.isArray(dv)) {
        result[k] = deepMerge(dv as object, ov as object) as T[keyof T];
      } else {
        result[k] = ov as T[keyof T];
      }
    }
  }
  return result;
}

function mergeContent(overrides: Partial<SiteContent>): SiteContent {
  const merged = deepMerge(DEFAULT_CONTENT, overrides);
  const rawDiscount = overrides.discount as Partial<SiteContent["discount"]> | undefined;

  return {
    ...merged,
    discount: {
      ...merged.discount,
      ebookPercentage: rawDiscount?.ebookPercentage ?? merged.discount.percentage,
      servicePercentage: rawDiscount?.servicePercentage ?? merged.discount.percentage,
      ebookItemPercentages: rawDiscount?.ebookItemPercentages ?? {},
      serviceItemPercentages: rawDiscount?.serviceItemPercentages ?? {},
    },
  };
}
