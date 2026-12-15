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

export const groupMaps: Record<ProjectGroup, GroupMap> = {
  Ploomes: {
    group: 'Ploomes',
    viewW: 860,
    viewH: 480,
    nodes: [
      {
        id: 'permissions',
        title: 'Permissões',
        stack: 'Modo Shadow · Ativação gradual',
        summary: 'Validação paralela das regras de acesso antes de virar a chave no serviço de relatórios.',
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
        summary: 'APIs de comunicação com serviços do core, otimização de réplicas (30 → 5) e desacoplamento.',
        x: 320,
        y: 164,
        w: 230,
        h: 100,
      },
      {
        id: 'databases',
        title: 'Banco de dados',
        stack: 'SQL Server',
        summary: 'Leitura e escrita de grandes volumes na importação, exportação e consultas de relatórios.',
        x: 622,
        y: 164,
        w: 210,
        h: 100,
      },
      {
        id: 'workers',
        title: 'Workers & Paralelismo',
        stack: 'Paralelismo controlado · Concorrência',
        summary: 'Processamento paralelo no importador, contenção de picos horários no exportador e correção de memória.',
        x: 320,
        y: 300,
        w: 230,
        h: 100,
      },
      {
        id: 'cloud',
        title: 'Infraestrutura & CI/CD',
        stack: 'Kubernetes · Redução de instâncias · Pipelines da squad',
        summary: 'Padronização de build e deploy de todos os projetos da squad e redução de custo operacional.',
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
        summary: 'Pontuação automática por leitura de QR Code e placar atualizado instantaneamente via SignalR.',
        x: 320,
        y: 34,
        w: 245,
        h: 96,
      },
      {
        id: 'web',
        title: 'Front-end Web',
        stack: 'Angular · TypeScript',
        summary: 'Interfaces interativas para o ContaResponsa e para os sistemas de consulta da Credilink.',
        x: 28,
        y: 192,
        w: 235,
        h: 104,
      },
      {
        id: 'apis',
        title: 'APIs & Back-end',
        stack: '.NET · Express · NestJS',
        summary: 'Serviços back-end integrando as telas em Angular com regras de negócio e bases de consulta.',
        x: 320,
        y: 192,
        w: 245,
        h: 104,
      },
      {
        id: 'oracle',
        title: 'Banco de dados & Credilink',
        stack: 'Oracle · Confirme 3.0 · Deep Checking',
        summary: 'Consultas cadastrais rápidas e verificações aprofundadas de dados sobre bases Oracle para a Credilink.',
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
};

export const projects: Project[] = [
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
];

export const capabilities = [
  {
    title: 'Back-end e alto volume',
    practice: 'APIs em C#/.NET e Node.js, bancos SQL Server, Oracle e PostgreSQL, paralelismo controlado, controle de concorrência para picos e investigação de memória.',
    tech: 'C# · .NET · SQL Server · Oracle · PostgreSQL · Node.js · Express · NestJS',
    link: 'Ver no Exportador',
    project: 'ploomes-exportador',
  },
  {
    title: 'Front-end e tempo real',
    practice: 'Telas e painéis administrativos em Angular, React e Next.js, com integração limpa às APIs e atualização ao vivo via SignalR.',
    tech: 'Angular · React · Next.js · TypeScript · SignalR',
    link: 'Ver no ContaResponsa',
    project: 'tergo-contaresponsa',
  },
  {
    title: 'CI/CD e infraestrutura',
    practice: 'Padronização de pipelines de build e deploy, containers com Docker e Kubernetes, nuvem (Azure e AWS) e migrações em modo Shadow.',
    tech: 'CI/CD · Kubernetes · Docker · Azure · AWS · TDD',
    link: 'Ver em Relatórios',
    project: 'ploomes-relatorios',
  },
];

export const experience = [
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
];

export const education = [
  { period: 'jan 2025 – jun 2027', role: 'Bacharelado em Engenharia de Software', org: 'Descomplica Faculdade Digital' },
  { period: 'fev 2022 – abr 2024', role: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', org: 'Descomplica Faculdade Digital' },
];
