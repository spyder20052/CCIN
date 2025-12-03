import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, X, Phone, Mail, MapPin, ChevronRight,
  HardHat, Ruler, Building2, CheckCircle2, ArrowRight,
  Facebook, Linkedin, Instagram, ArrowUpRight, Filter, Star, Quote, Send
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
  { name: 'Accueil', path: '/' },
  { name: 'À propos', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Réalisations', path: '/projects' },
  { name: 'Contact', path: '/contact' },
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
    location: "Cotonou, Bénin",
    year: "2023",
    budget: "450M FCFA",
    duration: "12 mois",
    description: "Complexe résidentiel haut standing de 24 appartements avec piscine et espaces verts."
  },
  {
    title: "Centre Commercial Horizon",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    location: "Abomey-Calavi, Bénin",
    year: "2023",
    budget: "1.2B FCFA",
    duration: "18 mois",
    description: "Centre commercial moderne de 5000m² avec 50 boutiques et parking de 200 places."
  },
  {
    title: "Pont de la Rive",
    category: "Génie Civil",
    image: "https://images.unsplash.com/photo-1545558014-a1592867f213?auto=format&fit=crop&q=80&w=1200",
    location: "Porto-Novo, Bénin",
    year: "2022",
    budget: "800M FCFA",
    duration: "24 mois",
    description: "Pont routier de 350m reliant les deux rives de la lagune."
  },
  {
    title: "Usine Textile BENATEX",
    category: "Industriel",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&q=80&w=1200",
    location: "Cotonou, Bénin",
    year: "2023",
    budget: "2.5B FCFA",
    duration: "20 mois",
    description: "Complexe industriel avec hall de production de 8000m² et bureaux administratifs."
  },
  {
    title: "Hôtel Royal Plaza",
    category: "Hospitalité",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200",
    location: "Cotonou, Bénin",
    year: "2022",
    budget: "1.8B FCFA",
    duration: "22 mois",
    description: "Hôtel 5 étoiles de 120 chambres avec restaurant, spa et centre de conférence."
  },
  {
    title: "École Primaire Le Savoir",
    category: "Éducation",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1200",
    location: "Parakou, Bénin",
    year: "2023",
    budget: "300M FCFA",
    duration: "10 mois",
    description: "Établissement scolaire moderne avec 18 salles de classe, bibliothèque et terrain de sport."
  },
  {
    title: "Ministère de l'Économie",
    category: "Institutionnel",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    location: "Cotonou, Bénin",
    year: "2022",
    budget: "3.2B FCFA",
    duration: "30 mois",
    description: "Immeuble administratif de 8 étages avec infrastructures modernes et sécurité renforcée."
  },
  {
    title: "Villa Moderne Akpakpa",
    category: "Habitat",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    location: "Cotonou, Bénin",
    year: "2023",
    budget: "85M FCFA",
    duration: "8 mois",
    description: "Villa contemporaine R+1 avec 5 chambres, piscine et système domotique."
  },
  {
    title: "Station-Service Shell",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
    location: "Calavi, Bénin",
    year: "2023",
    budget: "180M FCFA",
    duration: "6 mois",
    description: "Station-service complète avec boutique, lavage auto et système de gestion moderne."
  }
];

// --- Extracted Components ---

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled || location.pathname !== '/' ? 'bg-[#03142b]/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent py-6'}`}>
      <Container>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 cursor-pointer group">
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
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:text-[#F26C22] relative group ${location.pathname === link.path ? 'text-[#F26C22]' : 'text-white'}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-0 h-0.5 bg-[#F26C22] transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-2 text-sm font-bold uppercase tracking-widest bg-[#F26C22] text-white hover:bg-[#d95a14] transition-all transform hover:-translate-y-1 clip-path-slant">
              Devis Gratuit
            </Link>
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
            <Link
              key={link.path}
              to={link.path}
              className="text-3xl font-black text-white uppercase tracking-tighter hover:text-[#F26C22] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest bg-[#F26C22] text-white hover:bg-[#d95a14] transition-all mt-8 clip-path-slant">
            Demander un devis
          </Link>
        </div>
      </div>
    </header>
  );
};

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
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
              <Button variant="primary" onClick={() => navigate('/projects')} icon={ArrowRight}>
                Nos Réalisations
              </Button>
              <Button variant="outlineWhite" onClick={() => navigate('/contact')}>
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

      {/* About Preview */}
      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[#F26C22] translate-x-4 translate-y-4"></div>
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000"
                alt="About Us"
                className="relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Qui sommes-nous ?</h2>
              <h3 className="text-4xl font-black text-[#03142b] uppercase mb-6">L'Expertise au service de vos ambitions</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                CCIN est bien plus qu'une entreprise de construction. Nous sommes des partenaires engagés dans la réussite de vos projets. Avec une équipe multidisciplinaire et une maîtrise parfaite des normes internationales, nous garantissons des ouvrages pérennes et sécurisés.
              </p>
              <ul className="space-y-3 mb-8">
                {["Certification ISO 9001:2015", "Équipes formées en continu", "Respect des délais contractuels"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-[#03142b]">
                    <CheckCircle2 className="text-[#F26C22]" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" onClick={() => navigate('/about')}>
                Découvrir notre histoire
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Services Preview */}
      <Section dark>
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Nos Expertises</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase">Ce que nous faisons</h3>
            </div>
            <Button variant="outlineWhite" onClick={() => navigate('/services')} className="mt-6 md:mt-0">
              Tout voir
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="group relative h-96 bg-gray-800 overflow-hidden cursor-pointer border border-white/10 hover:border-[#F26C22]" onClick={() => navigate('/services')}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03142b] via-[#03142b]/50 to-transparent"></div>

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

      {/* Featured Projects */}
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Réalisations Récentes</h2>
            <h3 className="text-4xl font-black text-[#03142b] uppercase">Nos Signatures</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <div key={idx} className="group cursor-pointer" onClick={() => navigate('/projects')}>
                <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-[#03142b] text-white px-3 py-1 text-xs font-bold uppercase">
                    {project.category}
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-[#03142b] uppercase mb-2 group-hover:text-[#F26C22] transition-colors">{project.title}</h4>
                <p className="text-gray-500 mb-4 line-clamp-2">{project.description}</p>
                <div className="flex items-center text-[#F26C22] font-bold uppercase text-sm tracking-widest group-hover:translate-x-2 transition-transform">
                  Voir le projet <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="primary" onClick={() => navigate('/projects')}>
              Voir tous les projets
            </Button>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Témoignages</h2>
            <h3 className="text-4xl font-black text-[#03142b] uppercase">La parole à nos clients</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Marc DOSSOU", role: "DG, Immobilier Plus", text: "Une rigueur exemplaire. CCIN a su livrer notre complexe résidentiel avec 2 semaines d'avance.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" },
              { name: "Aline KOUASSI", role: "Directrice, École Le Savoir", text: "La sécurité et la qualité des finitions sont impressionnantes. Nos élèves étudient dans un cadre idéal.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
              { name: "Paul AKINDES", role: "Promoteur Industriel", text: "Leur expertise technique nous a permis d'optimiser les coûts de structure sans compromettre la qualité.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" }
            ].map((testi, i) => (
              <div key={i} className="bg-white p-8 shadow-lg relative mt-8">
                <div className="absolute -top-8 left-8 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img src={testi.img} alt={testi.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-8 right-8 text-[#F26C22]/20">
                  <Quote size={40} />
                </div>
                <div className="mt-8 mb-6">
                  <div className="flex text-[#F26C22] mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-600 italic leading-relaxed">"{testi.text}"</p>
                </div>
                <div>
                  <div className="font-bold text-[#03142b] uppercase">{testi.name}</div>
                  <div className="text-xs text-[#F26C22] font-bold tracking-widest">{testi.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Partners */}
      <Section dark className="!py-16 border-t border-white/10">
        <Container>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder Logos */}
            {["Banque Mondiale", "BOAD", "Ministère du Cadre de Vie", "Ordre des Architectes"].map((partner, i) => (
              <div key={i} className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter hover:text-[#F26C22] transition-colors cursor-default">
                {partner}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-[#F26C22] text-white">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-2">Un projet en tête ?</h2>
              <p className="text-white/80 text-lg">Discutons de vos ambitions et construisons l'avenir ensemble.</p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/contact')} className="whitespace-nowrap">
              Demander un Devis
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
};

const AboutPage = () => (
  <div className="pt-20">
    {/* Hero Section */}
    <Section dark className="min-h-[60vh] flex items-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541976544383-304bd136f355?auto=format&fit=crop&q=80&w=2000"
          alt="About Hero"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#03142b] via-[#03142b]/90 to-transparent"></div>
      </div>
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black mb-8 uppercase text-white">
            L'Art de <span className="text-[#F26C22]">Bâtir</span> l'Avenir
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Depuis plus de 15 ans, CCIN redéfinit les standards de la construction au Bénin et dans la sous-région. Notre approche combine rigueur technique, innovation technologique et vision architecturale audacieuse.
          </p>
        </div>
      </Container>
    </Section>

    {/* Our Story */}
    <Section>
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-[#F26C22] translate-x-4 translate-y-4"></div>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
              alt="History of CCIN"
              className="relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Notre Histoire</h2>
            <h3 className="text-4xl font-black text-[#03142b] uppercase mb-6">Une Vision, Une Réalité</h3>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Fondée en 2008 par une équipe d'ingénieurs passionnés, la Compagnie de Construction et d'Ingénierie du Bénin (CCIN) est née d'une ambition simple : offrir des infrastructures de classe mondiale en Afrique de l'Ouest.
              </p>
              <p>
                De nos débuts modestes sur des chantiers résidentiels à la réalisation de complexes industriels majeurs, nous avons toujours placé la qualité et la sécurité au cœur de nos actions. Aujourd'hui, CCIN est un acteur incontournable du BTP, reconnu pour son expertise technique et sa capacité à gérer des projets complexes.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-black text-[#F26C22]">2008</div>
                  <div className="text-xs uppercase font-bold">Fondation</div>
                </div>
                <div className="h-10 w-[1px] bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-black text-[#F26C22]">150+</div>
                  <div className="text-xs uppercase font-bold">Collaborateurs</div>
                </div>
                <div className="h-10 w-[1px] bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-black text-[#F26C22]">6</div>
                  <div className="text-xs uppercase font-bold">Pays</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>

    {/* Values */}
    <Section dark>
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Nos Valeurs</h2>
          <h3 className="text-4xl font-black text-white uppercase">Ce qui nous guide</h3>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { title: "Excellence", desc: "Nous visons la perfection dans chaque détail, sans compromis sur la qualité.", icon: CheckCircle2 },
            { title: "Innovation", desc: "Nous adoptons les dernières technologies pour des constructions durables et intelligentes.", icon: Ruler },
            { title: "Sécurité", desc: "La sécurité de nos équipes et de nos ouvrages est notre priorité absolue.", icon: HardHat },
            { title: "Intégrité", desc: "Transparence et honnêteté sont les fondements de nos relations clients.", icon: Building2 }
          ].map((val, i) => (
            <div key={i} className="bg-white/5 p-8 border border-white/10 hover:bg-[#F26C22] transition-colors group">
              <val.icon size={40} className="text-[#F26C22] mb-6 group-hover:text-white transition-colors" />
              <h4 className="text-xl font-bold text-white mb-4 uppercase">{val.title}</h4>
              <p className="text-gray-400 group-hover:text-white/90 transition-colors">{val.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    {/* Team */}
    <Section>
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Notre Équipe</h2>
          <h3 className="text-4xl font-black text-[#03142b] uppercase">Les Experts CCIN</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Jean-Marc KOFFI", role: "Directeur Général", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
            { name: "Sarah ALAO", role: "Directrice Technique", img: "https://images.unsplash.com/photo-1573496359-136d475583dc?auto=format&fit=crop&q=80&w=400" },
            { name: "David MENSAH", role: "Chef de Projets", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" }
          ].map((member, i) => (
            <div key={i} className="group relative overflow-hidden">
              <img src={member.img} alt={member.name} className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-[#03142b]/90 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-xl font-bold text-white uppercase">{member.name}</h4>
                <p className="text-[#F26C22] text-sm font-bold tracking-widest">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  </div>
);

const ServicesPage = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-[#03142b] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        <Container>
          <h1 className="text-5xl font-black text-white uppercase mb-6">Nos Services</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Solutions intégrales pour infrastructures complexes, de la conception à la réalisation.</p>
        </Container>
      </div>

      {/* Services List */}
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
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed border-l-4 border-[#F26C22] pl-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8 text-gray-600">
                    {["Étude de faisabilité complète", "Respect strict des normes internationales", "Suivi en temps réel du chantier", "Garantie décennale incluse"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#F26C22] rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" onClick={() => navigate('/contact')}>
                    Demander une étude
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Methodology / Process */}
      <Section dark>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Notre Méthodologie</h2>
            <h3 className="text-4xl font-black text-white uppercase">Comment nous travaillons</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-white/10 -z-0"></div>

            {[
              { step: "01", title: "Analyse", desc: "Étude approfondie de vos besoins et contraintes techniques." },
              { step: "02", title: "Conception", desc: "Élaboration de plans détaillés et solutions innovantes." },
              { step: "03", title: "Exécution", desc: "Construction rigoureuse avec contrôle qualité permanent." },
              { step: "04", title: "Livraison", desc: "Remise des clés et suivi post-livraison garanti." }
            ].map((phase, i) => (
              <div key={i} className="relative z-10 bg-[#03142b] p-6 border border-white/10 hover:border-[#F26C22] transition-colors group text-center">
                <div className="w-24 h-24 mx-auto bg-[#020d1c] rounded-full flex items-center justify-center border-4 border-[#F26C22] mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(242,108,34,0.3)]">
                  <span className="text-3xl font-black text-white">{phase.step}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-4 uppercase">{phase.title}</h4>
                <p className="text-gray-400">{phase.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-[#F26C22] text-white">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-2">Prêt à démarrer ?</h2>
              <p className="text-white/80 text-lg">Nos experts sont à votre disposition pour une consultation gratuite.</p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/contact')} className="whitespace-nowrap">
              Contacter un Expert
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
};

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const categories = ['Tous', 'Habitat', 'Commercial', 'Industriel', 'Génie Civil', 'Hospitalité', 'Éducation', 'Institutionnel'];

  const filteredProjects = selectedCategory === 'Tous'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <div className="bg-[#03142b] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-10"></div>
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-black uppercase mb-6">Nos Réalisations</h1>
            <p className="text-xl text-gray-400">Plus de 100 projets réalisés avec excellence à travers le Bénin et l'Afrique de l'Ouest</p>
          </div>
        </Container>
      </div>

      {/* Filter Section */}
      <Section className="bg-gray-50 !py-12">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="text-[#F26C22]" size={20} />
              <span className="font-bold text-[#03142b] uppercase">Filtrer par catégorie:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-all ${selectedCategory === cat
                    ? 'bg-[#F26C22] text-white'
                    : 'bg-white text-[#03142b] border-2 border-gray-200 hover:border-[#F26C22]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Projects Grid */}
      <Section>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <div key={idx} className="group relative overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03142b] via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 bg-[#F26C22] text-white px-3 py-1 text-xs font-bold uppercase">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black text-[#03142b] uppercase mb-3 group-hover:text-[#F26C22] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center text-gray-500">
                      <MapPin size={14} className="mr-2 text-[#F26C22]" />
                      {project.location}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Année: <strong className="text-[#03142b]">{project.year}</strong></span>
                      <span className="text-gray-600">Durée: <strong className="text-[#03142b]">{project.duration}</strong></span>
                    </div>
                    <div className="text-gray-600">Budget: <strong className="text-[#F26C22]">{project.budget}</strong></div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <button className="flex items-center text-[#03142b] font-bold uppercase text-sm hover:text-[#F26C22] transition-colors group">
                      Voir le projet
                      <ArrowUpRight size={16} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Aucun projet trouvé dans cette catégorie</p>
            </div>
          )}
        </Container>
      </Section>

      {/* CTA Section */}
      <Section dark>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-black text-white uppercase mb-6">
              Votre projet sera notre prochaine <span className="text-[#F26C22]">Référence</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Confiez-nous votre projet et bénéficiez de notre expertise reconnue
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest bg-[#F26C22] text-white hover:bg-[#d95a14] transition-all clip-path-slant">
              Demander un Devis Gratuit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
};

const ContactPage = () => (
  <div className="pt-20">
    {/* Hero / Intro */}
    <Section className="bg-gray-50 pb-0">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black text-[#03142b] uppercase mb-6">Parlons de votre <span className="text-[#F26C22]">Projet</span></h1>
          <p className="text-xl text-gray-600">
            Nos équipes sont prêtes à relever vos défis. Contactez-nous pour une consultation technique ou un devis personnalisé.
          </p>
        </div>
      </Container>
    </Section>

    <Section className="bg-gray-50 pt-0">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Téléphone", val: "+229 01 00 00 00", sub: "Lun-Ven, 8h-18h" },
                { icon: Mail, label: "Email", val: "contact@ccin-benin.com", sub: "Réponse sous 24h" },
                { icon: MapPin, label: "Siège Social", val: "Cotonou, Bénin", sub: "Quartier Haie Vive" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 bg-white shadow-sm border-l-4 border-[#F26C22] hover:shadow-md transition-shadow">
                  <div className="p-4 bg-[#03142b] text-white">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">{item.label}</div>
                    <div className="text-xl font-bold text-[#03142b]">{item.val}</div>
                    <div className="text-sm text-gray-400">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 h-[300px] w-full relative group overflow-hidden border-2 border-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000"
                alt="Map Location"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#03142b]/20 group-hover:bg-transparent transition-colors">
                <Button variant="primary" icon={MapPin}>
                  Voir sur Google Maps
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#F26C22] transform rotate-45 translate-x-10 -translate-y-10"></div>
            <h3 className="text-2xl font-black text-[#03142b] uppercase mb-8">Envoyez-nous un message</h3>
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Nom</label>
                  <input type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors" placeholder="Votre Nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Prénom</label>
                  <input type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors" placeholder="Votre Prénom" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Email</label>
                <input type="email" className="w-full bg-gray-50 border-b-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors" placeholder="email@exemple.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Sujet</label>
                <select className="w-full bg-gray-50 border-b-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors">
                  <option>Demande de Devis</option>
                  <option>Renseignements</option>
                  <option>Partenariat</option>
                  <option>Recrutement</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-[#03142b]">Message</label>
                <textarea rows="4" className="w-full bg-gray-50 border-b-2 border-gray-200 focus:border-[#F26C22] px-4 py-3 outline-none transition-colors" placeholder="Détaillez votre demande..."></textarea>
              </div>
              <Button variant="primary" className="w-full">
                Envoyer le Message
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>

    {/* FAQ Section */}
    <Section dark>
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">FAQ</h2>
          <h3 className="text-4xl font-black text-white uppercase">Questions Fréquentes</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { q: "Intervenez-vous hors de Cotonou ?", a: "Oui, nous intervenons sur toute l'étendue du territoire béninois et dans la sous-région ouest-africaine." },
            { q: "Proposez-vous des devis gratuits ?", a: "Absolument. Tous nos devis sont gratuits et détaillés, fournis sous 48h après visite ou étude du dossier." },
            { q: "Quelles sont vos garanties ?", a: "Nous offrons une garantie décennale sur tous nos ouvrages de construction, ainsi qu'une garantie de parfait achèvement." },
            { q: "Gérez-vous les démarches administratives ?", a: "Oui, nous pouvons vous accompagner dans l'obtention des permis de construire et autres autorisations nécessaires." }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 p-6 border border-white/10 hover:border-[#F26C22] transition-colors">
              <h4 className="text-lg font-bold text-white mb-3 flex items-start">
                <span className="text-[#F26C22] mr-2">Q.</span> {item.q}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed pl-6">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  </div>
);

const Footer = () => (
  <footer className="bg-[#020d1c] text-white pt-0 pb-12 border-t border-white/5 relative overflow-hidden">
    <div className="absolute inset-0 bg-blueprint opacity-5"></div>

    {/* Pre-footer CTA Banner */}
    <div className="bg-[#F26C22] py-12 relative z-10 transform -skew-y-1 origin-top-left -mt-6 mb-20">
      <Container className="transform skew-y-1">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <Mail size={32} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase">Restez Informé</h3>
              <p className="text-white/90">Abonnez-vous à notre newsletter pour suivre nos actualités.</p>
            </div>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="Votre email professionnel"
              className="bg-white text-[#03142b] px-6 py-3 outline-none font-bold placeholder:font-normal placeholder:text-gray-400 w-full md:w-80"
            />
            <button className="bg-[#03142b] text-white px-6 py-3 hover:bg-black transition-colors">
              <Send size={20} />
            </button>
          </div>
        </div>
      </Container>
    </div>

    <Container className="relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex font-black text-5xl tracking-tighter italic mb-6">
            <span className="text-white">JC</span>
            <span className="text-[#F26C22]">I</span>
            <span className="text-white">N</span>
          </div>
          <p className="text-gray-400 max-w-md leading-relaxed mb-8">
            Excellence opérationnelle et rigueur technique. Nous construisons l'avenir avec des fondations solides et une vision durable.
          </p>

          <div className="mb-8">
            <h5 className="text-xs font-bold uppercase tracking-widest text-[#F26C22] mb-4">Nos Certifications</h5>
            <div className="flex gap-4 opacity-70 grayscale hover:grayscale-0 transition-all">
              {/* Certification Placeholders */}
              <div className="border border-white/20 px-3 py-1 text-xs font-bold">ISO 9001</div>
              <div className="border border-white/20 px-3 py-1 text-xs font-bold">ISO 14001</div>
              <div className="border border-white/20 px-3 py-1 text-xs font-bold">OHSAS 18001</div>
            </div>
          </div>

          <div className="flex gap-4">
            {[Facebook, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-[#F26C22] transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold uppercase tracking-widest mb-8 text-[#F26C22]">Navigation</h4>
          <ul className="space-y-4 text-gray-400">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-white transition-colors flex items-center group">
                  <ChevronRight size={14} className="mr-2 text-[#F26C22] group-hover:translate-x-1 transition-transform" /> {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold uppercase tracking-widest mb-8 text-[#F26C22]">Contact</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start">
              <MapPin size={18} className="mr-3 text-[#F26C22] mt-1 flex-shrink-0" />
              <span>Cotonou, Bénin<br />Quartier Haie Vive, Rue 345</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-3 text-[#F26C22] flex-shrink-0" />
              <span>+229 01 00 00 00</span>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-3 text-[#F26C22] flex-shrink-0" />
              <span>contact@ccin-benin.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} CCIN. Tous droits réservés.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
          <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          <a href="#" className="hover:text-white transition-colors">Plan du Site</a>
        </div>
      </div>
    </Container>
  </footer>
);

// --- Main Component ---

export default function CCINWebsite() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white font-sans text-[#03142b] selection:bg-[#F26C22] selection:text-white">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
