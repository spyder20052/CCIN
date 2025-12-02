import React, { useState, useEffect } from 'react';
import {
  Menu, X, Phone, Mail, MapPin, ChevronRight,
  HardHat, Ruler, Building2, CheckCircle2, ArrowRight,
  Facebook, Linkedin, Instagram, ArrowUpRight
} from 'lucide-react';

// --- UI Components ---

const Section = ({ className = "", children, id, dark = false }) => (
  <section id={id} className={`py-20 md:py-32 relative overflow-hidden ${dark ? 'bg-[#03142b] text-white' : 'bg-white text-[#03142b]'} ${className}`}>
    {dark && (
      <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none"></div>
    )}
    {!dark && (
      <div className="absolute inset-0 bg-blueprint-light opacity-40 pointer-events-none"></div>
    )}
    {children}
  </section>
);

const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, variant = 'primary', className = "", onClick, icon: Icon }) => {
  const baseStyle = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1";

  const variants = {
    primary: "bg-[#F26C22] text-white hover:bg-[#d95a14] hover:shadow-[0_10px_20px_rgba(242,108,34,0.3)] clip-path-slant",
    secondary: "bg-white text-[#03142b] hover:bg-gray-100 hover:shadow-lg",
    outline: "border-2 border-[#03142b] text-[#03142b] hover:bg-[#03142b] hover:text-white",
    outlineWhite: "border-2 border-white text-white hover:bg-white hover:text-[#03142b]"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
      {Icon && <Icon className="ml-2 w-5 h-5" />}
    </button>
  );
};

// --- Data ---

const NAV_LINKS = [
  { name: 'Accueil', key: 'home' },
  { name: 'À propos', key: 'about' },
  { name: 'Services', key: 'services' },
  { name: 'Réalisations', key: 'projects' },
  { name: 'Contact', key: 'contact' },
];

const SERVICES = [
  {
    title: "Construction Neuve",
    description: "Bâtiments résidentiels, commerciaux et industriels réalisés avec une précision chirurgicale.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Contrôle & Expertise",
    description: "Audits techniques et suivi rigoureux pour garantir la conformité et la sécurité de vos ouvrages.",
    icon: CheckCircle2,
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Maîtrise d'Œuvre",
    description: "Pilotage intégral de vos chantiers : coordination, respect des délais et maîtrise des coûts.",
    icon: HardHat,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Études Techniques",
    description: "Conception structurelle et plans d'exécution pour des fondations solides et durables.",
    icon: Ruler,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000"
  }
];

const PROJECTS = [
  {
    title: "Résidence Les Palmiers",
    category: "Habitat",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    location: "Cotonou, Bénin"
  },
  {
    title: "Centre Commercial Horizon",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    location: "Abomey-Calavi, Bénin"
  },
  {
    title: "Pont de la Rive",
    category: "Génie Civil",
    image: "https://images.unsplash.com/photo-1545558014-a1592867f213?auto=format&fit=crop&q=80&w=1200",
    location: "Porto-Novo, Bénin"
  }
];

// --- Main Component ---

export default function CCINWebsite() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sync activeTab with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setActiveTab(hash);
    };

    // Set initial tab from URL
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (key) => {
    window.location.hash = key;
    setActiveTab(key);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Header ---
  const Header = () => (
    <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled || activeTab !== 'home' ? 'bg-[#03142b]/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent py-6'}`}>
      <Container>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigateTo('home')}>
            <div className="relative">
              <div className="flex font-black text-4xl tracking-tighter italic transform -skew-x-12">
                <span className="text-white">JC</span>
                <span className="text-[#F26C22]">I</span>
                <span className="text-white">N</span>
              </div>
              {/* Crane Graphic */}
              <div className="absolute -top-2 -right-4 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="#F26C22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 22h20" />
                  <path d="M12 2v20" />
                  <path d="M12 6h8l-4 4" />
                  <path d="M12 6L8 10" />
                </svg>
              </div>
            </div>
            <div className="hidden md:block border-l-2 border-[#F26C22] pl-3">
              <p className="text-white font-bold text-xs leading-tight uppercase tracking-widest">Construction &</p>
              <p className="text-gray-400 text-[10px] tracking-[0.2em] uppercase">Contrôle</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.key}
                onClick={() => navigateTo(link.key)}
                className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:text-[#F26C22] relative group ${activeTab === link.key ? 'text-[#F26C22]' : 'text-white'
                  }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-0 h-0.5 bg-[#F26C22] transition-all duration-300 group-hover:w-full ${activeTab === link.key ? 'w-full' : ''}`}></span>
              </button>
            ))}
            <Button variant="primary" onClick={() => navigateTo('contact')} className="ml-6 !py-2 !px-6">
              Devis Gratuit
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-white p-2 hover:text-[#F26C22] transition-colors">
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#03142b] z-40 transform transition-transform duration-500 lg:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.key}
              onClick={() => navigateTo(link.key)}
              className="text-3xl font-black text-white uppercase tracking-tighter hover:text-[#F26C22] transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button variant="primary" onClick={() => navigateTo('contact')} className="mt-8">
            Demander un devis
          </Button>
        </div>
      </div>
    </header>
  );

  // --- Page Components ---

  const HomePage = () => (
    <>
      {/* Hero Section */}
      <div id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03142b]/90 via-[#03142b]/60 to-[#03142b]/30"></div>
          <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        </div>

        <Container className="relative z-10 pt-20 text-center md:text-left">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F26C22]/10 border border-[#F26C22] text-[#F26C22] text-xs font-bold uppercase tracking-[0.2em] mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#F26C22] rounded-full animate-pulse"></span>
              Leader en Construction & Contrôle
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 uppercase tracking-tighter">
              Bâtir <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26C22] to-orange-500">L'Excellence</span><br />
              Sans Compromis
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
              CCIN transforme vos visions en infrastructures durables. Une expertise technique de pointe pour des projets qui défient le temps.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
              <Button variant="primary" onClick={() => navigateTo('projects')} icon={ArrowRight}>
                Nos Réalisations
              </Button>
              <Button variant="outlineWhite" onClick={() => navigateTo('contact')}>
                Nous Contacter
              </Button>
            </div>
          </div>
        </Container>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[#F26C22] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="bg-[#F26C22] py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-10 mix-blend-multiply"></div>
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { val: "15+", label: "Années d'Expérience" },
              { val: "100+", label: "Projets Livrés" },
              { val: "50+", label: "Experts Qualifiés" },
              { val: "100%", label: "Satisfaction Client" }
            ].map((stat, i) => (
              <div key={i} className="relative group">
                <div className="text-4xl md:text-5xl font-black mb-2">{stat.val}</div>
                <div className="text-xs md:text-sm uppercase tracking-widest opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Why Choose Us */}
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Pourquoi Choisir CCIN</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#03142b] uppercase">Notre Engagement Excellence</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle2,
                title: "Normes Internationales",
                desc: "Respect strict des standards ISO 9001 et des normes de construction en vigueur."
              },
              {
                icon: HardHat,
                title: "Équipe Qualifiée",
                desc: "Ingénieurs certifiés et ouvriers spécialisés avec plus de 15 ans d'expérience."
              },
              {
                icon: Ruler,
                title: "Technologie Avancée",
                desc: "Équipements modernes et techniques de pointe pour une précision optimale."
              },
              {
                icon: Building2,
                title: "Projets Complexes",
                desc: "Expertise dans les infrastructures de grande envergure et projets techniques."
              },
              {
                icon: CheckCircle2,
                title: "Respect des Délais",
                desc: "Planning rigoureux et gestion proactive garantissant la livraison à temps."
              },
              {
                icon: HardHat,
                title: "Sécurité Maximale",
                desc: "Protocoles QHSE stricts pour la protection de tous les intervenants."
              }
            ].map((item, i) => (
              <div key={i} className="group relative bg-white p-8 border-l-4 border-transparent hover:border-[#F26C22] hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#03142b] flex items-center justify-center mb-6 group-hover:bg-[#F26C22] transition-colors">
                  <item.icon className="text-white" size={28} />
                </div>
                <h4 className="text-xl font-bold text-[#03142b] mb-3 uppercase">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services Preview */}
      <Section id="services-preview" dark>
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Nos Expertises</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase">Ce que nous faisons</h3>
            </div>
            <Button variant="outlineWhite" onClick={() => navigateTo('services')} className="mt-6 md:mt-0">
              Voir tous les services
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="group relative h-96 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => navigateTo('services')}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03142b] via-[#03142b]/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>

                <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="w-12 h-12 bg-[#F26C22] flex items-center justify-center mb-4 text-white">
                    <service.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 uppercase">{service.title}</h4>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="mt-4 w-8 h-1 bg-[#F26C22] transition-all duration-500 group-hover:w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process Section */}
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Notre Méthodologie</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#03142b] uppercase">Comment nous travaillons</h3>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Analyse", desc: "Étude approfondie de vos besoins et contraintes techniques" },
              { step: "02", title: "Conception", desc: "Plans détaillés et modélisation 3D de votre projet" },
              { step: "03", title: "Réalisation", desc: "Exécution avec contrôle qualité à chaque étape" },
              { step: "04", title: "Livraison", desc: "Réception des travaux et garantie décennale" }
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className="text-8xl font-black text-[#F26C22] opacity-10 mb-4 group-hover:opacity-20 transition-opacity">{item.step}</div>
                <div className="relative -mt-16 mb-6">
                  <div className="w-20 h-20 bg-[#03142b] mx-auto flex items-center justify-center text-white text-3xl font-black border-4 border-white shadow-lg group-hover:bg-[#F26C22] transition-colors">
                    {item.step}
                  </div>
                </div>
                <h4 className="text-2xl font-black text-[#03142b] mb-3 uppercase">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#F26C22]"></div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Latest Projects */}
      <Section dark>
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Portfolio</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase">Projets Récents</h3>
            </div>
            <Button variant="outlineWhite" onClick={() => navigateTo('projects')} className="mt-6 md:mt-0">
              Voir toutes les réalisations
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <div key={idx} className="group relative overflow-hidden bg-white cursor-pointer" onClick={() => navigateTo('projects')}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 bg-white">
                  <div className="text-[#F26C22] text-xs font-bold uppercase tracking-widest mb-2">{project.category}</div>
                  <h4 className="text-xl font-black text-[#03142b] uppercase mb-2 group-hover:text-[#F26C22] transition-colors">{project.title}</h4>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin size={14} className="mr-1" /> {project.location}
                  </div>
                  <div className="w-12 h-1 bg-[#F26C22] group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Témoignages</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#03142b] uppercase">Ce que disent nos clients</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Mohamed KANTE",
                role: "Directeur, Société Immobilière",
                text: "CCIN a réalisé notre complexe résidentiel avec un professionnalisme exemplaire. Respect des délais et qualité irréprochable."
              },
              {
                name: "Fatou DIOP",
                role: "Chef de Projet, Ministère des Infrastructures",
                text: "Une équipe technique de haut niveau. Leur expertise nous a permis de mener à bien un projet d'envergure nationale."
              },
              {
                name: "Jean-Pierre MENSAH",
                role: "PDG, Groupe Industriel",
                text: "Nos installations industrielles ont été construites dans les normes les plus strictes. Je recommande vivement CCIN."
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 shadow-lg border-t-4 border-[#F26C22] relative">
                <div className="text-6xl text-[#F26C22] opacity-20 font-serif absolute top-4 right-6">"</div>
                <p className="text-gray-700 mb-6 leading-relaxed relative z-10 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#03142b] rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-[#03142b]">{testimonial.name}</h5>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Partners & Certifications */}
      <Section className="bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Partenaires & Certifications</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#03142b] uppercase">Ils nous font confiance</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {["ISO 9001:2015", "QHSE", "BTP Agrément", "Ministère", "Banque Mondiale", "UN Habitat"].map((partner, i) => (
              <div key={i} className="bg-white p-6 flex items-center justify-center border border-gray-200 hover:border-[#F26C22] hover:shadow-lg transition-all group">
                <div className="text-center">
                  <Building2 className="mx-auto mb-2 text-gray-400 group-hover:text-[#F26C22] transition-colors" size={32} />
                  <p className="text-xs font-bold text-gray-600 group-hover:text-[#03142b] transition-colors">{partner}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );

  const AboutPage = () => (
    <div id="about" className="pt-20">
      <Section dark className="min-h-[50vh] flex items-center">
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-black mb-8 uppercase">
                L'Art de <span className="text-[#F26C22]">Bâtir</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                Depuis plus de 15 ans, CCIN redéfinit les standards de la construction au Bénin. Notre approche combine rigueur technique et vision architecturale.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {["Innovation", "Sécurité", "Durabilité", "Précision"].map((val, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#F26C22]" />
                    <span className="font-bold uppercase tracking-wider">{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[#F26C22] translate-x-4 translate-y-4"></div>
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
                alt="About CCIN"
                className="relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
              />
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );

  const ServicesPage = () => (
    <div className="pt-20">
      <div className="bg-[#03142b] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        <Container>
          <h1 className="text-5xl font-black text-white uppercase mb-6">Nos Services</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Solutions intégrales pour infrastructures complexes.</p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="space-y-24">
            {SERVICES.map((service, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 relative group">
                  <div className="absolute -inset-4 bg-[#F26C22]/10 transform rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="relative w-full h-[400px] object-cover shadow-xl grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-[#03142b] text-white">
                      <service.icon size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-[#03142b] uppercase">{service.title}</h2>
                  </div>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed border-l-4 border-[#F26C22] pl-6">
                    {service.description}
                  </p>
                  <Button variant="outline" onClick={() => navigateTo('contact')}>
                    Demander une étude
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );

  const ProjectsPage = () => (
    <div className="pt-20">
      <div className="bg-[#03142b] py-24 text-center relative">
        <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        <Container>
          <h1 className="text-5xl font-black text-white uppercase mb-6">Nos Réalisations</h1>
          <p className="text-xl text-gray-400">Une galerie de nos projets les plus emblématiques.</p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div key={idx} className="group relative overflow-hidden bg-[#03142b]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#03142b] via-transparent to-transparent opacity-90"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="text-[#F26C22] text-xs font-bold uppercase tracking-widest mb-2">{project.category}</div>
                  <h3 className="text-2xl font-black text-white uppercase mb-1">{project.title}</h3>
                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <MapPin size={14} className="mr-1" /> {project.location}
                  </div>
                  <div className="w-full h-[1px] bg-white/20 mb-4"></div>
                  <button className="flex items-center text-white text-sm font-bold uppercase tracking-widest hover:text-[#F26C22] transition-colors">
                    Voir le projet <ArrowUpRight size={16} className="ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );

  const ContactPage = () => (
    <div className="pt-20">
      {/* Hero Banner */}
      <div className="bg-[#03142b] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-5xl font-black uppercase mb-6">Contactez-nous</h1>
            <p className="text-xl text-gray-400">Notre équipe est à votre disposition pour répondre à vos questions et étudier vos projets</p>
          </div>
        </Container>
      </div>

      {/* Contact Info Cards */}
      <Section className="bg-white -mt-12">
        <Container>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Phone,
                title: "Téléphone",
                info: ["+229 01 00 00 00", "+229 97 00 00 00"],
                subtext: "Du lundi au vendredi, 8h - 18h"
              },
              {
                icon: Mail,
                title: "Email",
                info: ["contact@ccin-benin.com", "devis@ccin-benin.com"],
                subtext: "Réponse sous 24h"
              },
              {
                icon: MapPin,
                title: "Adresse",
                info: ["Cotonou, Bénin", "Quartier Haie Vive, Rue 340"],
                subtext: "Visites sur rendez-vous"
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 shadow-xl border-t-4 border-[#F26C22] hover:shadow-2xl transition-all group">
                <div className="w-16 h-16 bg-[#03142b] flex items-center justify-center mb-6 group-hover:bg-[#F26C22] transition-colors">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#03142b] uppercase mb-4">{item.title}</h3>
                <div className="space-y-2 mb-4">
                  {item.info.map((line, j) => (
                    <p key={j} className="text-gray-700 font-medium">{line}</p>
                  ))}
                </div>
                <p className="text-sm text-gray-500">{item.subtext}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact Form + Info */}
      <Section className="bg-gray-50">
        <Container>
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left Column - Info */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-black text-[#03142b] uppercase mb-6">
                Parlons de votre <span className="text-[#F26C22]">Projet</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Que vous soyez un particulier, une entreprise ou une institution publique,
                notre équipe d'experts est prête à étudier votre demande et vous accompagner
                dans la réalisation de vos infrastructures.
              </p>

              {/* Office Hours */}
              <div className="bg-white p-6 shadow-md mb-8">
                <h4 className="text-lg font-bold text-[#03142b] uppercase mb-4 flex items-center">
                  <CheckCircle2 className="mr-2 text-[#F26C22]" size={20} />
                  Horaires d'Ouverture
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lundi - Vendredi</span>
                    <span className="font-bold text-[#03142b]">8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Samedi</span>
                    <span className="font-bold text-[#03142b]">9h00 - 14h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dimanche</span>
                    <span className="font-bold text-gray-400">Fermé</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#03142b] p-4 text-center text-white">
                  <div className="text-3xl font-black text-[#F26C22]">24h</div>
                  <div className="text-xs uppercase tracking-wider">Temps de réponse</div>
                </div>
                <div className="bg-[#F26C22] p-4 text-center text-white">
                  <div className="text-3xl font-black">100%</div>
                  <div className="text-xs uppercase tracking-wider">Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-3 bg-white p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F26C22] opacity-10 transform rotate-45 translate-x-16 -translate-y-16"></div>

              <h3 className="text-2xl font-bold text-[#03142b] uppercase mb-8 relative z-10">
                Demande de Devis ou Information
              </h3>

              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Nom *</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Prénom *</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                      placeholder="email@exemple.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Téléphone</label>
                    <input
                      type="tel"
                      className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                      placeholder="+229 XX XX XX XX"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Type de Projet *</label>
                  <select
                    required
                    className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="construction">Construction Neuve</option>
                    <option value="controle">Contrôle & Expertise</option>
                    <option value="maitrise">Maîtrise d'Œuvre</option>
                    <option value="etudes">Études Techniques</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Budget Estimé</label>
                  <select className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors">
                    <option value="">Sélectionnez...</option>
                    <option value="0-50">Moins de 50M FCFA</option>
                    <option value="50-100">50M - 100M FCFA</option>
                    <option value="100-500">100M - 500M FCFA</option>
                    <option value="500+">Plus de 500M FCFA</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Détails du Projet *</label>
                  <textarea
                    rows="5"
                    required
                    className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors"
                    placeholder="Décrivez votre projet en détail..."
                  ></textarea>
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="consent"
                    className="mt-1 mr-3"
                  />
                  <label htmlFor="consent" className="text-xs text-gray-600">
                    J'accepte que mes données soient utilisées pour traiter ma demande de contact.
                    <a href="#" className="text-[#F26C22] hover:underline"> Politique de confidentialité</a>
                  </label>
                </div>

                <Button variant="primary" className="w-full !py-4">
                  Envoyer la Demande
                </Button>

                <p className="text-xs text-center text-gray-500">
                  * Champs obligatoires
                </p>
              </form>
            </div>
          </div>
        </Container>
      </Section>

      {/* Map Section */}
      <div className="h-[500px] w-full relative bg-gray-300">
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#03142b]/80 backdrop-blur-sm">
          <MapPin size={64} className="text-[#F26C22] mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Notre Localisation</h3>
          <p className="text-gray-300 mb-4">Cotonou, Bénin - Quartier Haie Vive, Rue 340</p>
          <Button variant="primary">
            Voir sur Google Maps
          </Button>
        </div>
      </div>

      {/* FAQ Section */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">FAQ</h2>
              <h3 className="text-4xl font-black text-[#03142b] uppercase">Questions Fréquentes</h3>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Quels sont vos délais moyens de réalisation ?",
                  a: "Les délais varient selon la complexité du projet. En général, comptez 6 à 12 mois pour une construction neuve résidentielle, et 12 à 24 mois pour les projets commerciaux ou industriels."
                },
                {
                  q: "Proposez-vous des garanties sur vos travaux ?",
                  a: "Oui, tous nos travaux sont couverts par une garantie décennale conforme aux normes en vigueur, ainsi qu'une garantie de bon fonctionnement de 2 ans."
                },
                {
                  q: "Comment se déroule un projet de construction avec CCIN ?",
                  a: "Notre méthodologie comprend 4 étapes : Analyse (étude de faisabilité), Conception (plans et devis), Réalisation (exécution avec suivi qualité), et Livraison (réception et garanties)."
                },
                {
                  q: "Intervenez-vous en dehors de Cotonou ?",
                  a: "Oui, nous intervenons sur tout le territoire béninois et dans les pays de la sous-région (Togo, Niger, Burkina Faso) pour les projets d'envergure."
                },
                {
                  q: "Quelles certifications possédez-vous ?",
                  a: "CCIN est certifiée ISO 9001:2015 pour la qualité, dispose de l'agrément BTP du Ministère, et respecte les normes QHSE (Qualité, Hygiène, Sécurité, Environnement)."
                }
              ].map((faq, i) => (
                <div key={i} className="bg-white p-6 shadow-md border-l-4 border-[#F26C22]">
                  <h4 className="font-bold text-[#03142b] mb-3 flex items-start">
                    <ChevronRight className="text-[#F26C22] mr-2 flex-shrink-0 mt-1" size={20} />
                    {faq.q}
                  </h4>
                  <p className="text-gray-600 leading-relaxed ml-7">{faq.a}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-[#03142b] p-8 text-center text-white">
              <h4 className="text-2xl font-bold mb-4">Vous avez d'autres questions ?</h4>
              <p className="text-gray-400 mb-6">Notre équipe est là pour vous répondre</p>
              <Button variant="primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Contactez-nous
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );

  // --- Footer ---

  const Footer = () => (
    <>
      {/* Pre-Footer CTA */}
      <div className="bg-gradient-to-r from-[#03142b] via-[#03142b] to-[#020d1c] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-blueprint opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26C22] opacity-10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F26C22] opacity-5 blur-3xl rounded-full"></div>
        </div>
        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tight">
                Prêt à lancer <span className="text-[#F26C22]">votre projet</span> ?
              </h3>
              <p className="text-gray-400 text-lg max-w-2xl">
                Transformons ensemble votre vision en réalité concrète. Nos experts sont à votre écoute.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" onClick={() => navigateTo('contact')} icon={ArrowRight}>
                Obtenir un devis gratuit
              </Button>
              <Button variant="outlineWhite" onClick={() => navigateTo('about')}>
                Découvrir CCIN
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer */}
      <footer className="bg-[#020d1c] text-white pt-20 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-5"></div>

        <Container className="relative z-10">
          {/* Top Section */}
          <div className="grid md:grid-cols-12 gap-12 mb-16 pb-16 border-b border-white/10">
            {/* Company Info */}
            <div className="md:col-span-4">
              <div className="flex font-black text-5xl tracking-tighter italic mb-6 transform -skew-x-6">
                <span className="text-white">JC</span>
                <span className="text-[#F26C22]">I</span>
                <span className="text-white">N</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                Leader dans la construction et le contrôle des infrastructures au Bénin. Excellence technique,
                rigueur opérationnelle et innovation au service de vos projets les plus ambitieux.
              </p>

              {/* Certifications & Badges */}
              <div className="mb-6">
                <p className="text-xs text-[#F26C22] uppercase tracking-widest font-bold mb-3">Certifications</p>
                <div className="flex flex-wrap gap-3">
                  {["ISO 9001", "QHSE", "Agrément BTP"].map((cert, i) => (
                    <div key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-[#F26C22] hover:border-[#F26C22] transition-all cursor-pointer">
                      {cert}
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3">Suivez-nous</p>
                <div className="flex gap-3">
                  {[
                    { Icon: Facebook, label: "Facebook" },
                    { Icon: Linkedin, label: "LinkedIn" },
                    { Icon: Instagram, label: "Instagram" }
                  ].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label={social.label}
                      className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F26C22] hover:border-[#F26C22] transition-all group"
                    >
                      <social.Icon size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <h4 className="text-base font-bold uppercase tracking-widest mb-6 text-[#F26C22] relative inline-block">
                Navigation
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#F26C22]"></div>
              </h4>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map(link => (
                  <li key={link.key}>
                    <button
                      onClick={() => navigateTo(link.key)}
                      className="hover:text-[#F26C22] transition-colors flex items-center group"
                    >
                      <ChevronRight size={14} className="mr-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#F26C22]" />
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-3">
              <h4 className="text-base font-bold uppercase tracking-widest mb-6 text-[#F26C22] relative inline-block">
                Nos Services
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#F26C22]"></div>
              </h4>
              <ul className="space-y-3 text-sm">
                {SERVICES.map((service, i) => (
                  <li key={i}>
                    <button
                      onClick={() => navigateTo('services')}
                      className="text-gray-400 hover:text-[#F26C22] transition-colors flex items-start group"
                    >
                      <service.icon size={14} className="mr-2 mt-0.5 flex-shrink-0" />
                      <span className="group-hover:translate-x-1 transition-transform">{service.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="md:col-span-3">
              <h4 className="text-base font-bold uppercase tracking-widest mb-6 text-[#F26C22] relative inline-block">
                Contact
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#F26C22]"></div>
              </h4>
              <ul className="space-y-4 text-sm mb-8">
                <li className="flex items-start group">
                  <MapPin size={16} className="mr-3 text-[#F26C22] mt-1 flex-shrink-0" />
                  <span className="text-gray-400">Cotonou, Bénin<br />Quartier Haie Vive, Rue 340</span>
                </li>
                <li className="flex items-center group">
                  <Phone size={16} className="mr-3 text-[#F26C22] flex-shrink-0" />
                  <a href="tel:+22901000000" className="text-gray-400 hover:text-white transition-colors">
                    +229 01 00 00 00
                  </a>
                </li>
                <li className="flex items-center group">
                  <Mail size={16} className="mr-3 text-[#F26C22] flex-shrink-0" />
                  <a href="mailto:contact@ccin-benin.com" className="text-gray-400 hover:text-white transition-colors">
                    contact@ccin-benin.com
                  </a>
                </li>
              </ul>

              {/* Newsletter */}
              <div className="bg-white/5 p-4 border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest mb-3 text-[#F26C22]">Newsletter</p>
                <p className="text-xs text-gray-400 mb-4">Restez informé de nos actualités</p>
                <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="flex-1 bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F26C22] transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-[#F26C22] px-4 py-2 text-xs font-bold uppercase hover:bg-[#d95a14] transition-colors"
                  >
                    OK
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <div className="text-gray-500 text-center md:text-left">
              <p className="mb-2">© {new Date().getFullYear()} <span className="font-bold text-white">CCIN</span> - Construction et Contrôle des Infrastructures Neuves</p>
              <p className="text-xs">Tous droits réservés. RCCM BJ-COT-01-2025-B12-XXXXX</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-[#F26C22] transition-colors">Mentions Légales</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="hover:text-[#F26C22] transition-colors">Politique de Confidentialité</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="hover:text-[#F26C22] transition-colors">CGV</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="hover:text-[#F26C22] transition-colors">Plan du Site</a>
            </div>
          </div>

          {/* Powered By */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-gray-600">
              Designed with <span className="text-[#F26C22]">♥</span> for excellence
            </p>
          </div>
        </Container>
      </footer>
    </>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-[#03142b] selection:bg-[#F26C22] selection:text-white">
      <Header />
      <main>
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'about' && <AboutPage />}
        {activeTab === 'services' && <ServicesPage />}
        {activeTab === 'projects' && <ProjectsPage />}
        {activeTab === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}
