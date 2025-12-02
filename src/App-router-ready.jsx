import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, X, Phone, Mail, MapPin, ChevronRight,
  HardHat, Ruler, Building2, CheckCircle2, ArrowRight,
  Facebook, Linkedin, Instagram, ArrowUpRight, Filter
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

// --- Main Component ---

export default function CCINWebsite() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (key) => {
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

      {/* Services Preview */}
      <Section id="services-preview">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[#F26C22] font-bold tracking-widest uppercase mb-2">Nos Expertises</h2>
              <h3 className="text-4xl md:text-5xl font-black text-[#03142b] uppercase">Ce que nous faisons</h3>
            </div>
            <Button variant="outline" onClick={() => navigateTo('services')} className="mt-6 md:mt-0">
              Tout voir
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
    </>
  );

  const AboutPage = () => (
    <div className="pt-20">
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
      <Section className="bg-gray-50">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h1 className="text-5xl font-black text-[#03142b] uppercase mb-8">Parlons de votre <span className="text-[#F26C22]">Projet</span></h1>
              <p className="text-xl text-gray-600 mb-12">
                Nos équipes sont prêtes à relever vos défis. Contactez-nous pour une consultation technique ou un devis.
              </p>

              <div className="space-y-8">
                {[
                  { icon: Phone, label: "Téléphone", val: "+229 01 00 00 00" },
                  { icon: Mail, label: "Email", val: "contact@ccin-benin.com" },
                  { icon: MapPin, label: "Siège Social", val: "Cotonou, Bénin - Haie Vive" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 p-6 bg-white shadow-sm border-l-4 border-[#F26C22]">
                    <div className="p-4 bg-[#03142b] text-white">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">{item.label}</div>
                      <div className="text-xl font-bold text-[#03142b]">{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#F26C22] transform rotate-45 translate-x-10 -translate-y-10"></div>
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
    </div>
  );

  // --- Footer ---

  const Footer = () => (
    <footer className="bg-[#020d1c] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-5"></div>
      <Container>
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
                <li key={link.key}>
                  <button onClick={() => navigateTo(link.key)} className="hover:text-white transition-colors flex items-center">
                    <ChevronRight size={14} className="mr-2 text-[#F26C22]" /> {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase tracking-widest mb-8 text-[#F26C22]">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-[#F26C22] mt-1" />
                <span>Cotonou, Bénin<br />Quartier Haie Vive</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-[#F26C22]" />
                <span>+229 01 00 00 00</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-[#F26C22]" />
                <span>contact@ccin-benin.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} CCIN. Tous droits réservés.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Politique de Confidentialité</a>
          </div>
        </div>
      </Container>
    </footer>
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
