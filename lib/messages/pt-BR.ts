import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'

export const ptBR: Dictionary = {
  locale: 'pt-BR',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  path: '/',
  meta: {
    title: 'Bycode Labs | Engenharia de software e inteligência aplicada',
    description:
      'Transformamos desafios complexos em soluções digitais claras, escaláveis e orientadas por resultados. Engenharia de software, inteligência aplicada e produtos digitais sob medida.',
    keywords: [
      'Bycode Labs',
      'engenharia de software',
      'desenvolvimento de software sob medida',
      'inteligência artificial',
      'inteligência aplicada',
      'produtos digitais',
      'automação de processos',
      'desenvolvimento de APIs',
      'dashboards',
      'soluções com IA',
      'software house',
    ],
    ogAlt: 'Bycode Labs — soluções digitais claras, escaláveis e orientadas por resultados.',
    ogImage: '/images/og-pt-BR.png',
  },
  skipToContent: 'Pular para o conteúdo',
  language: {
    label: 'Idioma',
    pt: 'Português (Brasil)',
    en: 'English (United States)',
  },
  header: {
    homeAria: 'Bycode Labs — voltar ao início',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    primaryNav: 'Navegação principal',
    mobileNav: 'Menu',
    contactCta: 'Fale conosco',
    mobileContact: 'Contato',
  },
  nav: [
    { href: `#${sectionIds.about}`, label: 'Sobre' },
    { href: `#${sectionIds.mission}`, label: 'Objetivo' },
    { href: `#${sectionIds.history}`, label: 'História' },
    { href: `#${sectionIds.founders}`, label: 'Sócios' },
  ],
  hero: {
    eyebrow: 'Bycode Labs',
    titleStart: 'Transformamos desafios complexos em soluções digitais ',
    titleEmphasis: 'claras, escaláveis e orientadas por resultados.',
    subtitle: 'Engenharia de software, inteligência aplicada e produtos digitais sob medida.',
    primaryCta: 'Iniciar um projeto',
    secondaryCta: 'Conheça a Bycode Labs',
    focusLabel: 'Áreas de atuação',
    focusAreas: ['Arquitetura', 'IA aplicada', 'Produtos'],
  },
  about: {
    eyebrow: 'Quem somos',
    title: 'Sobre a Bycode Labs',
    paragraphs: [
      'A Bycode Labs é uma empresa de engenharia de software e inteligência aplicada que transforma desafios complexos em soluções digitais claras, escaláveis e orientadas por resultado. Atuamos no desenvolvimento de sistemas sob medida, produtos digitais, automações, APIs, dashboards e soluções com IA, sempre com foco em utilidade prática, qualidade técnica e aderência ao contexto real de cada projeto.',
      'Mais do que desenvolver software, buscamos estruturar soluções que façam sentido no negócio e possam evoluir com consistência ao longo do tempo. Unimos visão de produto, arquitetura, desenvolvimento e dados para entregar ferramentas confiáveis, auditáveis e preparadas para crescer, evitando tecnologia pela tecnologia e priorizando aquilo que realmente gera valor.',
    ],
    servicesTitle: 'O que desenvolvemos',
    services: [
      { id: 'systems', label: 'Sistemas sob medida' },
      { id: 'products', label: 'Produtos digitais' },
      { id: 'automation', label: 'Automações' },
      { id: 'apis', label: 'APIs' },
      { id: 'dashboards', label: 'Dashboards' },
      { id: 'ai', label: 'Soluções com IA' },
    ],
  },
  mission: {
    label: 'Objetivo e propósito',
    pillars: [
      {
        id: 'objetivo',
        eyebrow: 'Onde queremos chegar',
        title: 'Nosso objetivo',
        paragraphs: [
          'Na Bycode Labs, nosso objetivo é ajudar empresas a transformar desafios, processos e oportunidades em soluções digitais bem construídas, capazes de gerar eficiência, escala e vantagem competitiva. Atuamos lado a lado com cada cliente para estruturar, desenvolver e evoluir sistemas, plataformas e produtos que atendam necessidades reais do negócio, com qualidade técnica e visão de longo prazo.',
          'Mais do que entregar software, buscamos construir soluções que tragam resultado prático, sustentem crescimento e acompanhem a evolução da operação. Nosso foco está em criar tecnologia sob medida, com clareza, consistência e valor, conectando estratégia, produto e engenharia para que cada projeto saia do papel com solidez e potencial de expansão.',
        ],
      },
      {
        id: 'proposito',
        eyebrow: 'Por que existimos',
        title: 'Nosso propósito',
        paragraphs: [
          'Na Bycode Labs, nosso propósito é construir tecnologia que faça sentido para as pessoas e gere valor real para os negócios. Acreditamos que boas soluções digitais devem simplificar caminhos, apoiar crescimento e transformar ideias em algo concreto, útil e duradouro.',
          'Mais do que desenvolver sistemas, queremos criar soluções que ajudem empresas a evoluir com clareza, confiança e consistência, sempre unindo proximidade, visão e qualidade em cada projeto.',
        ],
      },
    ],
  },
  history: {
    eyebrow: 'De onde viemos',
    title: 'Nossa história',
    paragraphs: [
      'A Bycode Labs nasceu da parceria entre três engenheiros de software que se conheceram durante a graduação na Católica. Ao longo do curso, entre projetos, trabalhos e desafios em conjunto, o que começou no ambiente acadêmico se transformou em uma amizade sólida e em uma forma muito alinhada de pensar tecnologia, qualidade e construção.',
      'Após a formatura, essa base deu origem à empresa. A ideia era transformar conhecimento técnico em soluções reais, desenvolvidas com cuidado, qualidade e visão de longo prazo. Desde o início, a Bycode Labs foi pensada para refletir aquilo que sempre fez parte do grupo: o compromisso de construir projetos bem feitos, confiáveis e com alto padrão de entrega, porque para nós, excelência nunca foi detalhe, mas sim um princípio.',
    ],
    quote: 'Para nós, excelência nunca foi detalhe, mas sim um princípio.',
    quoteCaption: 'Sócios da Bycode Labs',
    timelineLabel: 'Linha do tempo da Bycode Labs',
    milestones: [
      { title: 'Graduação na Católica', text: 'Três engenheiros de software se conhecem durante o curso.' },
      { title: 'Projetos em conjunto', text: 'Trabalhos e desafios constroem uma amizade sólida e uma visão alinhada.' },
      { title: 'Nasce a Bycode Labs', text: 'Após a formatura, o conhecimento técnico vira soluções reais.' },
    ],
  },
  founders: {
    eyebrow: 'Quem constrói',
    title: 'Sócios',
    role: 'Cofundador',
    portraitAlt: 'Retrato de {name}',
    profilesLabel: 'Perfis de {name}',
    linkedinLabel: 'LinkedIn de {name}',
    githubLabel: 'GitHub de {name}',
    newTab: 'abre em nova aba',
    bios: {
      marlon:
        'Marlon de Souza é cofundador da Bycode Labs e engenheiro de software com foco em soluções de inteligência artificial e ciência de dados. Sua trajetória é marcada pelo interesse em projetos aplicados, especialmente na interface entre tecnologia e genética, com destaque para o desenvolvimento de um pipeline de IA voltado à classificação de variantes nos genes supressores de tumor do câncer de mama. Na Bycode Labs, leva essa visão para a construção de soluções inovadoras, bem estruturadas e orientadas por qualidade, sempre com atenção à confiabilidade e ao valor prático de cada entrega.',
      cristian:
        'Cristian Prochnow é cofundador da Bycode Labs e engenheiro de software com atuação destacada em front-end, unindo visão de interface, experiência de usuário e construção de produtos digitais bem estruturados. Ao mesmo tempo, sua base full stack e sua facilidade com lógica, desenvolvimento e visão estratégica ampliam sua contribuição ao longo de todo o projeto, conectando qualidade técnica, clareza de implementação e consistência na entrega.',
      lucas:
        'Lucas Willian é cofundador da Bycode Labs e engenheiro de software com atuação voltada ao desenvolvimento back-end e à construção de soluções bem estruturadas. Sua trajetória reúne base técnica sólida, olhar para arquitetura e uma forma estratégica de pensar desenvolvimento, sempre buscando unir organização, clareza e consistência em cada projeto. Na Bycode Labs, contribui para a criação de soluções confiáveis, escaláveis e alinhadas às necessidades reais de cada entrega.',
    },
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos transformar o seu desafio em solução?',
    text: 'Conte sobre o seu projeto. Respondemos com clareza sobre como podemos ajudar.',
  },
  footer: {
    navLabel: 'Rodapé',
    rights: 'Todos os direitos reservados',
  },
  knowsAbout: [
    'Engenharia de software',
    'Inteligência artificial',
    'Ciência de dados',
    'Desenvolvimento de APIs',
    'Automação de processos',
    'Produtos digitais',
  ],
}
