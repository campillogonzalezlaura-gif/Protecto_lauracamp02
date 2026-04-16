import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  ArrowDown,
  CheckCircle2,
  Sparkles,
  Database,
  BrainCircuit,
  TableProperties,
  BookOpen,
  Newspaper,
  Search,
  Cpu,
  Palette,
  Briefcase,
  Mail,
  X,
  ExternalLink,
  FileText,
  ChevronRight,
  Smartphone,
  ShieldCheck,
  PowerOff,
  Eye,
  Users,
  AlertTriangle,
  Video,
  Youtube,
  Languages,
  Car,
  Zap,
  Globe,
  Clapperboard,
  ListChecks,
  Play
} from "lucide-react";
import MovistarChatbot from "./components/MovistarChatbot/MovistarChatbot";
import SanitasChatbot from "./components/SanitasChatbot/SanitasChatbot";
import CorreosChatbot from "./components/CorreosChatbot/CorreosChatbot";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [showMovistarChat, setShowMovistarChat] = useState(false);
  const [showSanitasChat, setShowSanitasChat] = useState(false);
  const [showCorreosChat, setShowCorreosChat] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <span className="font-headline italic text-2xl text-primary">Laura Campillo</span>
          <div className="hidden md:flex gap-8 font-headline text-on-surface uppercase tracking-widest text-sm items-center">
            <a className="text-primary border-b-2 border-primary pb-1" href="#about">Sobre mí</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#experience">Experiencia</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#articles">Artículos</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#projects">Proyectos</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#ai-projects">IA e Innovación</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#skills">Competencias</a>
          </div>
          <a 
            className="bg-primary text-on-primary px-6 py-2 rounded-md font-bold hover:bg-opacity-90 transition-colors" 
            href="mailto:campillogonzalezlaura@gmail.com"
          >
            Contacto
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden" id="about">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-lowest via-surface to-primary/5"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]"></div>
          </div>
          
          <motion.div 
            className="relative z-10 max-w-5xl mx-auto text-center space-y-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <span className="text-secondary font-body tracking-[0.2em] uppercase text-sm font-bold flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                Ocaña, Toledo
              </span>
              <h1 className="font-headline text-7xl md:text-9xl font-extrabold text-on-surface leading-none tracking-tighter">
                Laura Campillo <br/><span className="text-primary italic">González</span>
              </h1>
            </div>

            <div className="glass-card p-10 rounded-xl border border-outline-variant/20 max-w-3xl mx-auto">
              <p className="text-xl md:text-2xl text-tertiary leading-relaxed font-headline italic">
                Graduada en Periodismo con experiencia en redacción de contenidos para medios digitales. Especializada en la elaboración de noticias, optimización SEO y gestión de contenidos en entornos online con capacidad de iniciativa y rigor.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <a 
                className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold text-lg flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20" 
                href="#experience"
              >
                Ver Experiencia <ArrowDown className="w-5 h-5" />
              </a>
              <p className="text-on-surface-variant font-body text-sm tracking-widest mt-4">
                654 922 657 • campillogonzalezlaura@gmail.com
              </p>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="py-32 px-6" id="experience">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
              {...fadeIn}
            >
              <div>
                <span className="text-secondary font-body tracking-widest uppercase text-xs font-bold mb-2 block">Profesional</span>
                <h2 className="font-headline text-5xl font-bold text-on-surface mb-4">Experiencia Profesional</h2>
                <div className="h-1 w-24 bg-primary"></div>
              </div>
              <span className="text-tertiary/60 font-body uppercase tracking-widest text-xs">Trayectoria Editorial</span>
            </motion.div>

            <div className="grid gap-12">
              {[
                {
                  duration: "5 meses",
                  category: "Prensa Digital",
                  title: "Redactora en prácticas – 65 Y MAS",
                  items: [
                    "Redacción de artículos para medio digital.",
                    "Optimización SEO de contenidos.",
                    "Búsqueda y selección de recursos visuales."
                  ]
                },
                {
                  duration: "Colaboradora",
                  category: "Ocaña, Toledo",
                  title: "Colaboradora – El Perfil de Ocaña",
                  items: [
                    "Elaboración de noticias de actualidad.",
                    "Redacción en diferentes áreas temáticas.",
                    "Publicación de contenidos en entorno digital."
                  ]
                }
              ].map((exp, idx) => (
                <motion.div 
                  key={idx}
                  className="group relative grid grid-cols-1 md:grid-cols-12 gap-8 p-8 rounded-xl bg-surface-container transition-all hover:bg-surface-container-high border border-outline-variant/5"
                  {...fadeIn}
                >
                  <div className="md:col-span-3">
                    <span className="font-body text-secondary font-bold text-lg">{exp.duration}</span>
                    <p className="text-on-surface-variant text-sm mt-1 uppercase tracking-tighter">{exp.category}</p>
                  </div>
                  <div className="md:col-span-9 space-y-4">
                    <h3 className="font-headline text-3xl font-bold text-primary">{exp.title}</h3>
                    <ul className="grid gap-4">
                      {exp.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-32 px-6 bg-surface-container-low" id="articles">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
              {...fadeIn}
            >
              <div>
                <span className="text-secondary font-body tracking-widest uppercase text-xs font-bold mb-2 block">Publicaciones</span>
                <h2 className="font-headline text-5xl font-bold text-on-surface mb-4">Artículos Destacados</h2>
                <div className="h-1 w-24 bg-primary"></div>
              </div>
              <span className="text-tertiary/60 font-body uppercase tracking-widest text-xs">Archivo de Redacción</span>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "¿Cumbres borrascosas?",
                  excerpt: "Artículo publicado en El Perfil de Ocaña. Puedes consultar el informe completo en el enlace adjunto.",
                  date: "Marzo",
                  link: "https://www.rubiales.org/data/uploads/perfil/perfil_254.pdf",
                  source: "El perfil de Ocaña"
                },
                {
                  title: "Título del Artículo de Ejemplo 2",
                  excerpt: "Análisis detallado sobre las nuevas tendencias en el periodismo digital y la integración de herramientas tecnológicas.",
                  date: "Marzo 2024",
                  link: "#",
                  source: "El Perfil de Ocaña"
                },
                {
                  title: "Título del Artículo de Ejemplo 3",
                  excerpt: "Reportaje especial sobre la actualidad local y el impacto de las nuevas normativas en la comunidad.",
                  date: "Febrero 2024",
                  link: "#",
                  source: "Archivo Personal"
                }
              ].map((article, idx) => (
                <motion.a 
                  key={idx}
                  href={article.link}
                  className="group block p-8 rounded-xl bg-surface-container border border-outline-variant/10 hover:border-primary/30 transition-all hover:scale-[1.02]"
                  {...fadeIn}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{article.source}</span>
                    <span className="text-xs text-on-surface-variant">{article.date}</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-4 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                    Leer más <ArrowDown className="w-4 h-4 -rotate-90" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* AI Projects Section */}
        <section className="py-32 px-6" id="projects">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
              {...fadeIn}
            >
              <div>
                <span className="text-secondary font-body tracking-widest uppercase text-xs font-bold mb-2 block">Casos de Éxito</span>
                <h2 className="font-headline text-5xl font-bold text-on-surface mb-4">Proyectos con IA</h2>
                <div className="h-1 w-24 bg-primary"></div>
              </div>
              <span className="text-tertiary/60 font-body uppercase tracking-widest text-xs">Soluciones Tecnológicas</span>
            </motion.div>

            <div className="grid grid-cols-1 gap-8">
              {[
                {
                  id: "telefonica",
                  name: "Telefónica",
                  description: "Optimización y centralización de información para asistentes inteligentes.",
                  image: "https://picsum.photos/seed/telecom/200/200"
                },
                {
                  id: "sanitas",
                  name: "Sanitas",
                  description: "Innovación digital y experiencia de cliente mediante arquitectura híbrida de IA.",
                  image: "https://picsum.photos/seed/health/200/200"
                },
                {
                  id: "correos",
                  name: "Correos Express",
                  description: "Diseño UX y flujo conversacional para la optimización del rastreo de envíos.",
                  image: "https://picsum.photos/seed/delivery/200/200"
                },
                {
                  id: "movistar",
                  name: "Movistar",
                  description: "Arquitectura funcional de asistente de soporte e integración con CRM/Ticketing.",
                  image: "https://picsum.photos/seed/mobile/200/200"
                },
                {
                  id: "iberdrola",
                  name: "Iberdrola",
                  description: "Producción técnica de mini-vídeo de seguridad y prevención de riesgos laborales.",
                  image: "https://picsum.photos/seed/energy/200/200"
                },
                {
                  id: "cupra",
                  name: "CUPRA",
                  description: "Estrategia de localización y adaptación lingüística para el mercado portugués.",
                  image: "https://picsum.photos/seed/car/200/200"
                },
                {
                  id: "mapfre",
                  name: "MAPFRE",
                  description: "Proyecto de formación interna: Guion, Storyboard y Brief de producción.",
                  image: "https://picsum.photos/seed/insurance/200/200"
                }
              ].map((project, idx) => (
                <motion.div 
                  key={idx}
                  className="group p-8 rounded-xl bg-surface-container border border-outline-variant/10 hover:border-primary/30 transition-all flex flex-col md:flex-row justify-between items-center gap-6"
                  {...fadeIn}
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-xl border border-outline-variant/10">
                      <img 
                        src={project.image} 
                        alt={project.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-headline text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-on-surface-variant text-sm mt-1">{project.description}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(project.id)}
                    className="bg-primary text-on-primary px-8 py-3 rounded-md font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20 whitespace-nowrap cursor-pointer"
                  >
                    Ver Informe <ArrowDown className="w-4 h-4 -rotate-90" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI & Digital Applications Section */}
        <section className="py-32 px-6 bg-surface-container-low" id="ai-projects">
          <div className="max-w-7xl mx-auto">
            <motion.div className="text-center mb-20" {...fadeIn}>
              <span className="text-secondary font-body tracking-widest uppercase text-xs font-bold mb-2 block">Integración Tecnológica</span>
              <h2 className="font-headline text-5xl font-bold text-on-surface mb-6">IA & Aplicaciones Digitales</h2>
              <p className="text-tertiary max-w-2xl mx-auto text-lg leading-relaxed">Formación avanzada para adaptar los contenidos a las nuevas dinámicas del periodismo digital y marketing.</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div 
                className="glass-card p-10 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all group"
                {...fadeIn}
              >
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-xl text-primary">
                    <Sparkles className="w-10 h-10" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-headline text-3xl font-bold text-on-surface">Aplicación de IA en Creación de Contenidos</h3>
                    <p className="text-tertiary text-lg">Especialización en automatización, análisis de información y marketing digital mediante herramientas de Inteligencia Artificial.</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {["Fedeto Formación", "U. de Nebrija", "27 Créditos"].map(tag => (
                        <span key={tag} className="bg-surface-container-highest text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/10">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="glass-card p-10 rounded-2xl border border-secondary/20 hover:border-secondary/50 transition-all group"
                {...fadeIn}
              >
                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-xl text-secondary">
                    <Database className="w-10 h-10" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-headline text-3xl font-bold text-on-surface">Gestión y Análisis de Datos</h3>
                    <p className="text-tertiary text-lg">Dominio avanzado de bases de datos y herramientas de análisis para el soporte de decisiones editoriales y gestión de información.</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {["Excel Avanzado", "Access", "FEDETO"].map(tag => (
                        <span key={tag} className="bg-surface-container-highest text-secondary px-3 py-1 rounded-full text-xs font-bold border border-secondary/10">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Academic Background */}
        <section className="py-32 px-6 bg-surface-container-lowest" id="education">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div className="space-y-12" {...fadeIn}>
              <div>
                <h2 className="font-headline text-5xl font-bold text-on-surface mb-4">Formación Académica</h2>
                <div className="h-1 w-24 bg-secondary"></div>
              </div>
              <div className="relative border-l-2 border-outline-variant/30 pl-8 space-y-12">
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-secondary shadow-[0_0_15px_rgba(255,185,95,0.5)]"></div>
                  <h4 className="font-headline text-2xl font-bold text-on-surface">Grado en Periodismo y Comunicación</h4>
                  <p className="text-primary font-bold">Universidad Carlos III de Madrid (2020 — 2024)</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-surface-container-high p-10 rounded-xl space-y-8 border border-outline-variant/10"
              {...fadeIn}
            >
              <h2 className="font-headline text-3xl font-bold text-on-surface">Formación Complementaria</h2>
              <div className="space-y-6">
                {[
                  { icon: <BrainCircuit />, title: "IA aplicada a la empresa (2026)", desc: "Fedeto Formación | Universidad de Nebrija." },
                  { icon: <TableProperties />, title: "Curso de Excel y Access avanzado (2025)", desc: "FEDETO - Gestión y análisis de datos." },
                  { icon: <BookOpen />, title: "Curso de Gestión de Librerías (2024–2025)", desc: "Parix - Especialización en el sector editorial." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-surface-container-lowest transition-transform hover:translate-x-2 border border-outline-variant/5">
                    <div className="text-secondary">{item.icon}</div>
                    <div>
                      <p className="font-bold text-on-surface">{item.title}</p>
                      <p className="text-sm text-tertiary">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Digital Competencies */}
        <section className="py-32 px-6" id="skills">
          <div className="max-w-7xl mx-auto">
            <motion.div className="text-center mb-20" {...fadeIn}>
              <h2 className="font-headline text-5xl font-bold text-on-surface">Competencias Digitales</h2>
              <p className="text-tertiary mt-4 max-w-2xl mx-auto">Habilidades técnicas desarrolladas para el entorno de la comunicación y el análisis digital.</p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
            >
              {[
                { icon: <Newspaper />, title: "Gestión de contenidos web", tag: "WordPress" },
                { icon: <Search />, title: "Optimización SEO", tag: "En artículos digitales" },
                { icon: <Cpu />, title: "Herramientas de IA", tag: "Aplicadas a contenido" },
                { icon: <Palette />, title: "Maquetación básica", tag: "InDesign" },
                { icon: <Briefcase />, title: "Paquete Office", tag: "Nivel Avanzado" }
              ].map((skill, i) => (
                <motion.div 
                  key={i} 
                  className="p-8 bg-surface-container rounded-xl border-b-2 border-primary/20 flex flex-col items-center text-center hover:bg-surface-container-high transition-colors"
                  variants={fadeIn}
                >
                  <div className="text-primary mb-4">{skill.icon}</div>
                  <h4 className="text-xl font-bold text-on-surface mb-2">{skill.title}</h4>
                  <span className="text-xs text-primary font-bold mt-2 uppercase tracking-widest">{skill.tag}</span>
                </motion.div>
              ))}

              <motion.div 
                className="p-8 bg-surface-container-highest rounded-xl flex flex-col justify-center gap-4"
                variants={fadeIn}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-on-surface">Español</span>
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">Nativo</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-on-surface">Inglés</span>
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase">B2 (Cambridge)</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant/30 bg-surface-container">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 max-w-7xl mx-auto">
          <div className="mb-8 md:mb-0">
            <span className="font-headline italic text-xl text-on-surface">Laura Campillo González</span>
            <p className="font-body text-sm tracking-tight text-on-surface-variant mt-2">© 2024 Laura Campillo González. Archivo Editorial.</p>
          </div>
          <div className="flex gap-8 font-body text-sm tracking-tight text-on-surface-variant">
            <a className="hover:text-primary flex items-center gap-2 transition-all" href="mailto:campillogonzalezlaura@gmail.com">
              <Mail className="w-4 h-4" /> Email
            </a>
            <a className="hover:text-primary transition-all" href="#">LinkedIn</a>
            <span className="text-primary font-bold">Ocaña (Toledo), ES</span>
          </div>
        </div>
      </footer>

      {/* Digital Report Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-surface w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-outline-variant/20 shadow-2xl relative"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-surface/80 backdrop-blur-md border-b border-outline-variant/10 px-8 py-4 flex justify-between items-center">
                <div className="flex items-center gap-3 text-primary">
                  <FileText className="w-5 h-5" />
                  <span className="font-headline font-bold uppercase tracking-widest text-sm">
                    Informe de Proyecto: {selectedProject === 'telefonica' ? 'Telefónica' : 'Sanitas'}
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant hover:text-primary"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Report Content */}
              <div className="p-8 md:p-16 space-y-20">
                {selectedProject === 'telefonica' ? (
                  <>
                    {/* Telefónica Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-2 text-[#0066FF] font-bold text-2xl">
                          <div className="grid grid-cols-3 gap-1">
                            {[...Array(6)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-[#0066FF]"></div>
                            ))}
                          </div>
                          Telefónica Empresas
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Estrategia de Base de <br/>
                        <span className="text-primary italic">Conocimiento y RAG Conceptual</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Optimización y Centralización de Información para Asistentes Inteligentes
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-primary">Introducción y Contexto</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <p>
                          Telefónica Empresas busca centralizar su información crítica para optimizar la operación de asistentes conversacionales. El objetivo es garantizar respuestas precisas, trazables y actualizadas mediante una arquitectura RAG (Retrieval Augmented Generation) robusta.
                        </p>
                        <ul className="space-y-4">
                          {[
                            "Centralización de activos de conocimiento corporativo.",
                            "Optimización de la experiencia de cliente mediante IA generativa.",
                            "Arquitectura RAG para mitigar alucinaciones y obsolescencia."
                          ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                              <ChevronRight className="w-4 h-4 text-primary" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-primary/5 p-10 rounded-2xl border border-primary/10 space-y-8">
                      <div className="flex items-center gap-3 text-primary">
                        <Sparkles className="w-6 h-6" />
                        <h2 className="font-headline text-2xl font-bold uppercase tracking-widest">La Regla RAG Fundamental</h2>
                      </div>
                      <div className="bg-on-surface text-surface p-8 rounded-xl">
                        <p className="text-xl font-headline italic leading-relaxed">
                          "El asistente debe citar siempre la fuente y versión del documento consultado. Ante la falta de evidencia, debe declarar 'no encontrado' y escalar a un agente humano."
                        </p>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Estructura del Árbol de Conocimiento (KB)</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                          { title: "Procedimientos de Averías", items: ["Protocolos de Fibra Empresas", "Gestión de Incidencias Móvil", "Escalado de Fallos Críticos"] },
                          { title: "Guías Técnicas", items: ["Configuración Routers SD-WAN", "Manuales de Seguridad Cloud", "Guías de Conectividad IoT"] },
                          { title: "Artículos de Soporte", items: ["FAQ Autogestión Portal", "Resolución de Dudas Facturación", "Guías de Conectividad VPN"] },
                          { title: "Políticas Comerciales", items: ["Portfolio Pymes Actualizado", "Políticas de Descuentos Corporate", "Condiciones Legales Roaming"] }
                        ].map((cat, i) => (
                          <div key={i} className="p-6 rounded-xl bg-surface-container border border-outline-variant/10">
                            <h4 className="font-headline text-xl font-bold text-primary mb-4">{cat.title}</h4>
                            <ul className="space-y-2">
                              {cat.items.map((item, j) => (
                                <li key={j} className="flex items-center gap-2 text-sm text-on-surface-variant">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : selectedProject === 'sanitas' ? (
                  <>
                    {/* Sanitas Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#5FB404] font-bold text-2xl">
                          <div className="w-8 h-8 rounded-lg bg-[#5FB404] flex items-center justify-center text-white">
                            <MapPin className="w-5 h-5" />
                          </div>
                          Sanitas
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Arquitectura Funcional: <br/>
                        <span className="text-primary italic">Asistente de Soporte</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Innovación Digital y Experiencia de Cliente - Estrategia 2026
                      </p>
                      <button
                        onClick={() => setShowSanitasChat(!showSanitasChat)}
                        className="mt-8 bg-primary text-on-primary px-8 py-4 rounded-md font-bold text-lg flex items-center gap-3 mx-auto hover:scale-105 transition-all shadow-lg shadow-primary/20"
                      >
                        {showSanitasChat ? (
                          <>
                            <X className="w-5 h-5" />
                            Cerrar Asistente Demo
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5" />
                            Probar Asistente Virtual Demo
                          </>
                        )}
                      </button>
                    </div>

                    {showSanitasChat && (
                      <div className="mt-8 rounded-2xl border-2 border-primary/30 overflow-hidden bg-surface-container-low">
                        <div className="h-[600px]">
                          <SanitasChatbot />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-primary">Visión General</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <div className="bg-surface-container p-8 rounded-xl border border-outline-variant/10">
                          <h4 className="font-bold text-on-surface mb-2">Arquitectura Híbrida</h4>
                          <p>
                            El sistema combina un Motor de Intenciones tradicional con capacidades avanzadas de IA Generativa (LLM). Esta dualidad permite resolver consultas transaccionales con precisión y manejar interacciones abiertas de forma natural.
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {["WhatsApp Business", "Web Corporativa", "App Mi Sanitas", "Soporte Telefónico"].map((channel, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-surface-container-low border border-outline-variant/5">
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                              <span className="text-sm font-bold">{channel}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Orquestación LLM y RAG</h2>
                      <div className="space-y-6">
                        {[
                          { icon: <Cpu />, title: "Motor Híbrido de Intenciones", desc: "Orquestador central que decide si la consulta se resuelve mediante un flujo transaccional o IA Generativa." },
                          { icon: <Database />, title: "Retrieval-Augmented Generation (RAG)", desc: "Acceso a bases de conocimiento vectorizadas para proporcionar respuestas fundamentadas en manuales oficiales." },
                          { icon: <Palette />, title: "Personalización Dinámica", desc: "Ajuste del tono y estilo de la respuesta según el perfil del cliente y el canal utilizado." }
                        ].map((item, i) => (
                          <div key={i} className="flex gap-6 p-8 rounded-xl bg-surface-container border border-outline-variant/10">
                            <div className="text-primary">{item.icon}</div>
                            <div>
                              <h4 className="font-bold text-on-surface text-xl">{item.title}</h4>
                              <p className="text-on-surface-variant">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold">Seguridad y Cumplimiento</h2>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { title: "Cumplimiento GDPR", desc: "Garantía total de derechos y trazabilidad de consentimientos." },
                            { title: "Anonimización PII", desc: "Filtrado automático de información personal antes del procesado." },
                            { title: "Cifrado Extremo", desc: "Protocolos TLS 1.3 para todas las comunicaciones." }
                          ].map((sec, i) => (
                            <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/5">
                              <div className="bg-primary/10 p-2 rounded-md text-primary"><Sparkles className="w-4 h-4" /></div>
                              <div>
                                <p className="font-bold text-sm">{sec.title}</p>
                                <p className="text-xs text-on-surface-variant">{sec.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold">Beneficios Esperados</h2>
                        <div className="space-y-4">
                          {[
                            "Reducción del 30% en el tiempo medio de resolución.",
                            "Mejora significativa en el NPS digital.",
                            "Escalabilidad total para picos de demanda."
                          ].map((benefit, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-primary"></div>
                              <p className="text-on-surface-variant font-bold">{benefit}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : selectedProject === 'correos' ? (
                  <>
                    {/* Correos Express Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#003366] font-bold text-2xl">
                          <div className="w-10 h-10 rounded-lg bg-[#FFD700] flex items-center justify-center text-[#003366]">
                            <Briefcase className="w-6 h-6" />
                          </div>
                          Correos Express
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Informe de Diseño UX: <br/>
                        <span className="text-[#003366] italic">Flujo "¿Dónde está mi envío?"</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Optimización de la Experiencia del Usuario en Asistentes Virtuales
                      </p>
                      <button
                        onClick={() => setShowCorreosChat(!showCorreosChat)}
                        className="mt-8 bg-[#FFD700] text-[#003366] px-8 py-4 rounded-md font-bold text-lg flex items-center gap-3 mx-auto hover:scale-105 transition-all shadow-lg shadow-[#FFD700]/20"
                      >
                        {showCorreosChat ? (
                          <>
                            <X className="w-5 h-5" />
                            Cerrar Chatbot Demo
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5" />
                            Probar Chatbot Demo
                          </>
                        )}
                      </button>
                    </div>

                    {showCorreosChat && (
                      <div className="mt-8 rounded-2xl border-2 border-[#FFD700]/30 overflow-hidden bg-surface-container-low">
                        <div className="h-[600px]">
                          <CorreosChatbot />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#003366]">Contexto y Objetivos</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <p>
                          Este informe técnico define la arquitectura y el diseño de la experiencia conversacional para el asistente virtual de Correos Express. La solución se fundamenta en la fiabilidad técnica y la agilidad corporativa.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {[
                            { title: "Automatización", desc: "Intent Consultar_estado_pedido." },
                            { title: "Autonomía", desc: "Priorizar la resolución por el usuario." },
                            { title: "Carga Cognitiva", desc: "Minimizar el esfuerzo del cliente." },
                            { title: "Precisión", desc: "Optimizar datos consultados en backend." }
                          ].map((obj, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-[#003366]/5 border border-[#003366]/10">
                              <CheckCircle2 className="w-5 h-5 text-[#003366]" />
                              <div>
                                <p className="font-bold text-sm text-on-surface">{obj.title}</p>
                                <p className="text-xs">{obj.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Diagrama Lógico del Flujo</h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                          { step: "01", title: "Detección de Intención", desc: "Clasificación mediante motor NLU." },
                          { step: "02", title: "Extracción Proactiva", desc: "Análisis NLP para identificar slots." },
                          { step: "03", title: "Captura Progresiva", desc: "Jerarquía: Pedido > Usuario > CP." },
                          { step: "04", title: "Validación Técnica", desc: "Reglas sintácticas rigurosas." },
                          { step: "05", title: "Cierre de Información", desc: "Resumen y confirmación final." },
                          { step: "06", title: "Ejecución/Corrección", desc: "Consulta API y rutas de reparación." }
                        ].map((step, i) => (
                          <div key={i} className="relative p-8 rounded-xl bg-surface-container border border-outline-variant/10">
                            <span className="absolute top-4 right-6 text-4xl font-black text-[#FFD700]/20">{step.step}</span>
                            <h4 className="font-bold text-on-surface mb-2">{step.title}</h4>
                            <p className="text-sm text-on-surface-variant">{step.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#003366] text-white p-12 rounded-2xl space-y-8 shadow-2xl">
                      <h2 className="font-headline text-3xl font-bold text-[#FFD700]">Estrategia de Fallbacks</h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                          { title: "Reformulación", desc: "Ajuste del lenguaje tras el primer error para guiar mejor." },
                          { title: "Solución Alternativa", desc: "Cambio proactivo de método de identificación (Nombre/CP)." },
                          { title: "Escalado Humano", desc: "Transferencia inmediata con contexto completo." }
                        ].map((item, i) => (
                          <div key={i} className="space-y-4">
                            <div className="w-12 h-12 rounded-full bg-[#FFD700] text-[#003366] flex items-center justify-center font-black text-xl">
                              {i + 1}
                            </div>
                            <h4 className="font-bold text-lg">{item.title}</h4>
                            <p className="text-sm text-white/70 leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-8">
                      <h2 className="font-headline text-3xl font-bold">Voz de Marca y Microcopy</h2>
                      <div className="space-y-4">
                        {[
                          { label: "Bienvenida", text: '"Bienvenido a Correos Express, Consulte aquí en tiempo real el estado de su envío."' },
                          { label: "Petición", text: '"Para localizar su paquete necesita el número del pedido... ¿Quiere otra forma?"' },
                          { label: "Confirmación", text: '"Su paquete es {numero_pedido} con código postal {codogo_postal} ¿es correcto?"' }
                        ].map((copy, i) => (
                          <div key={i} className="p-6 rounded-xl border-l-4 border-[#FFD700] bg-surface-container">
                            <span className="text-xs font-bold uppercase tracking-widest text-[#003366] mb-2 block">{copy.label}</span>
                            <p className="text-lg italic font-headline text-on-surface">{copy.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : selectedProject === 'movistar' ? (
                  <>
                    {/* Movistar Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#019DF4] font-bold text-2xl">
                          <div className="w-10 h-10 rounded-lg bg-[#019DF4] flex items-center justify-center text-white">
                            <Smartphone className="w-6 h-6" />
                          </div>
                          Movistar
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Arquitectura Funcional: <br/>
                        <span className="text-[#019DF4] italic">Asistente de Soporte</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Innovación Digital y Experiencia de Cliente - Estrategia 2026
                      </p>
                      <button
                        onClick={() => setShowMovistarChat(!showMovistarChat)}
                        className="mt-8 bg-[#019DF4] text-on-primary px-8 py-4 rounded-md font-bold text-lg flex items-center gap-3 mx-auto hover:scale-105 transition-all shadow-lg shadow-[#019DF4]/20"
                      >
                        {showMovistarChat ? (
                          <>
                            <X className="w-5 h-5" />
                            Cerrar Chatbot Demo
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5" />
                            Probar Chatbot Demo
                          </>
                        )}
                      </button>
                    </div>

                    {showMovistarChat && (
                      <div className="mt-8 rounded-2xl border-2 border-[#019DF4]/30 overflow-hidden bg-surface-container-low">
                        <div className="h-[600px]">
                          <MovistarChatbot />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#019DF4]">Visión General</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <div className="bg-surface-container p-8 rounded-xl border border-outline-variant/10">
                          <h4 className="font-bold text-on-surface mb-2">Arquitectura Híbrida</h4>
                          <p>
                            El sistema combina un Motor de Intenciones tradicional con capacidades avanzadas de IA Generativa (LLM). Esta dualidad permite resolver consultas transaccionales con precisión y manejar interacciones abiertas de forma natural.
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {["WhatsApp Business", "Web Corporativa", "App Mi Movistar", "Soporte Telefónico (Voz)"].map((channel, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-surface-container-low border border-outline-variant/5">
                              <CheckCircle2 className="w-4 h-4 text-[#019DF4]" />
                              <span className="text-sm font-bold">{channel}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Orquestación LLM y RAG</h2>
                      <div className="space-y-6">
                        {[
                          { icon: <Cpu />, title: "Motor Híbrido de Intenciones", desc: "Orquestador central que decide si la consulta se resuelve mediante un flujo transaccional predefinido o a través de IA Generativa." },
                          { icon: <Database />, title: "Retrieval-Augmented Generation (RAG)", desc: "Acceso a bases de conocimiento vectorizadas para proporcionar respuestas fundamentadas en manuales y políticas oficiales de Movistar." },
                          { icon: <Palette />, title: "Personalización Dinámica", desc: "Ajuste del tono y estilo de la respuesta según el perfil del cliente y el canal utilizado, garantizando una experiencia coherente." }
                        ].map((item, i) => (
                          <div key={i} className="flex gap-6 p-8 rounded-xl bg-surface-container border border-outline-variant/10">
                            <div className="text-[#019DF4]">{item.icon}</div>
                            <div>
                              <h4 className="font-bold text-on-surface text-xl">{item.title}</h4>
                              <p className="text-on-surface-variant">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#019DF4]">Integración CRM</h2>
                      </div>
                      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                          { title: "Identificación del Cliente", desc: "Validación automática mediante API contra el CRM de Movistar." },
                          { title: "Gestión de Incidencias", desc: "Apertura automática de tickets en el sistema de soporte técnico." },
                          { title: "Escalado Inteligente", desc: "Transferencia fluida a un agente humano con contexto completo." }
                        ].map((int, i) => (
                          <div key={i} className="p-6 rounded-xl bg-surface-container border border-outline-variant/10">
                            <h4 className="font-bold text-on-surface mb-2">{int.title}</h4>
                            <p className="text-sm text-on-surface-variant">{int.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold">Seguridad y Cumplimiento</h2>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { title: "Cumplimiento GDPR", desc: "Garantía total de derechos y trazabilidad de consentimientos." },
                            { title: "Anonimización PII", desc: "Filtrado automático de información personal antes del procesado." },
                            { title: "Residencia de Datos", desc: "Almacenamiento en infraestructura soberana de Movistar en la UE." }
                          ].map((sec, i) => (
                            <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/5">
                              <div className="bg-[#019DF4]/10 p-2 rounded-md text-[#019DF4]"><Sparkles className="w-4 h-4" /></div>
                              <div>
                                <p className="font-bold text-sm">{sec.title}</p>
                                <p className="text-xs text-on-surface-variant">{sec.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold">Hoja de Ruta 2026</h2>
                        <div className="space-y-4">
                          {[
                            "Fase 1: Integración completa con el sistema de ticketing (Q2 2026).",
                            "Fase 2: Despliegue del motor RAG en canales de voz (Q3 2026).",
                            "Fase 3: Auditoría de seguridad y cumplimiento GDPR final (Q4 2026)."
                          ].map((step, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#019DF4]"></div>
                              <p className="text-on-surface-variant font-bold text-sm">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : selectedProject === 'mapfre' ? (
                  <>
                    {/* MAPFRE Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#D61F26] font-bold text-2xl">
                          <div className="w-10 h-10 rounded-lg bg-[#D61F26] flex items-center justify-center text-white">
                            <Briefcase className="w-6 h-6" />
                          </div>
                          MAPFRE
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Proyecto MAPFRE: <br/>
                        <span className="text-[#D61F26] italic">Formación Interna</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Guion · Storyboard · Brief de Producción
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#D61F26]">Mensaje Principal</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <p className="text-lg">
                          En este vídeo se presentan los procedimientos a seguir para tramitar consultas o incidencias de clientes, asegurando una atención profesional y resolutiva.
                        </p>
                        <div className="space-y-4">
                          {[
                            { step: "Paso 1", title: "Registro de Cliente", desc: "Registrar al cliente en la base de datos corporativa asegurando la correcta introducción de sus datos." },
                            { step: "Paso 2", title: "Consulta y Verificación", desc: "Consultar y verificar la información solicitada por el cliente garantizando su exactitud." },
                            { step: "Paso 3", title: "Escalado (Opcional)", desc: "En caso de duda o incidencia no contemplada, escalar la consulta a un superior." }
                          ].map((step, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/5">
                              <div className="bg-[#D61F26]/10 px-3 py-1 rounded text-[#D61F26] font-bold h-fit">{step.step}</div>
                              <div>
                                <h4 className="font-bold text-on-surface">{step.title}</h4>
                                <p className="text-sm">{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Storyboard y Guion</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                          <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                            <Clapperboard className="text-[#D61F26]" /> Escenas Clave
                          </h3>
                          <div className="space-y-4">
                            {[
                              "Apertura: Avatar en plano medio con fondo corporativo.",
                              "Registro: Visualización del sistema con apoyo explicativo.",
                              "Consulta: Acceso a los datos del cliente.",
                              "Escalado: Comunicación con superiores.",
                              "Errores comunes: Recomendaciones clave.",
                              "Cierre: Mensaje final y despedida."
                            ].map((scene, i) => (
                              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-surface-container border border-outline-variant/10">
                                <span className="text-[#D61F26] font-bold">{i + 1}</span>
                                <p className="text-sm">{scene}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="p-8 rounded-2xl bg-surface-container-high border border-[#D61F26]/20 space-y-4">
                          <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                            <FileText className="text-[#D61F26]" /> Guion (60-90s)
                          </h3>
                          <p className="text-on-surface-variant italic leading-relaxed">
                            "Bienvenido a MAPFRE. En este vídeo se explican los procedimientos para gestionar consultas e incidencias. En primer lugar, registre el ID del cliente en el sistema corporativo. A continuación, verifique los datos y la información solicitada... MAPFRE queda a su disposición para cualquier mejora o sugerencia."
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold text-[#D61F26]">Brief de Producción</h2>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Avatar y Tono", val: "Perfil profesional, calmado, cercano y orientado al cliente." },
                            { label: "Estilo Visual", val: "Entorno corporativo alineado con MAPFRE (blanco y rojo)." },
                            { label: "Duración Estimada", val: "Entre 50 y 60 segundos." }
                          ].map((brief, i) => (
                            <div key={i} className="p-6 rounded-xl bg-surface-container border border-outline-variant/10">
                              <p className="text-xs font-bold uppercase tracking-widest text-[#D61F26] mb-1">{brief.label}</p>
                              <p className="text-on-surface">{brief.val}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold text-[#D61F26]">Visualización</h2>
                        <div className="p-8 rounded-2xl bg-[#D61F26] text-white space-y-6 shadow-xl">
                          <p className="text-lg font-headline italic">
                            Accede al vídeo de formación interna para revisar la implementación del avatar y el tono corporativo.
                          </p>
                          <a 
                            href="https://app.synthesia.io/#/video/43d064b9-d359-4979-9feb-c550692d7627?version=1" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 bg-white text-[#D61F26] py-4 rounded-xl font-bold hover:scale-105 transition-all"
                          >
                            <Play className="w-6 h-6 fill-current" /> Ver Vídeo en Synthesia
                          </a>
                        </div>
                      </div>
                    </div>
                  </>
                ) : selectedProject === 'cupra' ? (
                  <>
                    {/* CUPRA Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#4B2C20] font-bold text-2xl">
                          <div className="w-10 h-10 rounded-lg bg-[#4B2C20] flex items-center justify-center text-white">
                            <Car className="w-6 h-6" />
                          </div>
                          CUPRA
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Informe de Localización: <br/>
                        <span className="text-[#4B2C20] italic">CUPRA Born Eléctrico</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        Estrategia de Adaptación Lingüística (ES → PT)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#4B2C20]">Contexto y Objetivos</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <p>
                          Estrategia de localización para el vídeo de formación interna dirigido a asesores de venta de SEAT/CUPRA. El objetivo es reforzar los argumentos de venta del modelo eléctrico CUPRA Born en el mercado portugués.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { label: "Idioma Origen", val: "Español (ES)" },
                            { label: "Idioma Destino", val: "Portugués (PT)" },
                            { label: "Público", val: "Red Comercial" },
                            { label: "Registro", val: "Formal-Profesional" }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-surface-container border border-outline-variant/5">
                              <Globe className="w-4 h-4 text-[#4B2C20]" />
                              <div>
                                <p className="text-[10px] font-bold uppercase text-[#4B2C20]">{item.label}</p>
                                <p className="text-sm font-bold">{item.val}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Argumentario de Producto</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                          { title: "Autonomía y Carga", desc: "Batería de última generación con hasta 540 km de autonomía. Carga rápida al 80% en 35 min." },
                          { title: "Rendimiento", desc: "Tracción trasera y aceleración instantánea para una respuesta ágil y precisa." },
                          { title: "Sostenibilidad", desc: "Interior con materiales reciclados de alta calidad y acabados deportivos." },
                          { title: "Tecnología", desc: "Cuadro digital intuitivo y funciones conectadas en tiempo real." }
                        ].map((arg, i) => (
                          <div key={i} className="p-6 rounded-xl bg-surface-container border border-outline-variant/10 flex gap-4">
                            <div className="text-[#4B2C20] mt-1"><Zap className="w-5 h-5" /></div>
                            <div>
                              <h4 className="font-bold text-on-surface mb-1">{arg.title}</h4>
                              <p className="text-sm text-on-surface-variant">{arg.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#4B2C20] text-white p-12 rounded-2xl space-y-8">
                      <h2 className="font-headline text-3xl font-bold text-white/90">Glosario Terminológico (ES → PT)</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {[
                          ["Vehículo eléctrico", "Veículo elétrico"],
                          ["Carga rápida", "Carregamento rápido"],
                          ["Tracción trasera", "Tração traseira"],
                          ["Aceleración instantánea", "Aceleração instantânea"],
                          ["Materiales reciclados", "Materiais reciclados"],
                          ["Rendimiento", "Desempenho"]
                        ].map(([es, pt], i) => (
                          <div key={i} className="flex justify-between border-b border-white/10 pb-2">
                            <span className="text-sm text-white/60">{es}</span>
                            <span className="text-sm font-bold">{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="space-y-6">
                        <h2 className="font-headline text-3xl font-bold">Notas de Producción</h2>
                        <ul className="space-y-4">
                          <li className="flex gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#4B2C20] mt-2"></div>
                            <p className="text-sm text-on-surface-variant"><strong>Doblaje:</strong> Pronunciar 'CUPRA' siempre en inglés/español. Ritmo natural y tono inspirador.</p>
                          </li>
                          <li className="flex gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#4B2C20] mt-2"></div>
                            <p className="text-sm text-on-surface-variant"><strong>Subtítulos:</strong> Segmentación por frases completas (máx. 2 líneas). Tiempo mínimo de lectura: 2s.</p>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-6">
                        <h2 className="font-headline text-3xl font-bold">Recursos Finales</h2>
                        <div className="flex flex-col gap-4">
                          <a 
                            href="https://youtu.be/tp_2Y-1Dsu0" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-xl bg-surface-container border border-outline-variant/10 hover:border-[#4B2C20]/30 transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <Youtube className="w-5 h-5 text-red-600" />
                              <span className="font-bold text-sm">Vídeo en Español</span>
                            </div>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <a 
                            href="https://dub.murf.ai/u/share/mn5ypeck" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-xl bg-surface-container border border-outline-variant/10 hover:border-[#4B2C20]/30 transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <Languages className="w-5 h-5 text-[#4B2C20]" />
                              <span className="font-bold text-sm">Versión Localizada (PT)</span>
                            </div>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Iberdrola Content */}
                    <div className="text-center space-y-8 py-12">
                      <div className="flex justify-center mb-12">
                        <div className="flex items-center gap-3 text-[#00693E] font-bold text-2xl">
                          <div className="w-10 h-10 rounded-lg bg-[#00693E] flex items-center justify-center text-white">
                            <ShieldCheck className="w-6 h-6" />
                          </div>
                          Iberdrola
                        </div>
                      </div>
                      <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                        Proyecto Iberdrola: <br/>
                        <span className="text-[#00693E] italic">Mini-vídeo de Seguridad</span>
                      </h1>
                      <p className="text-xl md:text-2xl text-tertiary max-w-2xl mx-auto font-headline italic">
                        "La prevención es nuestra mejor energía"
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="md:col-span-1">
                        <h2 className="font-headline text-3xl font-bold text-[#00693E]">Objetivo del Proyecto</h2>
                      </div>
                      <div className="md:col-span-2 space-y-6 text-on-surface-variant leading-relaxed">
                        <div className="bg-[#00693E]/5 p-8 rounded-xl border border-[#00693E]/10">
                          <h4 className="font-bold text-on-surface mb-2">Meta Principal</h4>
                          <p>
                            Establecer y difundir las cinco reglas indispensables para garantizar la seguridad total en cualquier intervención técnica dentro de la compañía.
                          </p>
                        </div>
                        <p className="font-headline italic text-lg">
                          "La seguridad en Iberdrola no es simplemente un protocolo a seguir; es un compromiso innegociable con la vida y el bienestar de cada profesional."
                        </p>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <h2 className="font-headline text-4xl font-bold text-center">Las 5 Reglas Indispensables</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                          { icon: <ShieldCheck />, title: "Equipo de Protección", desc: "Guantes, Casco, Gafas y Calzado dieléctrico." },
                          { icon: <PowerOff />, title: "Desconexión Segura", desc: "Corte total, LOTO y verificación de tensión." },
                          { icon: <Eye />, title: "Control del Entorno", desc: "Análisis del área y eliminación de obstáculos." },
                          { icon: <Users />, title: "Coordinación de Equipo", desc: "Asignación de tareas y comunicación fluida." },
                          { icon: <AlertTriangle />, title: "Actuación ante Riesgos", desc: "Detección y parada inmediata ante peligro." }
                        ].map((rule, i) => (
                          <div key={i} className="p-8 rounded-xl bg-surface-container border border-outline-variant/10 flex flex-col items-center text-center">
                            <div className="text-[#00693E] mb-4">{rule.icon}</div>
                            <h4 className="font-bold text-on-surface text-lg mb-2">{rule.title}</h4>
                            <p className="text-sm text-on-surface-variant">{rule.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10 pt-16">
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold text-[#00693E]">Especificaciones Técnicas</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { label: "IA Generativa", val: "HeyGen (Avatar & Voz)" },
                            { label: "Diseño Visual", val: "Canva Pro" },
                            { label: "Duración Total", val: "98 Segundos" },
                            { label: "Voz del Avatar", val: "Masculina / Profesional" }
                          ].map((spec, i) => (
                            <div key={i} className="p-4 rounded-lg bg-surface-container border border-outline-variant/5">
                              <p className="text-xs font-bold uppercase tracking-widest text-[#00693E] mb-1">{spec.label}</p>
                              <p className="font-bold text-on-surface">{spec.val}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-8">
                        <h2 className="font-headline text-3xl font-bold text-[#00693E]">Resultado Final</h2>
                        <div className="p-8 rounded-2xl bg-[#00693E] text-white space-y-6 shadow-xl">
                          <p className="text-lg font-headline italic">
                            "Hemos completado la producción técnica del mini-vídeo de seguridad, integrando todas las directrices de prevención de Iberdrola."
                          </p>
                          <a 
                            href="https://youtu.be/9BIORoWmozQ" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 bg-white text-[#00693E] py-4 rounded-xl font-bold hover:scale-105 transition-all"
                          >
                            <Youtube className="w-6 h-6" /> Ver Vídeo en YouTube
                          </a>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-8 bg-surface-container-high border-t border-outline-variant/10 flex justify-center">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="bg-on-surface text-surface px-12 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all shadow-xl"
                >
                  Cerrar Informe
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
