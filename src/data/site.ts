// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Sabrina Souza"): endereço (sala 01, Centro de Parobé), telefone, horários,
//   acessibilidade, formas de pagamento, nota 5,0 (24 avaliações), depoimentos, a foto de perfil e as fotos do consultório.
// - Instagram @nutri_sabrinasouza: bio ("Chega de 'segunda eu começo'. O plano que cabe na sua rotina, na correria do dia
//   a dia e na pizza de sexta").
// - Página de links (sabrinasouzanutricionista.taplink.ws): "Fundadora da Nutrir Corpo & Mente".
// - Identidade visual: os tons da foto do hero (nude da parede, terracota, vermelho do batom e café).

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Sabrina+Souza/@-29.6294452,-50.8341516,17z/data=!4m6!3m5!1s0x8c58a4c14272ef5b:0xbaeae4f2fb6fdbd8!8m2!3d-29.6294452!4d-50.8341516!16s%2Fg%2F11rghsy761";

export const site = {
  name: "Sabrina Souza",
  shortName: "Nutri Sabrina",
  role: "Nutricionista",
  fullRole: "Nutricionista em emagrecimento e reeducação alimentar",
  city: "Parobé",
  state: "RS",
  region: "Parobé · Centro",
  neighborhood: "Centro",
  // TODO: confirmar o número do CRN com a profissional (fica de fora do site enquanto vazio).
  crn: "",
  credentials: "Nutricionista · Fundadora da Nutrir Corpo & Mente · Emagrecimento e reeducação alimentar",
  phoneDisplay: "(51) 99749-2536",
  phoneLink: "5551997492536",
  telLink: "tel:+5551997492536",
  email: "",
  instagram: "https://www.instagram.com/nutri_sabrinasouza/",
  youtube: "",
  tiktok: "",
  threads: "",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [{ days: "Segunda a sexta", time: "8h às 19h" }],
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "19:00" },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 24,
  },
  geo: {
    latitude: -29.6294452,
    longitude: -50.8341516,
  },
  streetAddress: "R. João Corrêa, 126 · Sala 01",
  postalCode: "95630-000",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.6294452,-50.8341516&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Parobé | Sabrina Souza · Emagrecimento e Reeducação Alimentar",
    description:
      "Nutricionista em Parobé/RS. Sabrina Souza, fundadora da Nutrir Corpo & Mente: emagrecimento e reeducação alimentar com um plano que cabe na sua rotina, sem dietas malucas e sem passar fome. Consultório no Centro de Parobé.",
    url: "https://studiotche.github.io/nutricionista-sabrina-souza/",
    ogImage: "/assets/images/og-sabrina-souza.webp",
  },
  hero: {
    eyebrow: "Emagrecimento e reeducação alimentar · Centro de Parobé",
    title: "Nutricionista em Parobé, Sabrina Souza",
    titleHighlight: "Sabrina Souza",
    floatingKicker: "Chega de",
    floatingTitle: "“segunda eu começo”.",
    description:
      "O plano que cabe na sua rotina, na correria do dia a dia e na pizza de sexta: emagrecimento e saúde comendo o que você gosta, sem dietas restritivas e com acompanhamento de perto no consultório do Centro de Parobé.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Sabrina!",
    title: "Nutrir o corpo e a mente",
    titleHighlight: "e a mente",
    paragraphs: [
      "Sou Sabrina Souza, nutricionista e fundadora da Nutrir Corpo & Mente. Acredito que dá para emagrecer e ganhar saúde comendo o que você gosta, na quantidade certa e sem dietas malucas.",
      "Meu trabalho é montar um plano simples, que cabe na sua rotina corrida, e te ajudar a olhar para a comida de outro jeito: entender a fome emocional, fazer escolhas com consciência e fazer as pazes com a balança, sem sofrer.",
      "Atendo no meu consultório no Centro de Parobé, com hora marcada pelo WhatsApp, e acompanho cada paciente de perto em todo o processo.",
    ],
    monogram: "SS",
    monogramCaption: "nutrir corpo & mente",
  },
  trust: [
    "Fundadora da Nutrir Corpo & Mente",
    "Emagrecer comendo o que você gosta",
    "Nota 5,0 em 24 avaliações no Google",
  ],
  alts: {
    hero: "Nutricionista Sabrina Souza, de regata branca e batom vermelho, sorrindo com a mão no rosto diante de uma parede creme",
    about: "Nutricionista Sabrina Souza sorrindo, de blusa coral, com plantas e estante ao fundo",
    consultorio:
      "Consultório da nutricionista Sabrina Souza em Parobé, com mesa branca, notebook, flores, cadeira e balança de bioimpedância",
    atendimento: "Mão da nutricionista Sabrina Souza escrevendo no receituário com o nome dela, sobre a mesa do consultório",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-sabrina-souza.svg",
    logoWhite: "/assets/images/logo-nutricionista-sabrina-souza-branco.svg",
    hero: "/assets/images/hero-sabrina-souza.webp",
    heroMobile: "/assets/images/hero-mobile-sabrina-souza.webp",
    about: "/assets/images/sobre-sabrina-souza.webp",
    processBg: "/assets/images/fundo-folhas-sabrina-souza.webp",
    favicon: "/assets/images/favicon-sabrina-souza.webp",
    consultorio: "/assets/images/consultorio-sabrina-souza.webp",
    atendimento: "/assets/images/atendimento-sabrina-souza.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento",
    text: "Emagrecer comendo o que você gosta, na quantidade certa: sem dietas malucas, sem passar fome e sem abrir mão da pizza de sexta.",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Saúde e Bem-estar",
    text: "Alimentação para cuidar da glicose, da disposição, do sono e da saúde como um todo, com um plano simples para a rotina corrida.",
  },
  {
    number: "03",
    icon: "/assets/images/pessoas.svg",
    title: "Comportamento Alimentar",
    text: "Um novo olhar para a comida: entender a fome emocional, fazer escolhas com consciência e ter uma relação mais leve com a balança.",
  },
] as const;

export const pillars = [
  {
    title: "Atendimento personalizado",
    text: "Uma consulta exclusiva para entender a sua rotina, a sua saúde, o que você gosta de comer e o seu objetivo.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano que cabe na sua vida",
    text: "Um plano alimentar simples e nada restritivo, pensado para a correria do dia a dia e para o que você gosta de comer.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento de perto",
    text: "Retornos para ajustar o plano e celebrar cada conquista, cuidando do corpo e da mente em todo o processo.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Sabrina no Google (nota 5,0 · 24 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Fernanda S. Sehn",
    text: "Procurei a Sabrina por causa de problemas de saúde e, como minha rotina é bem corrida, precisava de um plano alimentar simples. Ela entendeu exatamente o que eu precisava e criou um plano que não é restritivo, mas que me ajudou a tirar alguns alimentos que me faziam mal. Minha saúde melhorou muito. Recomendo demais o trabalho dela!",
    profile: site.googleProfile,
  },
  {
    name: "Ana Schirmer",
    text: "Graças ao atendimento personalizado da Sabrina consegui entender o valor de consumir alimentos de qualidade e como isso favoreceu alcançar meus objetivos. Já passou mais de um ano da primeira consulta e sigo progredindo. Com saúde e bons hábitos, mantenho meu corpo em forma. Obrigada por ter um olhar novo e gentil com minha saúde!",
    profile: site.googleProfile,
  },
  {
    name: "Djulia Emili",
    text: "Maravilhosa! Em pouco tempo já consegui ver diferença na minha vida: mais disposição, qualidade de sono, unhas fortes! Com dois meses comecei a ver a mudança nas minhas medidas, e foi tão natural com as dicas e a dieta que ela passou! Recomendo demais, a Sabrina é uma querida!",
    profile: site.googleProfile,
  },
  {
    name: "Rômulo Machado",
    text: "Desde o início, fui tratado com muito cuidado e atenção. Ela criou um plano alimentar que realmente funciona para mim e me ajudou a entender melhor minhas escolhas alimentares. Com o apoio dela, consegui alcançar meus objetivos de saúde. Recomendo muito a Sabrina para quem quer melhorar sua alimentação e bem-estar.",
    profile: site.googleProfile,
  },
  {
    name: "Tatiane Scariott",
    text: "Profissional extremamente atenciosa e dedicada aos seus pacientes. O atendimento é personalizado e exclusivo para cada pessoa. Para quem deseja se reeducar na alimentação e fazer as pazes com a balança, sem sofrer, é o lugar certo.",
    profile: site.googleProfile,
  },
  {
    name: "Iandora Milani Jacintho",
    text: "Foi incrível, serei eternamente grata por toda a ajuda, por me ensinar a ver a comida com outros olhos, a não comer com a fome emocional e que, sim, dá para emagrecer comendo de tudo. Obrigada!",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Parobé",
    address: "R. João Corrêa, 126 · Sala 01",
    district: "Centro · Parobé/RS · CEP 95630-000",
    note: "Entrada, banheiro e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. João Corrêa, 126, sala 01, no Centro de Parobé/RS. O local tem entrada, banheiro e estacionamento com acessibilidade para cadeira de rodas.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a sexta, das 8h às 19h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Vou precisar parar de comer o que gosto?",
    "Não. A ideia é emagrecer comendo o que você gosta, na quantidade certa: o plano é simples, nada restritivo e cabe até a pizza de sexta.",
  ],
  [
    "E se a minha rotina for muito corrida?",
    "O plano é montado justamente a partir da sua rotina, com refeições práticas e possíveis de seguir na correria do dia a dia.",
  ],
  [
    "Quais são as formas de pagamento?",
    "No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação. Os valores da consulta e do acompanhamento são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Sabrina! Gostaria de mais informações para agendar uma consulta.")}`;
