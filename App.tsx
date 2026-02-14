import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  Menu, X, Linkedin, Mail, ChevronRight, Globe,
  TrendingUp, Award, Layers, Target, Clock,
  CheckCircle2, ArrowRight, Download, BarChart3,
  Cpu, Building2, GraduationCap, Server, Settings2,
  Briefcase, Activity, Database
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart as RechartsAreaChart,
} from "recharts";

import { Language } from "./types";
import {
  METRICS,
  CASE_STUDIES,
  TIMELINE,
  EXPERIENCE,
  BADGES,
  EDUCATION,
  TECHNICAL_SKILLS,
  DASHBOARD_DATA,
} from "./data";

// --- i18n Dictionary ---
const translations = {
  pt: {
    heroTitle: "Estratégia, Dados e Execução Digital",
    heroSub:
      "+10 anos liderando tecnologia e finanças em Portugal e Brasil, estruturando soluções orientadas a dados com foco em eficiência, governança e geração de valor.",
    viewProjects: "Ver Projetos Estratégicos",
    impactTitle: "Impacto Global Gerado",
    caseTitle: "Projetos Estratégicos & Cases",
    timelineTitle: "Evolução de Carreira",
    valueTitle: "Como Gero Valor para Organizações",
    valuePoints: [
      {
        t: "Decisões Estratégicas",
        d: "Estruturo ecossistemas de dados para clareza C-Level.",
      },
      {
        t: "Eficiência Máxima",
        d: "Automatizo processos críticos para reduzir OPEX.",
      },
      {
        t: "Integração Tech-Fin",
        d: "Unifico infraestrutura tecnológica com metas financeiras.",
      },
      {
        t: "Vantagem Competitiva",
        d: "Transformo informação bruta em ativos de inteligência.",
      },
    ],
    ctaTitle: "Disponível para Projetos Estratégicos e Liderança Executiva",
    ctaRoles:
      "Atuando como: CTO | Data Strategist | Liderança de BI | Digital Advisor",
    contactBtn: "Vamos Conversar",
    eduTitle: "Formação Acadêmica",
    certTitle: "Certificações Técnicas",
    skillsTitle: "Competências Técnicas",
    dashboardTitle: "Visão Executiva (Demonstração)",
    dashboardSub:
      "Simulação de métricas financeiras integradas via ecossistema de dados.",
    revenue: "Receita",
    costs: "Custos",
    margin: "Margem",
  },
  en: {
    heroTitle: "Strategy, Data & Digital Execution",
    heroSub:
      "10+ years leading technology and finance across Portugal and Brazil, structuring data-driven solutions focused on efficiency, governance, and value creation.",
    viewProjects: "Strategic Projects",
    impactTitle: "Global Impact Generated",
    caseTitle: "Strategic Projects & Cases",
    timelineTitle: "Career Evolution",
    valueTitle: "How I Deliver Value to Organizations",
    valuePoints: [
      {
        t: "Strategic Decisions",
        d: "I build data ecosystems for C-Level clarity.",
      },
      {
        t: "Maximum Efficiency",
        d: "I automate critical processes to reduce OPEX.",
      },
      {
        t: "Tech-Fin Integration",
        d: "I unify tech infrastructure with financial goals.",
      },
      { t: "Competitive Edge", d: "I turn raw data into intelligence assets." },
    ],
    ctaTitle: "Available for Strategic Projects & Executive Leadership",
    ctaRoles: "Roles: CTO | Data Strategist | BI Lead | Digital Advisor",
    contactBtn: "Let's Talk",
    eduTitle: "Academic Education",
    certTitle: "Technical Certifications",
    skillsTitle: "Technical Competencies",
    dashboardTitle: "Executive Insights (Demo)",
    dashboardSub:
      "Simulation of integrated financial metrics via data ecosystem.",
    revenue: "Revenue",
    costs: "Costs",
    margin: "Margin",
  },
};

// --- Components ---

const CountUp: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / value));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= value) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const SectionHeader: React.FC<{
  title: string;
  center?: boolean;
  subtitle?: string;
}> = ({ title, center, subtitle }) => (
  <div className={`mb-16 ${center ? "text-center" : ""}`}>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
    >
      {title}
    </motion.h2>
    <div
      className={`h-1.5 w-24 bg-blue-600 rounded-full mb-4 ${center ? "mx-auto" : ""}`}
    />
    {subtitle && (
      <p className="text-gray-400 font-medium max-w-2xl mx-auto">{subtitle}</p>
    )}
  </div>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>("pt");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const getSkillIcon = (title: string) => {
    if (title.includes('Intelligence') || title.includes('BI') || title.includes('Dados')) return <BarChart3 className="text-blue-500" />;
    if (title.includes('Linguagens') || title.includes('Database') || title.includes('Languages') || title.includes('DB') || title.includes('Cloud')) return <Database className="text-blue-500" />;
    if (title.includes('Automação') || title.includes('Digital') || title.includes('Automation')) return <Settings2 className="text-blue-500" />;
    if (title.includes('Gestão') || title.includes('Agilidade') || title.includes('Management') || title.includes('Methodologies')) return <Briefcase className="text-blue-500" />;
    if (title.includes('Performance') || title.includes('Financeira') || title.includes('Financial')) return <Activity className="text-blue-500" />;
    return <Layers className="text-blue-500" />;
  };

  const WHATSAPP_LINK = "https://wa.me/351926860438";
  const EMAIL_ADDRESS = "nicolas.abreu@abreudatasystems.com";

  return (
    <div className="bg-[#050505] text-white selection:bg-blue-500/30">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tighter group">
            <span>
              Nicolas <span className="text-blue-500">Abreu</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
              <button
                onClick={() => setLang("pt")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === "pt" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
              >
                PT
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === "en" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
              >
                EN
              </button>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-all"
            >
              {t.contactBtn}
            </a>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section - Ultra Minimalist Centered */}
      <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-xs font-bold mb-8 uppercase tracking-widest">
              <Globe size={14} /> International Expertise
            </span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
              {t.heroTitle}
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium">
              {t.heroSub}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-24 px-6 border-y border-white/5 bg-[#080808]">
        <div className="container mx-auto max-w-6xl">
          <SectionHeader title={t.impactTitle} center />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {METRICS[lang].map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-10 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all group"
              >
                <div className="text-6xl md:text-7xl font-black text-blue-500 mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                  <CountUp value={m.value} suffix={m.suffix} />
                </div>
                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs group-hover:text-gray-300 transition-colors">
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Dashboard Demo */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <SectionHeader
            title={t.dashboardTitle}
            subtitle={t.dashboardSub}
            center
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass p-8 md:p-12 rounded-[40px] border-white/5 overflow-hidden shadow-2xl"
          >
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="p-6 rounded-3xl bg-blue-600/5 border border-blue-600/10">
                <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
                  {t.revenue}
                </p>
                <p className="text-3xl font-black text-white">€333,000</p>
                <span className="text-green-500 text-xs font-bold">
                  +12.5% vs Last Period
                </span>
              </div>
              <div className="p-6 rounded-3xl bg-red-600/5 border border-red-600/10">
                <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
                  {t.costs}
                </p>
                <p className="text-3xl font-black text-white">€201,000</p>
                <span className="text-gray-500 text-xs font-bold">
                  Controlled Efficiency
                </span>
              </div>
              <div className="p-6 rounded-3xl bg-green-600/5 border border-green-600/10">
                <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
                  {t.margin}
                </p>
                <p className="text-3xl font-black text-white">€132,000</p>
                <span className="text-green-500 text-xs font-bold">
                  +18.2% Growth
                </span>
              </div>
            </div>

            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsAreaChart data={DASHBOARD_DATA}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorMargin"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.05)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#666"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis
                    stroke="#666"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `€${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f111a",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                    itemStyle={{ fontWeight: "bold" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name={t.revenue}
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorRev)"
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    dataKey="margin"
                    name={t.margin}
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorMargin)"
                    strokeWidth={3}
                  />
                </RechartsAreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technical Competencies Section */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="container mx-auto">
          <SectionHeader title={t.skillsTitle} center />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TECHNICAL_SKILLS[lang].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 rounded-[40px] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all flex flex-col h-full shadow-lg"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 rounded-2xl bg-blue-600/10">
                    {getSkillIcon(category.title)}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs font-medium text-gray-400 hover:text-white hover:bg-blue-600/20 hover:border-blue-500/40 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="projects" className="py-32 px-6">
        <div className="container mx-auto">
          <SectionHeader title={t.caseTitle} />
          <div className="grid lg:grid-cols-2 gap-12">
            {CASE_STUDIES[lang].map((caseItem) => (
              <motion.div
                key={caseItem.id}
                whileHover={{ y: -10 }}
                className="group p-10 rounded-[40px] bg-[#0f0f0f] border border-white/5 hover:border-blue-500/50 transition-all"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500">
                    <Target size={32} />
                  </div>
                  <div className="flex gap-2">
                    {caseItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black uppercase text-gray-500 tracking-tighter"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-2">{caseItem.title}</h3>
                <p className="text-blue-500 font-bold text-sm mb-8 uppercase tracking-widest">
                  {caseItem.company}
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
                      Desafio
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {caseItem.challenge}
                    </p>
                  </div>
                  <div className="p-6 bg-blue-600/5 rounded-2xl border-l-4 border-blue-600">
                    <h4 className="text-blue-500 text-xs font-black uppercase tracking-widest mb-2">
                      Impacto Real
                    </h4>
                    <p className="text-white font-medium leading-relaxed">
                      {caseItem.impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="container mx-auto">
          <SectionHeader title={t.timelineTitle} center />
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
            <div className="space-y-24">
              {TIMELINE[lang].map((ev, i) => (
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="md:w-1/2 text-center md:text-right px-8">
                    {i % 2 === 0 ? (
                      <div>
                        <span className="text-5xl font-black text-white/10 block mb-2">
                          {ev.year}
                        </span>
                        <h4 className="text-xl font-bold text-white mb-2">
                          {ev.title}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {ev.description}
                        </p>
                      </div>
                    ) : null}
                  </div>
                  <div className="w-10 h-10 bg-blue-600 rounded-full border-4 border-[#080808] z-10 hidden md:block" />
                  <div className="md:w-1/2 text-center md:text-left px-8">
                    {i % 2 !== 0 ? (
                      <div>
                        <span className="text-5xl font-black text-white/10 block mb-2">
                          {ev.year}
                        </span>
                        <h4 className="text-xl font-bold text-white mb-2">
                          {ev.title}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {ev.description}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="p-16 rounded-[60px] bg-gradient-to-br from-[#0f0f0f] to-[#050505] border border-white/5">
            <SectionHeader title={t.valueTitle} center />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
              {t.valuePoints.map((pt, i) => (
                <div key={i} className="group">
                  <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {i === 0 ? (
                      <BarChart3 />
                    ) : i === 1 ? (
                      <Cpu />
                    ) : i === 2 ? (
                      <Building2 />
                    ) : (
                      <Layers />
                    )}
                  </div>
                  <h4 className="text-lg font-bold mb-4">{pt.t}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {pt.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Experience */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="container mx-auto max-w-5xl">
          <SectionHeader
            title={
              lang === "pt" ? "Experiência Executiva" : "Executive Experience"
            }
          />
          <div className="space-y-16">
            {EXPERIENCE[lang].map((exp, i) => (
              <div
                key={i}
                className="relative pl-12 border-l border-white/5 group"
              >
                <div className="absolute left-[-6px] top-0 w-3 h-3 bg-blue-600 rounded-full group-hover:scale-150 transition-transform" />
                <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-blue-500 font-bold tracking-widest uppercase text-xs">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <span className="text-gray-500 font-mono text-sm mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <div className="grid gap-4">
                  {exp.bullets.map((b, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2
                        size={16}
                        className="text-blue-500 mt-1 shrink-0"
                      />
                      <p className="text-gray-400 leading-relaxed font-medium">
                        {b}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Authority */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          {/* Formação Acadêmica */}
          <div className="mb-24">
            <h3 className="text-2xl md:text-3xl font-bold mb-12 flex items-center gap-4">
              <GraduationCap className="text-blue-500" size={32} />
              {t.eduTitle}
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {EDUCATION[lang].map((edu, i) => (
                <div
                  key={i}
                  className="glass p-8 rounded-3xl border-white/5 hover:border-blue-500/30 transition-all group"
                >
                  <h5 className="font-bold text-lg mb-2 group-hover:text-blue-500 transition-colors">
                    {edu.title}
                  </h5>
                  <p className="text-gray-500 text-xs font-black uppercase tracking-widest">
                    {edu.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificações */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-12 flex items-center gap-4">
              <Award className="text-blue-500" size={32} />
              {t.certTitle}
            </h3>
            <div className="flex flex-wrap gap-4">
              {BADGES[lang].map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all"
                >
                  <CheckCircle2 className="text-blue-500" size={18} />
                  <div>
                    <h5 className="font-bold text-sm">{badge.title}</h5>
                    <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">
                      {badge.issuer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <SectionHeader title={t.ctaTitle} center />
          <p className="text-gray-500 font-bold mb-12 uppercase tracking-widest">
            {t.ctaRoles}
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-white text-black rounded-full font-black text-xl hover:scale-105 transition-all"
            >
              {t.contactBtn}
            </a>
            <a href="https://linkedin.com/in/nicolas-iann-pereira-de-abreu-33a939231/" target="_blank" className="px-12 py-5 bg-[#0077b5] text-white rounded-full font-black text-xl hover:scale-105 transition-all flex items-center justify-center gap-3">
              LinkedIn <Linkedin />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Nicolas Abreu — International Digital
          Strategy
        </p>
      </footer>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[100] bg-black p-12 flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-10 right-10"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={40} />
            </button>
            <div className="space-y-8 text-center">
              <div className="flex gap-4 mb-12 justify-center">
                <button
                  onClick={() => setLang("pt")}
                  className={`text-2xl font-black ${lang === "pt" ? "text-blue-500" : "text-gray-700"}`}
                >
                  PT
                </button>
                <button
                  onClick={() => setLang("en")}
                  className={`text-2xl font-black ${lang === "en" ? "text-blue-500" : "text-gray-700"}`}
                >
                  EN
                </button>
              </div>
              <a
                href="#projects"
                className="block text-4xl font-black"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-4xl font-black text-blue-500"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
