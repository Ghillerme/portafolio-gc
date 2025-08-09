"use client";

import React from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowRight, Palette, Ruler, Wand2, Mail, ExternalLink, Github, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PortfolioSite() {
  const [open, setOpen] = React.useState(false);
  const [route, setRoute] = React.useState<string>("home");

  React.useEffect(() => {
    const getHash = () => window.location.hash.replace('#', '') || 'home';
    setRoute(getHash());
    const onHash = () => setRoute(getHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'portfolio', label: 'Portafolio' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contacto' },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#home" className="font-semibold tracking-wide">GC — Estudio</a>
          <nav className="hidden gap-6 md:flex">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={`text-sm transition-colors ${route===n.id? 'text-white':'text-neutral-300 hover:text-white'}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <Button variant="secondary" className="hidden md:inline-flex" onClick={() => (window.location.hash = '#contact')}>
            Hablemos
          </Button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menú">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-neutral-800 md:hidden">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="block px-4 py-3 text-neutral-300 hover:bg-neutral-900" onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {route === 'home' && <Home />}
      {route === 'portfolio' && <Portfolio />}
      {route === 'blog' && <Blog />}
      {route === 'contact' && <Contact />}

      <footer className="border-t border-neutral-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} GC — Estudio. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4 text-neutral-400">
            <a href="#">Aviso de privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:grid-cols-2 md:items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-semibold leading-tight md:text-5xl">
            Arquitectura + Arte: espacios y símbolos con propósito
          </motion.h1>
          <p className="mt-5 max-w-prose text-neutral-300">
            Portafolio vivo de proyectos arquitectónicos, visuales y piezas con carga simbólica. Diseño centrado en anatomía del espacio, narrativa y materiales reales.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#portfolio">Ver trabajos <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#contact">Contactar</a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-4 text-neutral-400">
            <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-white"/></a>
            <a href="#" aria-label="GitHub"><Github className="h-5 w-5 hover:text-white"/></a>
            <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5 hover:text-white"/></a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
          <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-neutral-800 via-neutral-900 to-black p-1 shadow-2xl">
            <div className="flex h-full w-full items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-950/40">
              <div className="grid gap-6 p-6 text-center md:grid-cols-3">
                <IconTile icon={<Palette className="h-6 w-6"/>} title="Dirección de arte"/>
                <IconTile icon={<Ruler className="h-6 w-6"/>} title="Arquitectura"/>
                <IconTile icon={<Wand2 className="h-6 w-6"/>} title="IA creativa"/>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="work" className="border-t border-neutral-900 bg-neutral-950/60">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="mb-2 text-2xl font-semibold">Portafolio</h2>
        <p className="mb-8 max-w-prose text-neutral-300">Arquitectura, arte, dibujo e ideas de tatuaje. Separa en categorías con etiquetas.</p>
        <div className="mb-6 flex flex-wrap gap-2 text-xs text-neutral-300">
          <Tag>Arquitectura</Tag><Tag>Arte</Tag><Tag>Dibujo</Tag><Tag>Tatuajes</Tag>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.title} className="group overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video w-full rounded-lg bg-neutral-800/60"/>
                <p className="mt-3 text-sm text-neutral-300">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
                  <span>{p.tags}</span>
                  <a className="inline-flex items-center gap-1 hover:text-white" href="#">
                    Ver más <ExternalLink className="h-3.5 w-3.5"/>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="border-t border-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold">Blog / Laboratorio Digital</h2>
        <p className="mt-2 max-w-prose text-neutral-300">Espacio para contenidos que puedan monetizarse: guías, prompts, plantillas, casos de estudio, y artículos evergreen.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="">
              <CardHeader>
                <CardTitle className="text-base">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-300">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
                  <span>{post.tags.join(' · ')}</span>
                  <a href={`#post-${post.slug}`} className="inline-flex items-center gap-1 hover:text-white">Leer <ArrowRight className="h-3.5 w-3.5"/></a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {posts.map((post) => (
          <article id={`post-${post.slug}`} key={post.slug} className="prose prose-invert mx-auto mt-16 max-w-3xl">
            <h3 className="mb-2 text-xl">{post.title}</h3>
            <p className="text-neutral-300">{post.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-neutral-900 bg-neutral-950/60">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold">Contacto</h2>
        <p className="mt-2 max-w-prose text-neutral-300">Cuéntame brevemente tu idea y cómo te gustaría colaborar. Este formulario envía a tu correo (configurable).</p>
        <form action="#" method="post" onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-neutral-600 md:col-span-1" placeholder="Nombre"/>
          <input className="rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-neutral-600 md:col-span-1" placeholder="Email"/>
          <textarea className="md:col-span-2 h-36 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-neutral-600" placeholder="Mensaje"/>
          <Button type="submit" className="md:w-max"><Mail className="mr-2 h-4 w-4"/>Enviar</Button>
        </form>
        <p className="mt-4 text-xs text-neutral-500">Tip: podemos conectar este formulario a Formspree/Resend/EmailJS cuando tengas correo de dominio.</p>
      </div>
    </section>
  );
}

function IconTile({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-5">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800">
        {icon}
      </div>
      <div className="text-sm text-neutral-200">{title}</div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1">{children}</span>;
}

const projects = [
  { title: 'Vivienda — ampliación', desc: 'Estrategia de luz, materiales cálidos y circulación clara.', tags: 'Arquitectura, Render' },
  { title: 'Retratos a lápiz — serie', desc: 'Composición, escala y acabado hiperrealista para madre/hija y otras obras.', tags: 'Arte, Dibujo' },
  { title: 'Serpiente Emplumada', desc: 'Tatuaje simbólico con transición pluma/escama.', tags: 'Tattoo, Concepto' },
];

const posts = [
  {
    slug: 'plantilla-prompts-arquitectura',
    title: 'Plantilla de prompts para renders arquitectónicos (gratis)',
    excerpt: 'Estructura en 7 capas para resultados consistentes en MidJourney/Sora sin perder tu estilo.',
    tags: ['IA', 'Arquitectura', 'Guías'],
    content: 'Aquí irá el contenido largo del artículo. Podemos añadir un botón de descarga y formularios de captura de email para crecer tu base.'
  },
  {
    slug: 'cuaderno-tatuaje-simbolico',
    title: 'Cuaderno de tatuaje simbólico: de la idea al trazo',
    excerpt: 'Metodología para conceptualizar piezas que respeten anatomía, mito y geometría sutil.',
    tags: ['Arte', 'Tatuaje'],
    content: 'Contenido demostrativo. Más adelante se separará en páginas y se agregará RSS + SEO.'
  }
];
