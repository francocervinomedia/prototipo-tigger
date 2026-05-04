import React, { useState } from 'react';
import {
  Paintbrush,
  Hammer,
  DoorOpen,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  ShieldCheck,
  Zap,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState('en');

  // Diccionario Bilingüe para impresionar al cliente
  const content = {
    en: {
      nav: 'Prototype by GoSurge Digital',
      heroTag: 'TAMPA’S PREMIER CONSTRUCTION TEAM',
      heroTitle: 'Flawless Finishes. Dominant Results.',
      heroSub:
        'From premium painting to custom baseboards and doors. We bring the Tiger standard to every home in Tampa, FL.',
      ctaPrimary: 'Claim This Website',
      ctaSecondary: 'View Audit Report',
      pitchTitle: 'Your Brand is a Tiger. Your Digital Presence is a Kitten.',
      pitchSub:
        'You have a powerhouse logo, but running a business on a @gmail.com without a high-converting funnel is costing you $10k+ projects in Tampa.',
      pitchPoints: [
        {
          title: 'The @gmail.com Penalty',
          desc: 'High-end homeowners see a Gmail address and immediately expect discount pricing. You are losing premium bids.',
        },
        {
          title: 'Bilingual Opportunity',
          desc: '50% of Tampa speaks Spanish. This site switches languages instantly, capturing 100% of the market.',
        },
        {
          title: 'No "Call Now" Engine',
          desc: 'Your current setup relies on word-of-mouth. This landing page is built to turn cold traffic into hot leads.',
        },
      ],
      servicesTitle: 'Our Core Services',
      services: [
        {
          title: 'Premium Painting',
          desc: 'Interior and exterior finishes that redefine your space.',
        },
        {
          title: 'Custom Baseboards',
          desc: 'Flawless trim work that adds architectural value.',
        },
        {
          title: 'Door Installation',
          desc: 'Secure, beautiful entryways and interior doors.',
        },
      ],
      whyUs: 'Why Choose JJG Tiger?',
      footer: 'Prototype designed exclusively for JJG Tiger Construction.',
    },
    es: {
      nav: 'Prototipo por GoSurge Digital',
      heroTag: 'EL MEJOR EQUIPO DE CONSTRUCCIÓN EN TAMPA',
      heroTitle: 'Acabados Perfectos. Resultados Dominantes.',
      heroSub:
        'Desde pintura premium hasta zócalos y puertas a medida. Llevamos el estándar del Tigre a cada hogar en Tampa, FL.',
      ctaPrimary: 'Reclamar este Sitio',
      ctaSecondary: 'Ver Reporte de Auditoría',
      pitchTitle: 'Tu marca es un Tigre. Tu presencia digital es un Gatito.',
      pitchSub:
        'Tienes un logo espectacular, pero operar con un @gmail.com sin un embudo de alta conversión te está costando proyectos de más de $10,000 en Tampa.',
      pitchPoints: [
        {
          title: 'La Penalización del @gmail.com',
          desc: 'Los dueños de casas de lujo ven un correo Gmail y esperan precios bajos. Estás perdiendo cotizaciones premium.',
        },
        {
          title: 'Oportunidad Bilingüe',
          desc: 'El 50% de Tampa habla español. Este sitio cambia de idioma al instante, capturando el 100% del mercado.',
        },
        {
          title: 'Falta un Motor de Conversión',
          desc: 'Tu sistema actual depende del boca a boca. Esta página está diseñada para convertir tráfico frío en clientes reales.',
        },
      ],
      servicesTitle: 'Nuestros Servicios Principales',
      services: [
        {
          title: 'Pintura Premium',
          desc: 'Acabados interiores y exteriores que redefinen tu espacio.',
        },
        {
          title: 'Zócalos a Medida',
          desc: 'Trabajo de molduras impecable que añade valor arquitectónico.',
        },
        {
          title: 'Instalación de Puertas',
          desc: 'Puertas de entrada e interiores hermosas y seguras.',
        },
      ],
      whyUs: '¿Por qué elegir a JJG Tiger?',
      footer: 'Prototipo diseñado exclusivamente para JJG Tiger Construction.',
    },
  };

  const t = content[lang];
  const myEmail =
    'mailto:franco@gosurgedigital.digital?subject=JJG%20Tiger%20Construction%20-%20Website%20Inquiry';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-orange-500 selection:text-white">
      {/* GoSurge Top Banner */}
      <div className="bg-orange-600 text-white text-sm font-bold py-2 text-center uppercase tracking-widest">
        {t.nav}
      </div>

      {/* Navbar */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-3">
          {/* Logo Placeholder - Evokes the Tiger Colors */}
          <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center border-2 border-slate-300">
            <span className="font-black text-slate-950 text-xl tracking-tighter">
              JJG
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-black italic tracking-wider uppercase text-white leading-none">
              TIGER <span className="text-orange-500">CONSTRUCTION</span>
            </h1>
            <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mt-1">
              Tampa, FL
            </p>
          </div>
        </div>

        {/* Language Toggle */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-slate-900 rounded-full p-1 border border-slate-800">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                lang === 'en'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ENG
            </button>
            <button
              onClick={() => setLang('es')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                lang === 'es'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ESP
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-600/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[100px] rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-orange-500/30 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">
              {t.heroTag}
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 leading-[1.1] text-white">
            {t.heroTitle.split('.')}. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t.heroTitle.split('.')}.
            </span>
          </h2>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.heroSub}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href={myEmail}
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-lg px-8 py-4 rounded-lg flex items-center justify-center transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
            >
              {t.ctaPrimary} <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a
              href={myEmail}
              className="w-full sm:w-auto bg-transparent border-2 border-slate-700 hover:border-orange-500 hover:text-orange-400 text-white font-bold text-lg px-8 py-4 rounded-lg transition-all flex items-center justify-center"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </div>
      </header>

      {/* The Dardo / Pitch Section (Crucial for closing) */}
      <section className="py-20 bg-slate-900 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="text-orange-500 w-8 h-8" />
              <h3 className="text-3xl font-black text-white">{t.pitchTitle}</h3>
            </div>
            <p className="text-slate-400 text-lg mb-12">{t.pitchSub}</p>

            <div className="grid md:grid-cols-3 gap-8">
              {t.pitchPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-6 rounded-xl border border-slate-800 hover:border-orange-500/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center mb-4 text-orange-500">
                    {idx === 0 ? <Mail /> : idx === 1 ? <Globe /> : <Zap />}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {point.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href={myEmail}
                className="inline-flex items-center text-orange-500 font-bold hover:text-orange-400 underline underline-offset-4"
              >
                Let's fix this. Contact Franco{' '}
                <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section (Extracted from Logo) */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-black text-white uppercase tracking-tight">
              {t.servicesTitle}
            </h3>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.services.map((service, idx) => (
              <div
                key={idx}
                className="group relative bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-orange-500 transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center mb-6 text-orange-500 border border-orange-500/20">
                    {idx === 0 ? (
                      <Paintbrush className="w-7 h-7" />
                    ) : idx === 1 ? (
                      <Hammer className="w-7 h-7" />
                    ) : (
                      <DoorOpen className="w-7 h-7" />
                    )}
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h4>
                  <p className="text-slate-400">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact Preview */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-6 md:mb-0 opacity-50 grayscale">
            <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
              <span className="font-black text-slate-500">JJG</span>
            </div>
            <div>
              <p className="font-bold uppercase text-slate-500">JJG Tiger</p>
              <p className="text-xs text-slate-600">+1 813-310-7547</p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-orange-500 font-bold mb-2">{t.footer}</p>
            <a
              href={myEmail}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Developed by GoSurge Digital &copy; 2026
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
