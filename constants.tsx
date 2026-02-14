
import { 
  BarChart3, 
  Settings, 
  Code2,
  Cpu,
  LineChart,
  Award
} from 'lucide-react';
import { Project, Experience, SkillCategory, Education, Certification } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Dashboard Financeiro Executivo',
    description: 'Modelagem dimensional, KPIs financeiros, análise orçamental e visualização executiva para alta gestão.',
    technologies: ['Power BI', 'DAX', 'SQL'],
    icon: 'BarChart3'
  },
  {
    id: '2',
    title: 'Automação de Processos Empresariais',
    description: 'Automação de fluxo de abravação financeira e integração entre sistemas via Power Platform.',
    technologies: ['Power Automate', 'SQL', 'APIs'],
    icon: 'Settings'
  },
  {
    id: '3',
    title: 'API de Indicadores com Python',
    description: 'API REST para exposição de indicadores financeiros com autenticação e retorno JSON em tempo real.',
    technologies: ['FastAPI', 'PostgreSQL', 'Azure'],
    icon: 'Code2'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'Power BI Analyst', issuer: '' },
  { title: 'SQL Database Specialist', issuer: '' },
  { title: 'Python Data Analytics', issuer: '' },
  { title: 'Engenharia de Dados com Python', issuer: '' },
  { title: 'Fundamentos de Inteligência Artificial', issuer: '' },
  { title: 'Excel e Power BI Dashboards', issuer: '' },
  { title: 'Scrum Master Certification', issuer: '' }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'SPMS, EPE – Lisboa, Portugal',
    role: 'Gestor de Projetos',
    period: 'Jul 2023 – Mar 2025',
    description: [
      'Liderança de projetos tecnológicos com foco em Business Intelligence e transformação digital.',
      'Coordenação de equipas multidisciplinares garantindo cumprimento de escopo, prazos e qualidade.',
      'Implementação de soluções de BI para suporte à decisão estratégica.',
      'Gestão de stakeholders e alinhamento entre áreas técnicas e de negócio.',
      'Aplicação de metodologias ágeis (Scrum e Kanban).'
    ]
  },
  {
    company: 'SPMS, EPE – Lisboa, Portugal',
    role: 'Controller Financeiro',
    period: 'Abr 2023 – Jul 2023',
    description: [
      'Elaboração de relatórios financeiros e análises de desempenho orçamental.',
      'Monitorização de custos e controlo da execução orçamental.',
      'Apoio à tomada de decisão com base em indicadores financeiros e operacionais.',
      'Desenvolvimento de análises comparativas e projeções financeiras.'
    ]
  },
  {
    company: 'Pretexto Predileto Unipessoal LDA – Lisboa, Portugal',
    role: 'Diretor Financeiro & Administrativo',
    period: 'Jun 2021 – Jan 2022',
    description: [
      'Gestão financeira e administrativa da organização.',
      'Planeamento orçamental e controlo de fluxo de caixa.',
      'Implementação de melhorias estruturais em processos internos.',
      'Desenvolvimento de relatórios estratégicos para suporte à direção.'
    ]
  },
  {
    company: 'Pretexto Predileto Unipessoal LDA – Lisboa, Portugal',
    role: 'Gerente Financeiro',
    period: 'Ago 2023 – Dez 2023',
    description: [
      'Estruturação de relatórios gerenciais e definição de KPIs.',
      'Otimização de processos de faturação e controlo financeiro.',
      'Apoio à gestão executiva na análise de desempenho organizacional.'
    ]
  },
  {
    company: 'Winteko & Markets Unipessoal LDA – Lisboa, Portugal',
    role: 'Financial Manager',
    period: 'Dez 2019 – Fev 2022',
    description: [
      'Gestão financeira completa: orçamento, custos, faturação e reporting.',
      'Implementação de sistemas de controlo interno e melhoria de governança.',
      'Análise de viabilidade económica e suporte estratégico à direção.',
      'Monitorização de desempenho financeiro e otimização de resultados.'
    ]
  },
  {
    company: 'Friovix Comércio de Refrigeração – Serra, ES, Brasil',
    role: 'Analista de Sistemas e Negócios',
    period: 'Abr 2015 – Set 2018',
    description: [
      'Implementação e suporte ao ERP Winthor.',
      'Integração entre sistemas e melhoria de processos operacionais.',
      'Desenvolvimento de relatórios analíticos para áreas comercial e financeira.',
      'Levantamento de requisitos e suporte à transformação digital.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Business Intelligence & Dados',
    skills: ['Power BI (DAX, PQ)', 'Tableau', 'Looker', 'MicroStrategy', 'Data Warehouse', 'ETL', 'Análise Estatística', 'KPI Management']
  },
  {
    title: 'Tech, DB & Cloud',
    skills: ['SQL (PostgreSQL, T-SQL)', 'SQL Server', 'MySQL', 'Oracle', 'Python (Pandas, FastAPI)', 'Supabase', 'Azure', 'APIs REST']
  },
  {
    title: 'Automação & Digital',
    skills: ['Power Automate', 'PowerApps', 'AppSheet', 'Bubble.io', 'WMS Implementation', 'Dynamics 365']
  },
  {
    title: 'Gestão & Agilidade',
    skills: ['Scrum', 'Agile', 'Kanban', 'Stakeholder Mgmt', 'Project Management', 'Jira', 'MS Project', 'Miro']
  },
  {
    title: 'Performance Financeira',
    skills: ['Budgeting', 'Análise de Custos', 'Relatórios Gerenciais', 'Faturação', 'Compliance Fiscal']
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: 'MBA em Controladoria Empresarial',
    institution: 'Estácio de Sá'
  },
  {
    degree: 'Licenciatura em Gestão Financeira',
    institution: 'Estácio de Sá'
  }
];

export const ABOUT_CARDS = [
  { icon: Award, title: 'Expert BI', description: 'Transformação de dados' },
  { icon: LineChart, title: 'Financeiro', description: 'Visão de controladoria' },
  { icon: Cpu, title: 'Automação', description: 'Eficiência de processos' },
  { icon: Settings, title: 'Gestão', description: 'Metodologias ágeis' }
];
