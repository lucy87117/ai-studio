'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ChevronLeft, 
  ChevronRight, 
  Menu, 
  X, 
  Code2, 
  Layers, 
  Palette, 
  FileCode, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  italicWord: string;
  subtitle: string;
  buttonText: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Design for',
    italicWord: 'Quiet Living',
    subtitle: "We craft intentional spaces and tactile systems that bridge the gap between architectural precision and the raw beauty of the natural world.",
    buttonText: 'Explore Portfolio',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80', // Architectural stone & wood sanctuary
  },
  {
    id: 2,
    title: 'Organic',
    italicWord: 'Grid Harmony',
    subtitle: 'Harness fluid layout architectures and responsive flex systems tuned to natural proportions, breathable margins, and tactile rhythm.',
    buttonText: 'Discover Structures',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80', // Earth-toned interior with organic light
  },
  {
    id: 3,
    title: 'Tactile',
    italicWord: 'Sass Palettes',
    subtitle: 'Customizable design tokens derived from earth clays, weathered stones, and forest botanicals for timeless brand presence.',
    buttonText: 'View Color Guides',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80', // Minimalist natural sanctuary
  }
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Auto advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#3D3B35] font-sans flex flex-col antialiased selection:bg-[#7D8471] selection:text-white">
      {/* 1. Header / Navbar in Natural Tones */}
      <header className="bg-[#F9F7F2]/90 backdrop-blur-md text-[#3D3B35] border-b border-[#E6E2D8] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7D8471] flex items-center justify-center shadow-xs font-serif font-bold text-white text-base">
              B
            </div>
            <span className="font-serif italic text-xl tracking-tight text-[#2C2B26] font-medium">
              BootstrapStudio
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-medium">
            <a 
              href="#home" 
              className="text-[#2C2B26] hover:text-[#A6705D] transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#7D8471]"
            >
              Curations
            </a>
            <a 
              href="#about" 
              className="text-[#5C5A52] hover:text-[#A6705D] transition-colors duration-150 py-1"
              onClick={(e) => {
                e.preventDefault();
                setActiveModal('About BootstrapStudio: An organic starter framework engineered for mindful, sustainable vanilla web development.');
              }}
            >
              Philosophy
            </a>
            <a 
              href="#services" 
              className="text-[#5C5A52] hover:text-[#A6705D] transition-colors duration-150 py-1"
            >
              Services
            </a>
            <a 
              href="#features" 
              className="text-[#5C5A52] hover:text-[#A6705D] transition-colors duration-150 py-1"
            >
              Archive
            </a>
            <a 
              href="#contact" 
              className="text-[#5C5A52] hover:text-[#A6705D] transition-colors duration-150 py-1"
              onClick={(e) => {
                e.preventDefault();
                setActiveModal('Connect: Inquire with our design studio at hello@bootstrapstudio.natural');
              }}
            >
              Connect
            </a>
          </nav>

          {/* Right Header Action CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => setActiveModal('Inquiry Form: Submit your project parameters for architectural review.')}
              className="px-6 py-2 rounded-full border border-[#7D8471] text-[#7D8471] text-xs uppercase tracking-widest hover:bg-[#7D8471] hover:text-white transition-all duration-200 font-medium shadow-xs"
            >
              Inquiry
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button 
            type="button"
            className="md:hidden text-[#3D3B35] hover:text-[#7D8471] p-2 rounded-lg hover:bg-[#E6E2D8]/50 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F9F7F2] px-6 pt-3 pb-6 space-y-3 border-t border-[#E6E2D8]">
            <a 
              href="#home" 
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.2em] font-medium text-[#2C2B26] bg-[#E6E2D8]/60"
              onClick={() => setMobileMenuOpen(false)}
            >
              Curations
            </a>
            <a 
              href="#about" 
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.2em] font-medium text-[#5C5A52] hover:text-[#A6705D]"
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveModal('About BootstrapStudio');
              }}
            >
              Philosophy
            </a>
            <a 
              href="#services" 
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.2em] font-medium text-[#5C5A52] hover:text-[#A6705D]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#features" 
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.2em] font-medium text-[#5C5A52] hover:text-[#A6705D]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Archive
            </a>
            <a 
              href="#contact" 
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.2em] font-medium text-[#5C5A52] hover:text-[#A6705D]"
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveModal('Contact Details');
              }}
            >
              Connect
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal('Inquiry Form');
                }}
                className="w-full py-2.5 rounded-full border border-[#7D8471] text-[#7D8471] text-xs uppercase tracking-widest text-center font-medium"
              >
                Inquiry
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section with Interactive Carousel (Natural Tones) */}
      <section id="home" className="relative w-full h-[540px] sm:h-[600px] lg:h-[660px] bg-[#2C2B26] overflow-hidden select-none">
        {/* Background Image Carousel Slides */}
        {slides.map((slide, idx) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Natural Aesthetic Architectural & Environment Image */}
            <div className="absolute inset-0 bg-[#2C2B26]">
              <Image 
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover object-center brightness-85 contrast-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Warm Earthy Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C2B26]/90 via-[#2C2B26]/50 to-[#2C2B26]/75" />

            {/* Slide Content */}
            <div className="relative h-full max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-center justify-center text-center text-[#F9F7F2] z-20 pt-4">
              {/* Eyebrow badge */}
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C4B7A0] font-medium mb-3 block">
                Collection 0{slide.id}
              </span>

              {/* Title with Serif and Terracotta Italic Accent */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif tracking-tight mb-5 leading-[1.15]">
                {slide.title} <span className="italic text-[#A6705D]">{slide.italicWord}</span>.
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-[#E6E2D8] max-w-2xl mx-auto font-light leading-relaxed mb-8">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  id="hero-cta-btn"
                  onClick={() => setActiveModal(`Hero Action: ${slide.buttonText} initiated.`)}
                  className="bg-[#7D8471] hover:bg-[#686f5c] active:bg-[#585e4e] text-white font-medium px-8 py-3.5 rounded-full text-sm transition-all duration-200 shadow-md shadow-[#2C2B26]/30 tracking-wider hover:-translate-y-0.5"
                >
                  {slide.buttonText}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('Our Process: Minimalist architectural blueprints crafted with natural precision.')}
                  className="bg-white/10 backdrop-blur-md border border-[#E6E2D8]/40 hover:bg-white/20 text-[#F9F7F2] font-medium px-8 py-3.5 rounded-full text-sm transition-all duration-200 tracking-wider hover:-translate-y-0.5"
                >
                  Our Process
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Arrow Controls */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#2C2B26]/40 hover:bg-[#2C2B26]/75 text-[#F9F7F2]/80 hover:text-white flex items-center justify-center backdrop-blur-md transition-all border border-[#E6E2D8]/20 hover:scale-105 active:scale-95 shadow-md"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#2C2B26]/40 hover:bg-[#2C2B26]/75 text-[#F9F7F2]/80 hover:text-white flex items-center justify-center backdrop-blur-md transition-all border border-[#E6E2D8]/20 hover:scale-105 active:scale-95 shadow-md"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#F9F7F2]' : 'w-5 bg-[#F9F7F2]/40 hover:bg-[#F9F7F2]/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Natural Tones Sub-Banner Metric Strip */}
      <section className="bg-white border-b border-[#E6E2D8] py-8 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-serif text-[#2C2B26]">01.</span>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-[#A6705D]">Architecture</h4>
              <p className="text-xs text-[#7D7A72] leading-relaxed">Sustainable structures that breathe with their environment.</p>
            </div>
          </div>
          <div className="hidden md:block h-10 w-[1px] bg-[#E6E2D8]" />
          <div className="flex items-center gap-4">
            <span className="text-3xl font-serif text-[#2C2B26]">02.</span>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-[#A6705D]">Interiors</h4>
              <p className="text-xs text-[#7D7A72] leading-relaxed">Bespoke tactile textures curated for spatial calm.</p>
            </div>
          </div>
          <div className="hidden md:block h-10 w-[1px] bg-[#E6E2D8]" />
          <div className="flex items-center gap-4 bg-[#F9F7F2] px-5 py-3 rounded-full border border-[#E6E2D8]">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-[#7D8471] border-2 border-[#F9F7F2]" />
              <div className="w-7 h-7 rounded-full bg-[#A6705D] border-2 border-[#F9F7F2]" />
              <div className="w-7 h-7 rounded-full bg-[#C4B7A0] border-2 border-[#F9F7F2]" />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-[#3D3B35]">Join 2,400+ curators</span>
          </div>
        </div>
      </section>

      {/* 3. Section 1: Featured Services */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Section Header with Natural Tones Eyebrow & Serif Title */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#A6705D] mb-2 block">
            Curated Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2C2B26] tracking-tight mb-3">
            Featured Services
          </h2>
          <p className="text-[#5C5A52] text-base sm:text-lg max-w-2xl mx-auto font-light">
            Explore refined, open-source architectural frameworks built for tactile longevity
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Clean Layouts */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Mockup Graphic in Natural Tone Palette */}
            <div className="h-56 bg-[#F9F7F2] border-b border-[#E6E2D8] flex items-center justify-center p-5 relative overflow-hidden">
              <div className="w-full h-full bg-white rounded-2xl border border-[#E6E2D8] shadow-xs p-3 flex flex-col justify-between transform group-hover:scale-[1.02] transition-transform duration-200">
                <div className="flex items-center justify-between border-b border-[#F0EDE6] pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A6705D] inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C4B7A0] inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#7D8471] inline-block" />
                    <span className="text-[10px] text-[#7D7A72] font-serif italic ml-2">Tactile Layouts</span>
                  </div>
                  <div className="w-12 h-2 bg-[#E6E2D8] rounded-full" />
                </div>
                
                <div className="grid grid-cols-3 gap-2 my-auto">
                  <div className="bg-[#7D8471]/10 border border-[#7D8471]/20 rounded-xl p-2">
                    <div className="w-full h-2 bg-[#7D8471]/50 rounded mb-1" />
                    <div className="w-2/3 h-1.5 bg-[#7D8471]/30 rounded" />
                  </div>
                  <div className="bg-[#F9F7F2] border border-[#E6E2D8] rounded-xl p-2">
                    <div className="w-full h-2 bg-[#C4B7A0] rounded mb-1" />
                    <div className="w-3/4 h-1.5 bg-[#E6E2D8] rounded" />
                  </div>
                  <div className="bg-[#F9F7F2] border border-[#E6E2D8] rounded-xl p-2">
                    <div className="w-full h-2 bg-[#C4B7A0] rounded mb-1" />
                    <div className="w-1/2 h-1.5 bg-[#E6E2D8] rounded" />
                  </div>
                </div>

                <div className="flex justify-between items-center bg-[#F9F7F2] p-1.5 rounded-lg text-[9px] text-[#7D7A72]">
                  <span>Flexbox Rows</span>
                  <span className="text-[#7D8471] font-semibold">100% Fluid Balance</span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-7 flex flex-col flex-grow justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A6705D] font-bold block mb-1">Grid Systems</span>
                <h3 className="text-2xl font-serif text-[#2C2B26] mb-2">
                  Clean Layouts
                </h3>
                <p className="text-[#5C5A52] text-sm leading-relaxed mb-6">
                  Fully integrated component grids built with flexible flexbox wrappers to adjust elegantly across natural viewport scales.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Clean Layouts: Explores responsive grids and tactile whitespace scaling.')}
                  className="bg-[#7D8471] hover:bg-[#686f5c] text-white text-xs uppercase tracking-widest font-medium px-5 py-2.5 rounded-full transition-all shadow-xs"
                >
                  Explore Layouts
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Modular Assets */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Glowing Botanical Matrix Graphic */}
            <div className="h-56 bg-[#2C2B26] border-b border-[#E6E2D8] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-radial from-[#7D8471]/30 via-transparent to-transparent" />
              {/* Connected organic node SVG in natural tones */}
              <svg className="w-full h-full p-6 transform group-hover:scale-105 transition-transform duration-300" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="naturalGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C4B7A0" />
                    <stop offset="50%" stopColor="#7D8471" />
                    <stop offset="100%" stopColor="#A6705D" />
                  </linearGradient>
                </defs>
                <path d="M20 120 L80 60 L150 100 L220 40 L280 90" stroke="url(#naturalGlow)" strokeWidth="2" strokeDasharray="4 2" />
                <path d="M80 60 L150 30 L220 40 L160 130 L80 60" stroke="#7D8471" strokeWidth="1.5" strokeOpacity="0.7" />
                <path d="M30 40 L80 60 L150 100 L160 130 L250 130" stroke="#C4B7A0" strokeWidth="1.5" strokeOpacity="0.5" />
                
                {/* Earth tone nodes */}
                <circle cx="80" cy="60" r="5" fill="#C4B7A0" />
                <circle cx="150" cy="100" r="6" fill="#7D8471" />
                <circle cx="220" cy="40" r="5" fill="#A6705D" />
                <circle cx="150" cy="30" r="4" fill="#C4B7A0" />
                <circle cx="160" cy="130" r="4" fill="#7D8471" />
                <circle cx="280" cy="90" r="4" fill="#A6705D" />
              </svg>
            </div>

            {/* Card Content */}
            <div className="p-7 flex flex-col flex-grow justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A6705D] font-bold block mb-1">Architecture</span>
                <h3 className="text-2xl font-serif text-[#2C2B26] mb-2">
                  Modular Assets
                </h3>
                <p className="text-[#5C5A52] text-sm leading-relaxed mb-6">
                  Designed with modular utility classes that support infinite customization. Write less code, build more dynamic prototypes.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Modular Assets: Reusable UI classes for spacing, flexbox, and color utilities.')}
                  className="bg-[#7D8471] hover:bg-[#686f5c] text-white text-xs uppercase tracking-widest font-medium px-5 py-2.5 rounded-full transition-all shadow-xs"
                >
                  View Components
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Sass Themes */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Sass Tokens & Color Palette Graphic */}
            <div className="h-56 bg-[#F9F7F2] border-b border-[#E6E2D8] flex items-center justify-center p-5 relative overflow-hidden">
              <div className="w-full h-full bg-white rounded-2xl border border-[#E6E2D8] shadow-xs p-3 flex flex-col justify-between transform group-hover:scale-[1.02] transition-transform duration-200">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold font-mono text-[#3D3B35]">$natural-tokens</span>
                  <div className="flex gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#7D8471] shadow-xs" title="Sage" />
                    <span className="w-4 h-4 rounded-full bg-[#A6705D] shadow-xs" title="Clay" />
                    <span className="w-4 h-4 rounded-full bg-[#C4B7A0] shadow-xs" title="Sand" />
                    <span className="w-4 h-4 rounded-full bg-[#2C2B26] shadow-xs" title="Charcoal" />
                  </div>
                </div>

                {/* SASS style token nodes */}
                <div className="flex items-center justify-around py-1">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#7D8471] bg-[#7D8471]/10 flex items-center justify-center">
                    <Palette className="w-5 h-5 text-[#7D8471]" />
                  </div>
                  <div className="h-0.5 w-8 bg-[#E6E2D8]" />
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#A6705D] bg-[#A6705D]/10 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-[#A6705D]" />
                  </div>
                  <div className="h-0.5 w-8 bg-[#E6E2D8]" />
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#C4B7A0] bg-[#C4B7A0]/20 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-[#7D8471]" />
                  </div>
                </div>

                <div className="bg-[#F9F7F2] rounded-lg p-1.5 text-[10px] text-[#7D7A72] font-mono flex justify-between">
                  <span>$primary: #7D8471;</span>
                  <span className="text-[#7D8471] font-bold">Compiled OK</span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-7 flex flex-col flex-grow justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A6705D] font-bold block mb-1">Color Systems</span>
                <h3 className="text-2xl font-serif text-[#2C2B26] mb-2">
                  Sass Themes
                </h3>
                <p className="text-[#5C5A52] text-sm leading-relaxed mb-6">
                  Use compiled style tokens to easily override global colors, borders, and margins directly from your primary stylesheet.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Sass Themes: Customizing SCSS variables and compiling custom brand themes.')}
                  className="bg-[#7D8471] hover:bg-[#686f5c] text-white text-xs uppercase tracking-widest font-medium px-5 py-2.5 rounded-full transition-all shadow-xs"
                >
                  Sass Integration
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 2: Product Features in Natural Tones */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-[#E6E2D8]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#A6705D] mb-2 block">
            Crafted Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2C2B26] tracking-tight mb-3">
            Product Features
          </h2>
          <p className="text-[#5C5A52] text-base sm:text-lg max-w-2xl mx-auto font-light">
            Engineered with robust infrastructure to power enduring prototypes
          </p>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: HTML5 Ready */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top HTML5 graphic */}
            <div className="h-44 bg-[#F9F7F2] border-b border-[#E6E2D8] flex items-center justify-center p-3 relative overflow-hidden">
              <div className="w-full h-full bg-white rounded-2xl border border-[#E6E2D8] shadow-xs p-3 flex flex-col items-center justify-center text-center transform group-hover:scale-[1.03] transition-transform">
                <div className="bg-[#A6705D] text-white font-mono font-bold text-xs px-3 py-1 rounded-full mb-1">
                  &lt;html&gt;5&lt;/html&gt;
                </div>
                <div className="text-[#7D7A72] font-serif italic text-xs mt-1">
                  &lt;body&gt; Semantic &lt;/body&gt;
                </div>
                <div className="flex gap-1.5 mt-2">
                  <span className="w-2.5 h-2.5 bg-[#7D8471] rounded-full inline-block" />
                  <span className="w-2.5 h-2.5 bg-[#A6705D] rounded-full inline-block" />
                  <span className="w-2.5 h-2.5 bg-[#C4B7A0] rounded-full inline-block" />
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-serif text-[#2C2B26] mb-2">
                  HTML5 Ready
                </h3>
                <p className="text-[#5C5A52] text-xs sm:text-sm leading-relaxed mb-5">
                  Clean semantic structures perfect for modern, standards-compliant web applications.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('HTML5 Ready: Semantic tags improve accessibility, readability, and structural hierarchy.')}
                  className="border border-[#7D8471] text-[#7D8471] hover:bg-[#7D8471] hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2 rounded-full transition-colors w-full text-center"
                >
                  View Spec
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Mobile First */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Multi-Device Phone Graphic */}
            <div className="h-44 bg-[#2C2B26] border-b border-[#E6E2D8] flex items-center justify-center p-3 relative overflow-hidden">
              <div className="relative w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                <div className="absolute w-16 h-28 bg-gradient-to-tr from-[#7D8471] to-[#C4B7A0] rounded-xl border border-white/20 -rotate-12 -left-1 shadow-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white/80" />
                </div>
                <div className="absolute w-20 h-32 bg-gradient-to-tr from-[#A6705D] to-[#8C5B4A] rounded-xl border border-white/30 z-10 shadow-xl flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-white/50" />
                </div>
                <div className="absolute w-16 h-28 bg-gradient-to-tr from-[#C4B7A0] to-[#A69E8D] rounded-xl border border-white/20 rotate-12 -right-1 shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white/50" />
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-serif text-[#2C2B26] mb-2">
                  Mobile First
                </h3>
                <p className="text-[#5C5A52] text-xs sm:text-sm leading-relaxed mb-5">
                  Optimized specifically for handheld devices first, scaling fluidly up to expansive displays.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Mobile First: Small viewport logic scaled progressively with fluid responsive typography.')}
                  className="border border-[#7D8471] text-[#7D8471] hover:bg-[#7D8471] hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2 rounded-full transition-colors w-full text-center"
                >
                  Docs
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Performance */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Warp Speed Rays Graphic */}
            <div className="h-44 bg-[#2C2B26] border-b border-[#E6E2D8] flex items-center justify-center relative overflow-hidden">
              <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 200 120" fill="none">
                <circle cx="100" cy="60" r="4" fill="#C4B7A0" />
                <line x1="100" y1="60" x2="20" y2="10" stroke="#7D8471" strokeWidth="2" strokeOpacity="0.8" />
                <line x1="100" y1="60" x2="180" y2="15" stroke="#A6705D" strokeWidth="2" strokeOpacity="0.8" />
                <line x1="100" y1="60" x2="10" y2="90" stroke="#C4B7A0" strokeWidth="2" strokeOpacity="0.7" />
                <line x1="100" y1="60" x2="190" y2="100" stroke="#7D8471" strokeWidth="2" strokeOpacity="0.9" />
                <line x1="100" y1="60" x2="60" y2="115" stroke="#A6705D" strokeWidth="1.5" strokeOpacity="0.6" />
                <line x1="100" y1="60" x2="140" y2="5" stroke="#C4B7A0" strokeWidth="1.5" strokeOpacity="0.7" />
                <line x1="100" y1="60" x2="5" y2="50" stroke="#7D8471" strokeWidth="2" strokeOpacity="0.8" />
                <line x1="100" y1="60" x2="195" y2="55" stroke="#A6705D" strokeWidth="2" strokeOpacity="0.8" />
              </svg>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-serif text-[#2C2B26] mb-2">
                  Performance
                </h3>
                <p className="text-[#5C5A52] text-xs sm:text-sm leading-relaxed mb-5">
                  Extremely lightweight footprints mean your pages load instantly for consumers.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Performance: Zero-dependency build footprint ensuring instant first-contentful paint.')}
                  className="border border-[#7D8471] text-[#7D8471] hover:bg-[#7D8471] hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2 rounded-full transition-colors w-full text-center"
                >
                  Speed Stats
                </button>
              </div>
            </div>
          </div>

          {/* Card 4: Accessible */}
          <div className="bg-white rounded-3xl border border-[#E6E2D8] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#C4B7A0]">
            {/* Top Shield & Padlock Graphic */}
            <div className="h-44 bg-[#F9F7F2] border-b border-[#E6E2D8] flex items-center justify-center p-3 relative overflow-hidden">
              <div className="w-20 h-24 bg-white rounded-2xl border border-[#E6E2D8] shadow-xs flex items-center justify-center relative transform group-hover:scale-105 transition-transform">
                {/* Shield with terracotta lock */}
                <div className="w-14 h-16 bg-[#7D8471] rounded-t-lg rounded-b-3xl flex items-center justify-center shadow-xs">
                  <div className="w-8 h-8 bg-[#A6705D] rounded-md flex flex-col items-center justify-center shadow-inner">
                    <div className="w-3.5 h-3.5 border-2 border-[#F9F7F2] rounded-t-full -mt-2 bg-transparent" />
                    <div className="w-1.5 h-2 bg-[#F9F7F2] rounded-full mt-0.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-serif text-[#2C2B26] mb-2">
                  Accessible
                </h3>
                <p className="text-[#5C5A52] text-xs sm:text-sm leading-relaxed mb-5">
                  Integrated ARIA attributes ensure maximum readability for screen readers.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModal('Accessibility: Certified WCAG AA high-contrast contrast ratios and keyboard focus landmarks.')}
                  className="border border-[#7D8471] text-[#7D8471] hover:bg-[#7D8471] hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2 rounded-full transition-colors w-full text-center"
                >
                  Accessibility
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer in Natural Tones */}
      <footer className="bg-[#F9F7F2] text-[#7D7A72] py-12 border-t border-[#E6E2D8] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs uppercase tracking-[0.2em]">
          <div>
            <p>© 2026 BootstrapStudio. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#A6705D] transition-colors">Journal</a>
            <a href="#" className="hover:text-[#A6705D] transition-colors">Curations</a>
            <a href="#" className="hover:text-[#A6705D] transition-colors">Archive</a>
            <a href="#" className="hover:text-[#A6705D] transition-colors">Privacy</a>
          </div>
        </div>
      </footer>

      {/* Interactive Modal / Dialog in Natural Tones */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-[#2C2B26]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#F9F7F2] rounded-3xl max-w-md w-full p-7 shadow-2xl border border-[#E6E2D8]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#7D8471] text-white flex items-center justify-center font-serif font-bold text-sm">
                  B
                </div>
                <h4 className="font-serif text-xl text-[#2C2B26]">BootstrapStudio</h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-[#7D7A72] hover:text-[#2C2B26] p-1 rounded-full hover:bg-[#E6E2D8]/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[#5C5A52] text-sm leading-relaxed mb-6 font-light">
              {activeModal}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="bg-[#7D8471] hover:bg-[#686f5c] text-white text-xs uppercase tracking-widest font-medium px-6 py-2.5 rounded-full transition-all shadow-xs"
              >
                關閉視窗 (Close)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
