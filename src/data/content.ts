export type Language = 'en' | 'pt';

export type ProjectGroup = 'Ploomes' | 'Tergo' | 'Pessoal';

export type MapNode = {
  id: string;
  title: string;
  stack: string;
  summary: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type GroupMap = {
  group: ProjectGroup;
  viewW: number;
  viewH: number;
  nodes: MapNode[];
  edges: Array<[string, string]>;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  group: ProjectGroup;
  tabLabel: string;
  title: string;
  subtitle: string;
  monogram: string;
  role: string;
  period: string;
  built: string[];
  nodes: string[];
  technologies: string[];
  link?: ProjectLink;
};

export type Capability = {
  title: string;
  practice: string;
  tech: string;
  link: string;
  project: string;
};

export type TimelineEntry = {
  period: string;
  role: string;
  org: string;
  bullets?: string[];
};

export type UiStrings = {
  pageTitle: string;
  skipToContent: string;
  nav: {
    ariaMain: string;
    ariaMobile: string;
    projects: string;
    about: string;
    timeline: string;
    contact: string;
    menu: string;
    location: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    ctaProjects: string;
    ctaContact: string;
    baseLabel: string;
    baseValue: string;
    focusLabel: string;
    focusValue: string;
  };
  map: {
    eyebrow: string;
    title: string;
    lead: string;
    ariaTabs: string;
    groupLabels: Record<ProjectGroup, string>;
    nodePrefix: string;
    backToProject: string;
    usedIn: (count: number) => string;
    whatIBuilt: string;
    opensNewTab: string;
    ariaTech: string;
    mobileNodesTitle: (ctx: string) => string;
    footnote: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    asideEyebrow: string;
    asideTitle: string;
    asideBody: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    educationTitle: string;
    opensNewTab: string;
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    emailLabel: string;
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    copiedSr: string;
    footerLocation: string;
  };
};

export type LocaleContent = {
  ui: UiStrings;
  groupMaps: Record<ProjectGroup, GroupMap>;
  projects: Project[];
  capabilities: Capability[];
  experience: TimelineEntry[];
  education: TimelineEntry[];
};

const ptContent: LocaleContent = {
  ui: {
    pageTitle: 'Lucas Mafilzo — Engenheiro de Software Full Stack & Full Cycle',
    skipToContent: 'Pular para o conteúdo',
    nav: {
      ariaMain: 'Principal',
      ariaMobile: 'Menu móvel',
      projects: 'Projetos',
      about: 'Sobre',
      timeline: 'Trajetória',
      contact: 'Contato',
      menu: 'Menu',
      location: 'Rio de Janeiro, Brasil',
      languageLabel: 'Idioma',
    },
    hero: {
      eyebrow: 'Full Stack · DevOps · Full Cycle',
      greeting: 'Olá, sou',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Conversar comigo',
      baseLabel: 'Base',
      baseValue: 'Rio de Janeiro, Brasil',
      focusLabel: 'Atuação',
      focusValue: 'Front · Back · Infra',
    },
    map: {
      eyebrow: '01 — Projetos',
      title: 'Produtos e projetos',
      lead: 'Escolha um projeto para ver as peças em que atuei, ou clique em uma peça do mapa para ver onde ela entra.',
      ariaTabs: 'Projetos',
      groupLabels: {
        Ploomes: 'Ploomes',
        Tergo: 'Tergo',
        Pessoal: 'Pessoal',
      },
      nodePrefix: 'Peça',
      backToProject: 'Voltar ao projeto',
      usedIn: (count) => `Onde entra (${count})`,
      whatIBuilt: 'O que eu fiz',
      opensNewTab: '(abre em nova aba)',
      ariaTech: 'Tecnologias',
      mobileNodesTitle: (ctx) => `Peças em ${ctx} (toque para filtrar)`,
      footnote:
        'Mapa conceitual da minha atuação em cada contexto. Não representa a arquitetura interna real de nenhuma empresa.',
    },
    capabilities: {
      eyebrow: '02 — Na prática',
      title: 'Onde costumo atuar',
    },
    about: {
      eyebrow: '03 — Sobre',
      title: 'Um pouco sobre mim',
      p1: 'Sou desenvolvedor Full Stack no Rio de Janeiro. Comecei como estagiário na Tergo Tecnologia, onde passei cinco anos trabalhando com Angular, .NET, Node.js e Oracle em sistemas de consulta e painéis em tempo real. Depois fui para a Ploomes mexer com volume alto de dados, relatórios e CI/CD.',
      p2: 'Sou formado em Análise e Desenvolvimento de Sistemas e estou cursando Engenharia de Software na Descomplica. No dia a dia, gosto de acompanhar o problema de ponta a ponta, do front-end até o deploy, para deixar o sistema mais leve e fácil de manter.',
      asideEyebrow: 'Tempo livre',
      asideTitle: 'Projetos paralelos',
      asideBody:
        'Passei mais de dois anos mantendo o Club Penguin Avalanche no tempo livre, um jogo multiplayer de navegador que juntava .NET, Python, React, Redis e código legado em Flash. Também trabalho em inglês e estou estudando japonês.',
    },
    timeline: {
      eyebrow: '04 — Experiência',
      title: 'Trajetória',
      educationTitle: 'Formação acadêmica',
      opensNewTab: ' (abre em nova aba)',
    },
    contact: {
      eyebrow: '05 — Contato',
      titlePrefix: 'Vamos',
      titleAccent: 'conversar?',
      lead: 'Se quiser falar sobre alguma vaga, projeto ou arquitetura, é só mandar um e-mail ou chamar no LinkedIn.',
      emailLabel: 'E-mail',
      sendEmail: 'Enviar e-mail',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado',
      copiedSr: 'E-mail copiado para a área de transferência.',
      footerLocation: 'Rio de Janeiro, Brasil',
    },
  },
  groupMaps: {
    Ploomes: {
      group: 'Ploomes',
      viewW: 860,
      viewH: 480,
      nodes: [
        {
          id: 'permissions',
          title: 'Permissões',
          stack: 'Modo Shadow · Ativação gradual',
          summary:
            'Validação paralela das regras de acesso antes de virar a chave no serviço de relatórios.',
          x: 320,
          y: 24,
          w: 230,
          h: 94,
        },
        {
          id: 'web',
          title: 'Front-end',
          stack: 'React · TypeScript',
          summary: 'Interfaces de importação, acompanhamento e exibição de relatórios no CRM.',
          x: 28,
          y: 164,
          w: 210,
          h: 100,
        },
        {
          id: 'apis',
          title: 'APIs & Core',
          stack: 'C# / .NET · Serviços internos',
          summary:
            'APIs de comunicação com serviços do core, otimização de réplicas (30 → 5) e desacoplamento.',
          x: 320,
          y: 164,
          w: 230,
          h: 100,
        },
        {
          id: 'databases',
          title: 'Banco de dados',
          stack: 'SQL Server',
          summary:
            'Leitura e escrita de grandes volumes na importação, exportação e consultas de relatórios.',
          x: 622,
          y: 164,
          w: 210,
          h: 100,
        },
        {
          id: 'workers',
          title: 'Workers & Paralelismo',
          stack: 'Paralelismo controlado · Concorrência',
          summary:
            'Processamento paralelo no importador, contenção de picos horários no exportador e correção de memória.',
          x: 320,
          y: 300,
          w: 230,
          h: 100,
        },
        {
          id: 'cloud',
          title: 'Infraestrutura & CI/CD',
          stack: 'Kubernetes · Redução de instâncias · Pipelines da squad',
          summary:
            'Padronização de build e deploy de todos os projetos da squad e redução de custo operacional.',
          x: 28,
          y: 416,
          w: 804,
          h: 52,
        },
      ],
      edges: [
        ['permissions', 'apis'],
        ['web', 'apis'],
        ['apis', 'databases'],
        ['apis', 'workers'],
        ['workers', 'databases'],
      ],
    },
    Tergo: {
      group: 'Tergo',
      viewW: 860,
      viewH: 470,
      nodes: [
        {
          id: 'admin',
          title: 'Painel administrativo',
          stack: 'Usuários · Empresas · Representantes',
          summary: 'Gestão de contas, empresas e representantes dedicados no ContaResponsa.',
          x: 28,
          y: 34,
          w: 235,
          h: 96,
        },
        {
          id: 'realtime',
          title: 'Tempo real & QR Code',
          stack: 'SignalR · Ranking ao vivo · QR Code',
          summary:
            'Pontuação automática por leitura de QR Code e placar atualizado instantaneamente via SignalR.',
          x: 320,
          y: 34,
          w: 245,
          h: 96,
        },
        {
          id: 'web',
          title: 'Front-end Web',
          stack: 'Angular · TypeScript',
          summary:
            'Interfaces interativas para o ContaResponsa e para os sistemas de consulta da Credilink.',
          x: 28,
          y: 192,
          w: 235,
          h: 104,
        },
        {
          id: 'apis',
          title: 'APIs & Back-end',
          stack: '.NET · Express · NestJS',
          summary:
            'Serviços back-end integrando as telas em Angular com regras de negócio e bases de consulta.',
          x: 320,
          y: 192,
          w: 245,
          h: 104,
        },
        {
          id: 'oracle',
          title: 'Banco de dados & Credilink',
          stack: 'Oracle · Confirme 3.0 · Deep Checking',
          summary:
            'Consultas cadastrais rápidas e verificações aprofundadas de dados sobre bases Oracle para a Credilink.',
          x: 614,
          y: 192,
          w: 218,
          h: 104,
        },
      ],
      edges: [
        ['admin', 'web'],
        ['realtime', 'apis'],
        ['web', 'apis'],
        ['apis', 'oracle'],
      ],
    },
    Pessoal: {
      group: 'Pessoal',
      viewW: 860,
      viewH: 480,
      nodes: [
        {
          id: 'web',
          title: 'Portal Web',
          stack: 'Next.js · React · TypeScript',
          summary: 'Site e interfaces web do projeto multiplayer.',
          x: 28,
          y: 34,
          w: 220,
          h: 96,
        },
        {
          id: 'legacy',
          title: 'Cliente do Jogo',
          stack: 'Flash · ActionScript 2.0 & 3.0',
          summary: 'Manutenção e ajustes no cliente legado integrado ao servidor multiplayer.',
          x: 28,
          y: 190,
          w: 220,
          h: 96,
        },
        {
          id: 'server',
          title: 'Servidores & APIs',
          stack: 'C# / .NET · Python AsyncIO · Node.js',
          summary: 'Serviços concorrentes do jogo multiplayer e APIs de suporte.',
          x: 312,
          y: 112,
          w: 240,
          h: 104,
        },
        {
          id: 'cache',
          title: 'Estado & Cache',
          stack: 'Redis',
          summary: 'Sincronização de estado rápido entre sessões e serviços.',
          x: 616,
          y: 34,
          w: 216,
          h: 96,
        },
        {
          id: 'databases',
          title: 'Banco de dados',
          stack: 'PostgreSQL',
          summary: 'Persistência de contas, itens e dados do servidor.',
          x: 616,
          y: 190,
          w: 216,
          h: 96,
        },
        {
          id: 'cloud',
          title: 'Cloud, Containers & Testes',
          stack: 'Docker · Azure · AWS · TDD',
          summary: 'Empacotamento em containers, hospedagem em nuvem e cobertura de testes.',
          x: 28,
          y: 358,
          w: 804,
          h: 76,
        },
      ],
      edges: [
        ['web', 'server'],
        ['legacy', 'server'],
        ['server', 'cache'],
        ['server', 'databases'],
      ],
    },
  },
  projects: [
    {
      id: 'ploomes-importador',
      group: 'Ploomes',
      tabLabel: 'Importador',
      title: 'Ploomes · Importador',
      subtitle: 'CRM B2B · Ingestão de dados',
      monogram: 'PL',
      role: 'Desenvolvedor Full Stack Pleno',
      period: 'dez 2025 – dez 2026',
      built: [
        'Implementei a maior parte da nova versão do importador de dados.',
        'Troquei o processamento sequencial por paralelismo controlado para lidar com volumes grandes.',
        'Padronizei a esteira de CI/CD junto aos outros projetos da squad.',
      ],
      nodes: ['web', 'apis', 'workers', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'React', 'CI/CD'],
    },
    {
      id: 'ploomes-exportador',
      group: 'Ploomes',
      tabLabel: 'Exportador',
      title: 'Ploomes · Exportador',
      subtitle: 'CRM B2B · Performance e custo',
      monogram: 'PL',
      role: 'Desenvolvedor Full Stack Pleno',
      period: 'dez 2025 – dez 2026',
      built: [
        'Reduzi de 30 para 5 as réplicas de uma API que conversa com serviços do core (-83%).',
        'Diminuí instâncias de APIs e workers e corrigi problemas de consumo de memória.',
        'Criei controle de concorrência para segurar picos de exportação a cada hora sem derrubar os serviços.',
      ],
      nodes: ['apis', 'workers', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'Kubernetes', 'CI/CD'],
    },
    {
      id: 'ploomes-relatorios',
      group: 'Ploomes',
      tabLabel: 'Relatórios',
      title: 'Ploomes · Relatórios',
      subtitle: 'CRM B2B · Permissões',
      monogram: 'PL',
      role: 'Desenvolvedor Full Stack Pleno',
      period: 'dez 2025 – dez 2026',
      built: [
        'Desenvolvi a migração de permissões para o serviço de relatórios.',
        'Validei a troca em modo Shadow com ativação gradual para manter as regras de acesso intactas.',
        'Reduzi o acoplamento entre os sistemas e unifiquei o deploy na pipeline da squad.',
      ],
      nodes: ['web', 'apis', 'permissions', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'React', 'CI/CD'],
    },
    {
      id: 'tergo-contaresponsa',
      group: 'Tergo',
      tabLabel: 'ContaResponsa',
      title: 'ContaResponsa',
      subtitle: 'Tergo · Painel em tempo real',
      monogram: 'CR',
      role: 'Desenvolvedor Front-End',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        'Criei a interface e o painel administrativo em Angular para gerenciar usuários, empresas e representantes.',
        'Integrei o fluxo de leitura de QR Code que adiciona pontos automaticamente para a empresa vinculada.',
        'Implementei o ranking ao vivo das empresas com SignalR.',
      ],
      nodes: ['admin', 'web', 'realtime', 'apis'],
      technologies: ['Angular', 'TypeScript', 'SignalR', 'QR Code'],
    },
    {
      id: 'tergo-confirme',
      group: 'Tergo',
      tabLabel: 'Confirme 3.0',
      title: 'Confirme 3.0',
      subtitle: 'Tergo · Consultas Credilink',
      monogram: 'C3',
      role: 'Full Stack Developer',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        'Atuei no sistema de consultas cadastrais da Credilink, tanto no front-end quanto no back-end.',
        'Integrei telas interativas em Angular às APIs em .NET e Node.js consultando bases Oracle.',
        'Mantive evolução e correções contínuas do produto em produção.',
      ],
      nodes: ['web', 'apis', 'oracle'],
      technologies: ['Angular', 'TypeScript', '.NET', 'Express', 'NestJS', 'Oracle'],
      link: { label: 'Credilink', href: 'https://www.credilink.com.br/' },
    },
    {
      id: 'tergo-deepchecking',
      group: 'Tergo',
      tabLabel: 'Deep Checking',
      title: 'Deep Checking',
      subtitle: 'Tergo · Consultas aprofundadas Credilink',
      monogram: 'DC',
      role: 'Full Stack Developer',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        'Trabalhei no sistema de consulta aprofundada de dados da Credilink.',
        'Implementei telas de consulta detalhada e serviços back-end para cruzamento de informações em Oracle.',
        'Cuidei da integração entre interface e servidor mantendo boa resposta nas buscas.',
      ],
      nodes: ['web', 'apis', 'oracle'],
      technologies: ['Angular', 'TypeScript', '.NET', 'Express', 'NestJS', 'Oracle'],
      link: { label: 'Credilink', href: 'https://www.credilink.com.br/' },
    },
    {
      id: 'cp-avalanche',
      group: 'Pessoal',
      tabLabel: 'CP Avalanche',
      title: 'Club Penguin Avalanche',
      subtitle: 'Jogo browser multiplayer',
      monogram: 'CP',
      role: 'Full Stack Pleno (tempo livre)',
      period: 'set 2023 – out 2025',
      built: [
        'Atuei no tempo livre por mais de dois anos em um jogo multiplayer de navegador.',
        'Trabalhei em serviços com .NET/C#, Python (AsyncIO) e Node.js, além de páginas em Next.js e React.',
        'Usei PostgreSQL, Redis, Docker, TDD, Azure, AWS e manutenção em Flash/ActionScript 2.0 e 3.0.',
      ],
      nodes: ['web', 'legacy', 'server', 'cache', 'databases', 'cloud'],
      technologies: ['C# / .NET', 'Python', 'Next.js / React', 'PostgreSQL', 'Redis', 'Docker'],
    },
  ],
  capabilities: [
    {
      title: 'Back-end e alto volume',
      practice:
        'APIs em C#/.NET e Node.js, bancos SQL Server, Oracle e PostgreSQL, paralelismo controlado, controle de concorrência para picos e investigação de memória.',
      tech: 'C# · .NET · SQL Server · Oracle · PostgreSQL · Node.js · Express · NestJS',
      link: 'Ver no Exportador',
      project: 'ploomes-exportador',
    },
    {
      title: 'Front-end e tempo real',
      practice:
        'Telas e painéis administrativos em Angular, React e Next.js, com integração limpa às APIs e atualização ao vivo via SignalR.',
      tech: 'Angular · React · Next.js · TypeScript · SignalR',
      link: 'Ver no ContaResponsa',
      project: 'tergo-contaresponsa',
    },
    {
      title: 'CI/CD e infraestrutura',
      practice:
        'Padronização de pipelines de build e deploy, containers com Docker e Kubernetes, nuvem (Azure e AWS) e migrações em modo Shadow.',
      tech: 'CI/CD · Kubernetes · Docker · Azure · AWS · TDD',
      link: 'Ver em Relatórios',
      project: 'ploomes-relatorios',
    },
  ],
  experience: [
    {
      period: 'dez 2025 – dez 2026',
      role: 'Desenvolvedor Full Stack Pleno',
      org: 'Ploomes · São Paulo, Brasil',
      bullets: [
        'Implementei a maior parte do novo importador de dados, trocando processamento sequencial por paralelismo controlado.',
        'Otimizei o exportador e reduzi de 30 para 5 (-83%) as réplicas de uma API central, além de corrigir consumo de memória e segurar picos horários.',
        'Migrei as permissões do serviço de relatórios com validação em modo Shadow e padronizei as pipelines de CI/CD da squad.',
      ],
    },
    {
      period: 'jan 2022 – dez 2025',
      role: 'Full Stack Developer',
      org: 'Tergo Tecnologia',
      bullets: [
        'Desenvolvimento front-end e back-end com Angular, .NET, Express, NestJS e Oracle.',
        'Atuação nos sistemas de consulta da Credilink (Confirme 3.0 e Deep Checking) e no painel em tempo real ContaResponsa com SignalR e QR Code.',
      ],
    },
    {
      period: 'set 2023 – out 2025',
      role: 'Full Stack Developer (tempo livre)',
      org: 'Club Penguin Avalanche',
      bullets: [
        'Desenvolvimento Full Stack em jogo browser multiplayer com .NET/C#, Python (AsyncIO), Node.js, Next.js, React, PostgreSQL, Redis, Docker, TDD, Azure, AWS e ActionScript.',
      ],
    },
    {
      period: 'jan 2021 – dez 2021',
      role: 'Estagiário',
      org: 'Tergo Tecnologia',
      bullets: [
        'Primeiro ano na Tergo, começando no desenvolvimento web antes de assumir projetos Full Stack.',
      ],
    },
  ],
  education: [
    {
      period: 'jan 2025 – jun 2027',
      role: 'Bacharelado em Engenharia de Software',
      org: 'Descomplica Faculdade Digital',
    },
    {
      period: 'fev 2022 – abr 2024',
      role: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      org: 'Descomplica Faculdade Digital',
    },
  ],
};

const enContent: LocaleContent = {
  ui: {
    pageTitle: 'Lucas Mafilzo — Full Stack & Full Cycle Software Engineer',
    skipToContent: 'Skip to content',
    nav: {
      ariaMain: 'Main',
      ariaMobile: 'Mobile menu',
      projects: 'Projects',
      about: 'About',
      timeline: 'Timeline',
      contact: 'Contact',
      menu: 'Menu',
      location: 'Based in Rio de Janeiro, Brazil',
      languageLabel: 'Language',
    },
    hero: {
      eyebrow: 'Full Stack · DevOps · Full Cycle',
      greeting: "Hi, I'm",
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
      baseLabel: 'Base',
      baseValue: 'Rio de Janeiro, Brazil',
      focusLabel: 'Focus',
      focusValue: 'Front · Back · Infra',
    },
    map: {
      eyebrow: '01 — Projects',
      title: 'Products & projects',
      lead: 'Pick a project to see the parts I worked on, or click any block on the map to see where it fits.',
      ariaTabs: 'Projects',
      groupLabels: {
        Ploomes: 'Ploomes',
        Tergo: 'Tergo',
        Pessoal: 'Personal',
      },
      nodePrefix: 'Block',
      backToProject: 'Back to project',
      usedIn: (count) => `Used in (${count})`,
      whatIBuilt: 'What I built',
      opensNewTab: '(opens in a new tab)',
      ariaTech: 'Technologies',
      mobileNodesTitle: (ctx) => `Blocks in ${ctx} (tap to filter)`,
      footnote:
        "Conceptual map of my work in each context. Does not represent any company's actual internal architecture.",
    },
    capabilities: {
      eyebrow: '02 — In practice',
      title: 'Where I usually work',
    },
    about: {
      eyebrow: '03 — About',
      title: 'A bit about me',
      p1: "I'm a Full Stack developer based in Rio de Janeiro. I started as an intern at Tergo Tecnologia, where I spent five years working with Angular, .NET, Node.js, and Oracle on data lookup systems and real-time dashboards. Then I joined Ploomes to work on high-volume data pipelines, reporting, and CI/CD.",
      p2: "I hold a degree in Systems Analysis and Development and I'm currently studying Software Engineering at Descomplica. Day to day, I like following a problem end to end—from front-end to deployment—to keep systems leaner and easier to maintain.",
      asideEyebrow: 'Free time',
      asideTitle: 'Side projects',
      asideBody:
        'I spent over two years maintaining Club Penguin Avalanche in my free time, a browser multiplayer game combining .NET, Python, React, Redis, and legacy Flash code. I also work in English and am studying Japanese.',
    },
    timeline: {
      eyebrow: '04 — Experience',
      title: 'Timeline',
      educationTitle: 'Education',
      opensNewTab: ' (opens in a new tab)',
    },
    contact: {
      eyebrow: '05 — Contact',
      titlePrefix: "Let's",
      titleAccent: 'talk?',
      lead: 'If you want to talk about a role, project, or architecture, just send an email or reach out on LinkedIn.',
      emailLabel: 'Email',
      sendEmail: 'Send email',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      copiedSr: 'Email copied to clipboard.',
      footerLocation: 'Rio de Janeiro, Brazil',
    },
  },
  groupMaps: {
    Ploomes: {
      group: 'Ploomes',
      viewW: 860,
      viewH: 480,
      nodes: [
        {
          id: 'permissions',
          title: 'Permissions',
          stack: 'Shadow Mode · Gradual rollout',
          summary:
            'Parallel validation of access rules before switching over inside the reporting service.',
          x: 320,
          y: 24,
          w: 230,
          h: 94,
        },
        {
          id: 'web',
          title: 'Front-end',
          stack: 'React · TypeScript',
          summary: 'Import, tracking, and report-viewing interfaces inside the CRM.',
          x: 28,
          y: 164,
          w: 210,
          h: 100,
        },
        {
          id: 'apis',
          title: 'APIs & Core',
          stack: 'C# / .NET · Internal services',
          summary:
            'APIs communicating with core services, replica optimization (30 → 5), and service decoupling.',
          x: 320,
          y: 164,
          w: 230,
          h: 100,
        },
        {
          id: 'databases',
          title: 'Database',
          stack: 'SQL Server',
          summary:
            'High-volume reads and writes across imports, exports, and reporting queries.',
          x: 622,
          y: 164,
          w: 210,
          h: 100,
        },
        {
          id: 'workers',
          title: 'Workers & Parallelism',
          stack: 'Controlled parallelism · Concurrency',
          summary:
            'Parallel processing in the importer, hourly export spike control, and memory fixes.',
          x: 320,
          y: 300,
          w: 230,
          h: 100,
        },
        {
          id: 'cloud',
          title: 'Infrastructure & CI/CD',
          stack: 'Kubernetes · Instance reduction · Squad pipelines',
          summary:
            'Standardized build and deploy pipelines across all squad projects and lower operating cost.',
          x: 28,
          y: 416,
          w: 804,
          h: 52,
        },
      ],
      edges: [
        ['permissions', 'apis'],
        ['web', 'apis'],
        ['apis', 'databases'],
        ['apis', 'workers'],
        ['workers', 'databases'],
      ],
    },
    Tergo: {
      group: 'Tergo',
      viewW: 860,
      viewH: 470,
      nodes: [
        {
          id: 'admin',
          title: 'Admin Dashboard',
          stack: 'Users · Companies · Representatives',
          summary:
            'Account, company, and dedicated representative management in ContaResponsa.',
          x: 28,
          y: 34,
          w: 235,
          h: 96,
        },
        {
          id: 'realtime',
          title: 'Real-time & QR Code',
          stack: 'SignalR · Live ranking · QR Code',
          summary:
            'Automatic points via QR Code scanning and live leaderboard updates over SignalR.',
          x: 320,
          y: 34,
          w: 245,
          h: 96,
        },
        {
          id: 'web',
          title: 'Web Front-end',
          stack: 'Angular · TypeScript',
          summary:
            'Interactive interfaces for ContaResponsa and Credilink data lookup systems.',
          x: 28,
          y: 192,
          w: 235,
          h: 104,
        },
        {
          id: 'apis',
          title: 'APIs & Back-end',
          stack: '.NET · Express · NestJS',
          summary:
            'Back-end services connecting Angular screens to business rules and lookup databases.',
          x: 320,
          y: 192,
          w: 245,
          h: 104,
        },
        {
          id: 'oracle',
          title: 'Database & Credilink',
          stack: 'Oracle · Confirme 3.0 · Deep Checking',
          summary:
            'Fast registry lookups and in-depth data verification over Oracle databases for Credilink.',
          x: 614,
          y: 192,
          w: 218,
          h: 104,
        },
      ],
      edges: [
        ['admin', 'web'],
        ['realtime', 'apis'],
        ['web', 'apis'],
        ['apis', 'oracle'],
      ],
    },
    Pessoal: {
      group: 'Pessoal',
      viewW: 860,
      viewH: 480,
      nodes: [
        {
          id: 'web',
          title: 'Web Portal',
          stack: 'Next.js · React · TypeScript',
          summary: 'Website and web interfaces for the multiplayer project.',
          x: 28,
          y: 34,
          w: 220,
          h: 96,
        },
        {
          id: 'legacy',
          title: 'Game Client',
          stack: 'Flash · ActionScript 2.0 & 3.0',
          summary: 'Maintenance and fixes on the legacy client integrated with the game server.',
          x: 28,
          y: 190,
          w: 220,
          h: 96,
        },
        {
          id: 'server',
          title: 'Servers & APIs',
          stack: 'C# / .NET · Python AsyncIO · Node.js',
          summary: 'Concurrent multiplayer game services and supporting APIs.',
          x: 312,
          y: 112,
          w: 240,
          h: 104,
        },
        {
          id: 'cache',
          title: 'State & Cache',
          stack: 'Redis',
          summary: 'Fast state synchronization across sessions and services.',
          x: 616,
          y: 34,
          w: 216,
          h: 96,
        },
        {
          id: 'databases',
          title: 'Database',
          stack: 'PostgreSQL',
          summary: 'Persistence for accounts, items, and server state.',
          x: 616,
          y: 190,
          w: 216,
          h: 96,
        },
        {
          id: 'cloud',
          title: 'Cloud, Containers & Testing',
          stack: 'Docker · Azure · AWS · TDD',
          summary: 'Container packaging, cloud hosting, and test coverage.',
          x: 28,
          y: 358,
          w: 804,
          h: 76,
        },
      ],
      edges: [
        ['web', 'server'],
        ['legacy', 'server'],
        ['server', 'cache'],
        ['server', 'databases'],
      ],
    },
  },
  projects: [
    {
      id: 'ploomes-importador',
      group: 'Ploomes',
      tabLabel: 'Importer',
      title: 'Ploomes · Importer',
      subtitle: 'B2B CRM · Data ingestion',
      monogram: 'PL',
      role: 'Mid-Level Full Stack Developer',
      period: 'Dec 2025 – Dec 2026',
      built: [
        'Built most of the new version of the data importer.',
        'Replaced sequential processing with controlled parallelism to handle large volumes.',
        'Standardized the CI/CD pipeline alongside the other squad projects.',
      ],
      nodes: ['web', 'apis', 'workers', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'React', 'CI/CD'],
    },
    {
      id: 'ploomes-exportador',
      group: 'Ploomes',
      tabLabel: 'Exporter',
      title: 'Ploomes · Exporter',
      subtitle: 'B2B CRM · Performance & cost',
      monogram: 'PL',
      role: 'Mid-Level Full Stack Developer',
      period: 'Dec 2025 – Dec 2026',
      built: [
        'Cut replicas from 30 down to 5 on an API talking to core services (-83%).',
        'Reduced API and worker instances and fixed memory consumption issues.',
        'Built concurrency controls to absorb hourly export spikes without bringing services down.',
      ],
      nodes: ['apis', 'workers', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'Kubernetes', 'CI/CD'],
    },
    {
      id: 'ploomes-relatorios',
      group: 'Ploomes',
      tabLabel: 'Reports',
      title: 'Ploomes · Reports',
      subtitle: 'B2B CRM · Permissions',
      monogram: 'PL',
      role: 'Mid-Level Full Stack Developer',
      period: 'Dec 2025 – Dec 2026',
      built: [
        'Built the permissions migration into the reporting service.',
        'Validated the switch in Shadow mode with gradual rollout to keep access rules intact.',
        'Reduced coupling between systems and unified deployment in the squad pipeline.',
      ],
      nodes: ['web', 'apis', 'permissions', 'databases', 'cloud'],
      technologies: ['C#', '.NET', 'SQL Server', 'React', 'CI/CD'],
    },
    {
      id: 'tergo-contaresponsa',
      group: 'Tergo',
      tabLabel: 'ContaResponsa',
      title: 'ContaResponsa',
      subtitle: 'Tergo · Real-time dashboard',
      monogram: 'CR',
      role: 'Front-End Developer',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        'Built the Angular interface and admin dashboard to manage users, companies, and representatives.',
        'Integrated the QR Code scanning flow that automatically awards points to the linked company.',
        'Implemented the live company leaderboard using SignalR.',
      ],
      nodes: ['admin', 'web', 'realtime', 'apis'],
      technologies: ['Angular', 'TypeScript', 'SignalR', 'QR Code'],
    },
    {
      id: 'tergo-confirme',
      group: 'Tergo',
      tabLabel: 'Confirme 3.0',
      title: 'Confirme 3.0',
      subtitle: 'Tergo · Credilink lookups',
      monogram: 'C3',
      role: 'Full Stack Developer',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        "Worked on Credilink's registry lookup system across both front-end and back-end.",
        'Connected interactive Angular screens to .NET and Node.js APIs querying Oracle databases.',
        'Handled ongoing improvements and production fixes.',
      ],
      nodes: ['web', 'apis', 'oracle'],
      technologies: ['Angular', 'TypeScript', '.NET', 'Express', 'NestJS', 'Oracle'],
      link: { label: 'Credilink', href: 'https://www.credilink.com.br/' },
    },
    {
      id: 'tergo-deepchecking',
      group: 'Tergo',
      tabLabel: 'Deep Checking',
      title: 'Deep Checking',
      subtitle: 'Tergo · Credilink deep lookups',
      monogram: 'DC',
      role: 'Full Stack Developer',
      period: 'Tergo Tecnologia · 2022 – 2025',
      built: [
        "Worked on Credilink's in-depth data verification system.",
        'Built detailed lookup screens and back-end services cross-referencing data in Oracle.',
        'Maintained front-end and server integration keeping search response times fast.',
      ],
      nodes: ['web', 'apis', 'oracle'],
      technologies: ['Angular', 'TypeScript', '.NET', 'Express', 'NestJS', 'Oracle'],
      link: { label: 'Credilink', href: 'https://www.credilink.com.br/' },
    },
    {
      id: 'cp-avalanche',
      group: 'Pessoal',
      tabLabel: 'CP Avalanche',
      title: 'Club Penguin Avalanche',
      subtitle: 'Multiplayer browser game',
      monogram: 'CP',
      role: 'Mid-Level Full Stack (free time)',
      period: 'Sep 2023 – Oct 2025',
      built: [
        'Worked in my free time for over two years on a multiplayer browser game.',
        'Built services in .NET/C#, Python (AsyncIO), and Node.js, plus web pages in Next.js and React.',
        'Used PostgreSQL, Redis, Docker, TDD, Azure, AWS, and maintained Flash/ActionScript 2.0 & 3.0.',
      ],
      nodes: ['web', 'legacy', 'server', 'cache', 'databases', 'cloud'],
      technologies: ['C# / .NET', 'Python', 'Next.js / React', 'PostgreSQL', 'Redis', 'Docker'],
    },
  ],
  capabilities: [
    {
      title: 'Back-end & high volume',
      practice:
        'C#/.NET and Node.js APIs, SQL Server, Oracle and PostgreSQL databases, controlled parallelism, concurrency controls for traffic spikes, and memory profiling.',
      tech: 'C# · .NET · SQL Server · Oracle · PostgreSQL · Node.js · Express · NestJS',
      link: 'See in Exporter',
      project: 'ploomes-exportador',
    },
    {
      title: 'Front-end & real-time',
      practice:
        'Interfaces and admin dashboards in Angular, React, and Next.js, with clean API integration and live updates over SignalR.',
      tech: 'Angular · React · Next.js · TypeScript · SignalR',
      link: 'See in ContaResponsa',
      project: 'tergo-contaresponsa',
    },
    {
      title: 'CI/CD & infrastructure',
      practice:
        'Standardized build and deploy pipelines, Docker and Kubernetes containers, cloud (Azure and AWS), and Shadow-mode migrations.',
      tech: 'CI/CD · Kubernetes · Docker · Azure · AWS · TDD',
      link: 'See in Reports',
      project: 'ploomes-relatorios',
    },
  ],
  experience: [
    {
      period: 'Dec 2025 – Dec 2026',
      role: 'Mid-Level Full Stack Developer',
      org: 'Ploomes · São Paulo, Brazil',
      bullets: [
        'Built most of the new data importer, replacing sequential processing with controlled parallelism.',
        'Optimized the exporter and cut replicas on a core API from 30 to 5 (-83%), while fixing memory issues and handling hourly spikes.',
        'Migrated reporting service permissions with Shadow-mode validation and standardized the squad CI/CD pipelines.',
      ],
    },
    {
      period: 'Jan 2022 – Dec 2025',
      role: 'Full Stack Developer',
      org: 'Tergo Tecnologia',
      bullets: [
        'Front-end and back-end development with Angular, .NET, Express, NestJS, and Oracle.',
        'Worked on Credilink lookup systems (Confirme 3.0 and Deep Checking) and the ContaResponsa real-time dashboard with SignalR and QR Code.',
      ],
    },
    {
      period: 'Sep 2023 – Oct 2025',
      role: 'Full Stack Developer (free time)',
      org: 'Club Penguin Avalanche',
      bullets: [
        'Full Stack development on a multiplayer browser game with .NET/C#, Python (AsyncIO), Node.js, Next.js, React, PostgreSQL, Redis, Docker, TDD, Azure, AWS, and ActionScript.',
      ],
    },
    {
      period: 'Jan 2021 – Dec 2021',
      role: 'Intern',
      org: 'Tergo Tecnologia',
      bullets: [
        'First year at Tergo, starting in web development before taking on Full Stack projects.',
      ],
    },
  ],
  education: [
    {
      period: 'Jan 2025 – Jun 2027',
      role: 'B.S. in Software Engineering',
      org: 'Descomplica Faculdade Digital',
    },
    {
      period: 'Feb 2022 – Apr 2024',
      role: 'Associate Degree in Systems Analysis & Development',
      org: 'Descomplica Faculdade Digital',
    },
  ],
};

export const contentByLang: Record<Language, LocaleContent> = {
  en: enContent,
  pt: ptContent,
};
