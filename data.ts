
import { Metric, CaseStudy, TimelineEvent, StrategicExperience, AuthorityBadge, SkillCategory } from './types';

export const METRICS: Record<string, Metric[]> = {
  pt: [
    { label: 'Anos de Experiência', value: 10, suffix: '+' },
    { label: 'Projetos Estratégicos', value: 20, suffix: '+' },
    { label: 'Países de Atuação', value: 2, suffix: '' },
  ],
  en: [
    { label: 'Years of Experience', value: 10, suffix: '+' },
    { label: 'Strategic Projects', value: 20, suffix: '+' },
    { label: 'Countries of Operation', value: 2, suffix: '' },
  ]
};

export const TECHNICAL_SKILLS: Record<string, SkillCategory[]> = {
  pt: [
    {
      title: 'Business Intelligence & Dados',
      skills: ['Power BI (DAX, Power Query, Modelagem Dimensional)', 'Tableau', 'Looker', 'MicroStrategy', 'Data Warehouse', 'ETL', 'Integração de Dados', 'Análise Estatística', 'Gestão de KPIs']
    },
    {
      title: 'Linguagens, Banco de Dados & Cloud',
      skills: ['SQL (T-SQL, PostgreSQL)', 'SQL Server', 'MySQL', 'Oracle', 'Python (Pandas, Dash, SQLAlchemy, FastAPI)', 'Supabase', 'MongoDB', 'Microsoft Azure', 'APIs REST']
    },
    {
      title: 'Automação & Transformação Digital',
      skills: ['Power Automate', 'PowerApps', 'AppSheet', 'Bubble.io', 'Implementação de WMS', 'Winthor', 'Microsoft Dynamics']
    },
    {
      title: 'Gestão & Metodologias',
      skills: ['Scrum', 'Agile', 'Kanban', 'Gestão de Projetos', 'Stakeholders', 'Mapeamento de Processos', 'Excel Avançado', 'MS Project', 'Jira', 'Trello', 'Miro']
    },
    {
      title: 'Performance Financeira',
      skills: ['Planeamento Orçamental', 'Análise de Custos', 'Relatórios Gerenciais', 'Faturação', 'Compliance Fiscal (NF-e)', 'GAAP']
    }
  ],
  en: [
    {
      title: 'Business Intelligence & Data',
      skills: ['Power BI (DAX, Power Query, Dimensional Modeling)', 'Tableau', 'Looker', 'MicroStrategy', 'Data Warehouse', 'ETL', 'Data Integration', 'Statistical Analysis', 'KPI Management']
    },
    {
      title: 'Languages, Databases & Cloud',
      skills: ['SQL (T-SQL, PostgreSQL)', 'SQL Server', 'MySQL', 'Oracle', 'Python (Pandas, Dash, SQLAlchemy, FastAPI)', 'Supabase', 'MongoDB', 'Microsoft Azure', 'REST APIs']
    },
    {
      title: 'Automation & Digital Transformation',
      skills: ['Power Automate', 'PowerApps', 'AppSheet', 'Bubble.io', 'WMS Implementation', 'Winthor', 'Microsoft Dynamics']
    },
    {
      title: 'Management & Methodologies',
      skills: ['Scrum', 'Agile', 'Kanban', 'Project Management', 'Stakeholders', 'Process Mapping', 'Advanced Excel', 'MS Project', 'Jira', 'Trello', 'Miro']
    },
    {
      title: 'Financial Performance',
      skills: ['Budget Planning', 'Cost Analysis', 'Management Reporting', 'Invoicing', 'Tax Compliance', 'GAAP']
    }
  ]
};

export const DASHBOARD_DATA = [
  { month: 'Jan', revenue: 45000, costs: 32000, margin: 13000 },
  { month: 'Fev', revenue: 52000, costs: 31000, margin: 21000 },
  { month: 'Mar', revenue: 48000, costs: 34000, margin: 14000 },
  { month: 'Abr', revenue: 61000, costs: 35000, margin: 26000 },
  { month: 'Mai', revenue: 59000, costs: 33000, margin: 26000 },
  { month: 'Jun', revenue: 68000, costs: 36000, margin: 32000 },
];

export const CASE_STUDIES: Record<string, CaseStudy[]> = {
  pt: [
    {
      id: 'spms-bi',
      company: 'SPMS, EPE (Portugal)',
      title: 'Ecossistema de BI para Saúde Pública',
      context: 'Gestão de dados críticos para o setor público português.',
      challenge: 'Fragmentação de indicadores e latência na tomada de decisão governamental.',
      solution: 'Implementação de arquitetura de dados unificada e dashboards de alta performance.',
      impact: 'Redução de 60% no tempo de extração de relatórios e maior transparência estratégica.',
      tags: ['Power BI', 'SQL Server', 'Azure']
    },
    {
      id: 'abreu-data',
      company: 'Abreu Data Systems',
      title: 'Consultoria CTO as a Service',
      context: 'Liderança tecnológica para empresas em crescimento.',
      challenge: 'Falta de visão estratégica sobre a infraestrutura de dados e processos manuais.',
      solution: 'Estruturação de departamentos de dados e automação end-to-end de processos financeiros.',
      impact: 'Escalabilidade operacional e redução de 30% em custos fixos de tecnologia.',
      tags: ['Python', 'Cloud Arch', 'Strategy']
    }
  ],
  en: [
    {
      id: 'spms-bi',
      company: 'SPMS, EPE (Portugal)',
      title: 'Public Health BI Ecosystem',
      context: 'Critical data management for the Portuguese public sector.',
      challenge: 'Indicator fragmentation and latency in government decision-making.',
      solution: 'Implementation of unified data architecture and high-performance dashboards.',
      impact: '60% reduction in report extraction time and increased strategic transparency.',
      tags: ['Power BI', 'SQL Server', 'Azure']
    },
    {
      id: 'abreu-data',
      company: 'Abreu Data Systems',
      title: 'CTO as a Service Consultancy',
      context: 'Tech leadership for scaling companies.',
      challenge: 'Lack of strategic vision on data infrastructure and manual processes.',
      solution: 'Structuring data departments and end-to-end financial process automation.',
      impact: 'Operational scalability and 30% reduction in fixed technology costs.',
      tags: ['Python', 'Cloud Arch', 'Strategy']
    }
  ]
};

export const TIMELINE: Record<string, TimelineEvent[]> = {
  pt: [
    { year: '2012', title: 'Infraestrutura e Suporte', description: 'Início da carreira técnica com foco em robustez de sistemas.' },
    { year: '2015', title: 'Sistemas ERP e WMS', company: 'Friovix', description: 'Especialização em processos logísticos e operacionais complexos.' },
    { year: '2019', title: 'Gestão Financeira Estratégica', description: 'Transição para a controladoria e visão executiva de negócios.' },
    { year: '2022', title: 'Fundador & CTO', company: 'Abreu Data Systems', description: 'Liderança estratégica e consultoria de transformação digital.' },
    { year: '2023-2025', title: 'Gestão de Projetos & BI', company: 'SPMS, EPE', description: 'Projetos internacionais no setor público de saúde.' }
  ],
  en: [
    { year: '2012', title: 'Infrastructure & Support', description: 'Early career focus on system robustness and reliability.' },
    { year: '2015', title: 'ERP & WMS Systems', company: 'Friovix', description: 'Specialization in complex logistics and operational processes.' },
    { year: '2019', title: 'Strategic Financial Mgmt', description: 'Transition to controllership and executive business vision.' },
    { year: '2022', title: 'Founder & CTO', company: 'Abreu Data Systems', description: 'Strategic leadership and digital transformation consultancy.' },
    { year: '2023-2025', title: 'Project Mgmt & BI', company: 'SPMS, EPE', description: 'International projects in the public health sector.' }
  ]
};

export const EXPERIENCE: Record<string, StrategicExperience[]> = {
  pt: [
    {
      company: 'SPMS, EPE – Lisboa, Portugal',
      location: 'Lisboa, Portugal',
      role: 'Gestor de Projetos / Consultant',
      period: 'Jul 2023 – Mar 2025',
      bullets: [
        'Liderança estratégica de BI focada em saúde pública internacional.',
        'Desenvolvimento de modelos de dados escaláveis para suporte à decisão ministerial.',
        'Redução de silos de dados através da integração de sistemas legados.',
        'Gestão de stakeholders C-Level e alinhamento técnico-negócio.'
      ]
    },
    {
      company: 'Abreu Data Systems',
      location: 'Remote',
      role: 'Founder & CTO',
      period: '2022 – Presente',
      bullets: [
        'Desenvolvimento de arquitetura de dados para empresas de médio porte.',
        'Implementação de pipelines de automação que reduziram o erro humano em 90%.',
        'Consultoria em transformação digital e adoção de IA generativa.'
      ]
    },
    {
      company: 'Friovix Comércio – Brasil',
      location: 'Serra, Brasil',
      role: 'Analista de Sistemas e Negócios',
      period: '2015 – 2018',
      bullets: [
        'Implementação de ERP Winthor e otimização de fluxos operacionais.',
        'Criação de dashboards de performance comercial em tempo real.',
        'Liderança técnica na migração para infraestrutura em nuvem.'
      ]
    }
  ],
  en: [
    {
      company: 'SPMS, EPE – Lisbon, Portugal',
      location: 'Lisbon, Portugal',
      role: 'Project Manager / Consultant',
      period: 'Jul 2023 – Mar 2025',
      bullets: [
        'Strategic BI leadership focused on international public health.',
        'Development of scalable data models for ministerial decision support.',
        'Data silo reduction through legacy system integration.',
        'C-Level stakeholder management and technical-business alignment.'
      ]
    },
    {
      company: 'Abreu Data Systems',
      location: 'Remote',
      role: 'Founder & CTO',
      period: '2022 – Present',
      bullets: [
        'Data architecture development for mid-market companies.',
        'Implementation of automation pipelines reducing human error by 90%.',
        'Digital transformation consultancy and generative AI adoption.'
      ]
    }
  ]
};

export const EDUCATION: Record<string, AuthorityBadge[]> = {
  pt: [
    { title: 'MBA em Controladoria Empresarial', issuer: 'Universidade Estácio de Sá' },
    { title: 'Licenciatura em Gestão Financeira', issuer: 'Universidade Estácio de Sá' },
    { title: 'Técnico em Informática', issuer: 'Guia Informática' }
  ],
  en: [
    { title: 'MBA in Corporate Controllership', issuer: 'Estácio de Sá University' },
    { title: 'Bachelor in Financial Management', issuer: 'Estácio de Sá University' },
    { title: 'IT Technician', issuer: 'Guia Informática' }
  ]
};

export const BADGES: Record<string, AuthorityBadge[]> = {
  pt: [
    { title: 'Power BI Analyst', issuer: 'Microsoft' },
    { title: 'SQL Database Specialist', issuer: 'Microsoft' },
    { title: 'Python Data Analytics', issuer: 'DataCamp' },
    { title: 'Engenharia de Dados com Python', issuer: 'DataCamp' },
    { title: 'Fundamentos de Inteligência Artificial', issuer: 'IBM' },
    { title: 'Excel e Power BI Dashboards', issuer: 'Microsoft' },
    { title: 'Scrum Master Certification', issuer: 'Scrum Alliance' }
  ],
  en: [
    { title: 'Power BI Analyst', issuer: 'Microsoft' },
    { title: 'SQL Database Specialist', issuer: 'Microsoft' },
    { title: 'Python Data Analytics', issuer: 'DataCamp' },
    { title: 'Data Engineering with Python', issuer: 'DataCamp' },
    { title: 'AI Fundamentals', issuer: 'IBM' },
    { title: 'Excel & Power BI Dashboards', issuer: 'Microsoft' },
    { title: 'Scrum Master Certification', issuer: 'Scrum Alliance' }
  ]
};
