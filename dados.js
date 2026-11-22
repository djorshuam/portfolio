/* Conteúdo do site (fonte: curriculo-base.md). Usado por index.html e curriculo.html. */
var EXPERIENCIA = [
  {
    cargo: 'Analista de Dados Sênior', empresa: 'Hapvida', inicio: '2025-07', fim: 'atual', quando: 'jul/2025 até hoje',
    bullets: [
      'Projetos e Transformação (mar/2026 até hoje): especialista de BI e dados num time de 4, elo entre vários times da diretoria. Recebo as demandas, alinho expectativas com os solicitantes e conduzo cerca de 3 entregas em paralelo no Azure DevOps, com apoio de IA (Claude Code).',
      'Projetos e Transformação: o carro-chefe é o cockpit de gestão hospitalar em Power BI; também o classificador com RAG, o painel de gestão comercial e a plataforma interna de publicação de páginas (veja Projetos). Proponho e fomento aplicações internas junto à equipe.',
      'Governança de TI (jan a mar/2026): painéis em Power BI, automações com n8n, bot de WhatsApp e uma aplicação em Node que extraía dados de planilha no SharePoint e montava apresentação.',
      'Gerência de Riscos, Melhoria Contínua (jul/2025 a jan/2026): 5 robôs de extração em Python, em Linux e Docker, com disponibilidade 24h (desativados com a dissolução do time em jan/2026), SQL avançado (CTEs, window functions) no Data Lake e dashboards no Power BI Service (DAX, Power Query).',
      'Gerência de Riscos: modelo de Machine Learning para predição de respostas a NIPs da ANS, aplicação Streamlit, relatórios de Supply Chain e envio de relatórios por WhatsApp; ETL em Python e Power Automate integrando Salesforce, Azure DevOps e Pentaho.',
      'Em todas as fases: mapeamento AS-IS e TO-BE em BPMN no Camunda, com reuniões com várias áreas, em ambiente regulado pela ANS (LGPD). Até jan/2026 coordenei analistas de forma indireta.'
    ],
    tags: ['SQL', 'Data Lake Oracle', 'Power BI', 'Python', 'Docker', 'Linux', 'Machine Learning', 'Camunda']
  },
  {
    cargo: 'Analista de Processos Pleno', empresa: 'Esmaltec S.A.', inicio: '2022-12', fim: '2025-06', quando: 'dez/2022 a jun/2025',
    bullets: [
      'Análise de processos de estamparia de linha branca, aumentando a produtividade pela análise de carga de máquinas.',
      'Mapeamento de processos em BPMN no Bizagi.',
      'Acompanhamento de novos produtos e padronização de métodos de inspeção e controle de qualidade.',
      'Oracle EBS, Power BI, Power Query, VBA e Excel avançado para embasar decisões de negócio.',
      'Planos de ação de melhoria contínua para a fábrica.'
    ],
    tags: ['Power BI', 'Oracle EBS', 'VBA', 'Excel', 'Bizagi', 'BPMN']
  },
  {
    cargo: 'Desenhista Técnico Mecânico', empresa: '4M Engenharia', inicio: '2019-10', fim: '2022-12', quando: 'out/2019 a dez/2022',
    bullets: [
      'Entrei como estagiário e fui efetivado em fev/2020.',
      'Desde a efetivação, liderança técnica de cerca de 19 pessoas (3 desenhistas, 6 da montagem e 10 de obra, incluindo serralheiros e terceirizados): repassava as informações técnicas, explicava as demandas e organizava as rotas de saída e a montagem.',
      'Gestão de ponta a ponta de projetos de centrais de GLP conforme a NBR 13523: documentação, escopo, cronograma e recursos.',
      'Acompanhamento de obras e fabricação de estruturas metálicas, identificando desvios de prazo.',
      'Implantação de quadros no Trello e planilhas de controle para organizar os projetos.'
    ],
    tags: ['Liderança técnica', 'NBR 13523', 'Gestão de projetos', 'Trello']
  }
];

var PROJETOS = [
  {
    nome: 'Painel de gestão comercial do piloto da diretoria', tipo: 'corporativo', status: 'em distribuição', destaque: true,
    resumo: 'Construí do zero, a partir de um HTML único de ~26 mil linhas com todos os dados embutidos em JavaScript, uma aplicação self-hosted com backend e banco. Depois entreguei a manutenção a dois colegas.',
    bullets: [
      'Cada estrutura embutida virou tabela relacional, com migrações SQL versionadas e testadas em homologação.',
      'JWT e bcrypt com papéis (RBAC), SSO Microsoft Entra ID e levantamento LGPD documentado.',
      'Spec-Driven Development: 54 features especificadas antes do código. Sou o principal contribuidor (155 de 462 commits) num time de 5.'
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'MinIO', 'Docker Compose', 'Entra ID']
  },
  {
    nome: 'Classificador de relatos de clientes com RAG', tipo: 'corporativo', status: 'pronto e testado', destaque: true,
    resumo: 'Classifica relatos de SAC, NIP (ANS) e Concierge numa taxonomia fechada: tipo, motivo, área e criticidade.',
    bullets: [
      'Cascata híbrida: regra, cache, vizinhos/ML, LLM local e, por último, Claude.',
      'RAG com exemplos e auditoria em PostgreSQL com pgvector, testes com Vitest.',
      'Claude Code CLI em modo headless chamado pelo backend. A resposta do modelo é tratada como dado não confiável e validada contra a taxonomia.'
    ],
    stack: ['Node.js', 'React 19', 'TypeScript', 'pgvector', 'Zod', 'Vitest']
  },
  {
    nome: 'Cockpit de gestão hospitalar em Power BI', tipo: 'corporativo', status: 'em produção', destaque: true,
    resumo: 'Projeto Power BI no formato PBIP/TMDL versionado em Git, com deploy automatizado. Sou o 2º maior contribuidor (~224 commits) num time de 4.',
    bullets: [
      '5 workflows de GitHub Actions: deploy para Microsoft Fabric/Power BI via fabric-cicd com Service Principal e checagem diária de divergência.',
      '9 agentes e 5 skills de Claude Code versionados, mais um hook que bloqueia edição de .env.',
      'MCP oficial do Power BI e scripts Python de lint, inventário de indicadores e fichas técnicas.'
    ],
    stack: ['Power BI', 'PBIP/TMDL', 'GitHub Actions', 'Claude Code', 'Python']
  },
  {
    nome: 'Portal de indicadores de emergências', tipo: 'corporativo', status: 'em produção',
    resumo: 'SPA em React iniciada com o Lovable e evoluída por mim. Levei o backend para Supabase self-hosted em Docker e migrei o banco (~767 MB, 234 tabelas validadas).',
    stack: ['React 18', 'TypeScript', 'Supabase', 'Kong', 'PostgreSQL']
  },
  {
    nome: 'Stack de automação e portal de aplicações', tipo: 'corporativo', status: 'em produção',
    resumo: 'Automação orquestrada por n8n com Redis, FastAPI, bots de WhatsApp e LLM local, e um reverse proxy nginx que publica as aplicações internas num só domínio.',
    stack: ['n8n', 'Redis', 'FastAPI', 'Ollama', 'nginx']
  },
  {
    nome: 'Plataforma de publicação de páginas HTML', tipo: 'corporativo', status: 'entregue',
    resumo: 'Criada com Claude Code: site estático em NGINX com painel de arquivos em Docker, para os times publicarem páginas pelo navegador, sem SSH nem pipeline. Pasta por time, login Microsoft, aprovação de publicação, backup diário e testes E2E.',
    stack: ['NGINX', 'Docker', 'Entra ID', 'Playwright']
  },
  {
    nome: 'Congrega App', tipo: 'pessoal', status: 'em produção',
    resumo: 'Plataforma multi-tenant de gestão de ministérios, com arquitetura em ADRs e Row-Level Security sem nenhum alerta nos advisors do Supabase.',
    stack: ['Next.js', 'Supabase', 'RLS', 'Vercel'],
    links: [{ t: 'Ver site', u: 'https://congrega-app-chi.vercel.app' }]
  },
  {
    nome: 'Carga Máquina', tipo: 'pessoal', status: 'código aberto',
    resumo: 'Planejamento de carga, apontamento e OEE para injetoras de plástico: Gantt semanal, KPIs de ocupação e apontamentos por turno.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Docker'],
    links: [{ t: 'Ver demo', u: 'https://carga-maquina-roan.vercel.app' }, { t: 'Código', u: 'https://github.com/djorshuam/carga_maquina' }]
  },
  {
    nome: 'Servidor MCP para Power BI', tipo: 'pessoal', status: 'código aberto',
    resumo: 'Plugin do Claude Code em Python que lista tabelas e medidas do Power BI Desktop e executa consultas DAX, tudo local.',
    stack: ['Python', 'MCP', 'DAX'],
    links: [{ t: 'Código', u: 'https://github.com/djorshuam/claude-mcp-powerbi' }]
  },
  {
    nome: 'Extratores de dados agendados', tipo: 'pessoal', status: 'código aberto',
    resumo: 'Extração e sincronização recorrente em Python com Power BI, Pentaho, Salesforce, Azure DevOps e Oracle Data Lake.',
    stack: ['Python', 'oracledb', 'Streamlit'],
    links: [{ t: 'Código', u: 'https://github.com/djorshuam/hermes_ans_extractor' }]
  },
  {
    nome: 'Stacks Docker de infraestrutura', tipo: 'pessoal', status: 'uso pessoal',
    resumo: 'VPN SSL em container como base de rede para automações com Playwright, e um gateway de IA com gerador de vídeos numa VM na Oracle Cloud.',
    stack: ['Docker Compose', 'Playwright', 'Oracle Cloud']
  }
];

var SKILLS = {
  'Bancos e dados': ['SQL avançado', 'CTEs e window functions', 'Oracle DB', 'PostgreSQL', 'pgvector', 'Data Lake', 'DBeaver', 'Modelagem relacional e dimensional'],
  'BI': ['Power BI Service', 'DAX', 'Power Query', 'PBIP/TMDL', 'Excel avançado'],
  'ETL e integração': ['Python', 'Power Automate', 'Pentaho', 'APIs REST', 'Salesforce API', 'Azure DevOps API', 'n8n'],
  'Web e backend': ['TypeScript', 'Next.js', 'React', 'Node.js/Express', 'FastAPI', 'Prisma', 'Supabase', 'JWT/RBAC', 'Entra ID (SSO)'],
  'DevOps': ['Docker e Compose', 'Linux', 'Git/GitHub', 'GitHub Actions', 'nginx', 'MinIO', 'Vercel', 'Oracle Cloud'],
  'IA e ML': ['Machine Learning aplicado', 'RAG', 'LLMs', 'Claude Code (agentes, skills, hooks)', 'Servidores MCP', 'Ollama'],
  'Processos e governança': ['BPMN (Bizagi, Camunda)', 'Melhoria contínua', 'Specs, ADRs e SDD', 'LGPD', 'Normas ANS', 'Row-Level Security']
};

var FORMACAO = {
  'Formação': [
    { curso: 'MBA em Gestão Analítica com BI e Big Data', inst: 'Unifor', periodo: 'out/2023 a jul/2025' },
    { curso: 'Bacharelado em Engenharia Mecânica', inst: 'Unifor', periodo: 'fev/2015 a jun/2020' }
  ],
  'Docência': [
    { curso: 'Monitor de Algoritmos e Programação', inst: 'Unifor', periodo: '2017' },
    { curso: 'Monitor de Termodinâmica', inst: 'Unifor', periodo: '2018' }
  ],
  'Cursos': [
    { curso: 'Arduino Avançado', inst: 'Alura (20h) e CEPEP (120h)', periodo: '' },
    { curso: 'Excel Avançado', inst: 'Alura (25h)', periodo: '' }
  ]
};
