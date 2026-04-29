'use client'

import { useState, useEffect } from 'react'
import {
  Clock3, Coffee, Croissant, CakeSlice, ShoppingBag,
  Users, Wheat, MapPin, Phone, Instagram, Facebook,
  Gift, Menu, X, ChevronRight
} from 'lucide-react'

const phone = '+55 11 2552-9750'
const phoneDisplay = '(11) 2552-9750'
const address = 'Estr. Itaquera Guaianazes, 2366 - Guaianases, São Paulo - SP'
const whatsappUrl = 'https://wa.me/551125529750'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address + ', 08420-020')}`

const services = [
  { icon: Clock3, title: 'Aberto todos os dias', text: 'A partir das 6h da manhã para começar bem o dia.' },
  { icon: Croissant, title: 'Pães fresquinhos', text: 'Feitos diariamente com ingredientes selecionados.' },
  { icon: CakeSlice, title: 'Doces irresistíveis', text: 'Sabor e qualidade que adoçam seus momentos.' },
  { icon: ShoppingBag, title: 'Delivery rápido', text: 'Peça sem sair de casa com mais praticidade.' },
  { icon: Users, title: 'Eventos e encomendas', text: 'Torne suas datas especiais ainda mais doces.' },
]

const destaques = [
  { title: 'Pães especiais', text: 'Variedade e qualidade para todos os gostos.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=90' },
  { title: 'Doces & bolos', text: 'Receitas tradicionais que conquistam sempre.', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=90' },
  { title: 'Cafés especiais', text: 'Combinações perfeitas para seu momento.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=90' },
  { title: 'Pizzas & salgados', text: 'Sabor e praticidade para qualquer hora.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=90' },
]

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#produtos', label: 'Cardápio' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#eventos', label: 'Eventos' },
  { href: '#contato', label: 'Contato' },
]

export default function ArianePaesEDoces() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = ['inicio', 'sobre', 'produtos', 'delivery', 'eventos', 'contato']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main style={{ backgroundColor: 'var(--dark)', minHeight: '100vh' }}>

      {/* NAV */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        borderBottom: '1px solid rgba(213,162,74,0.2)',
        backgroundColor: scrolled ? 'rgba(18,9,5,0.97)' : 'rgba(18,9,5,0.85)',
        backdropFilter: 'blur(16px)',
        transition: 'background-color 0.3s ease',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 80 }}>
          <a href="#inicio" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              border: '2px solid #c89232', background: 'var(--dark-3)',
              borderRadius: '50%', width: 72, height: 52,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 20, fontWeight: 700, color: '#e3ad43', lineHeight: 1 }}>Ariane</span>
              <span style={{ fontSize: 7, letterSpacing: '0.25em', color: 'white', fontWeight: 700, marginTop: 2 }}>PÃES E DOCES</span>
            </div>
          </a>

          <nav style={{ display: 'flex', gap: 32, listStyle: 'none' }} className="hidden-mobile">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} style={{
                color: activeSection === link.href.replace('#', '') ? '#d9a142' : 'white',
                textDecoration: 'none', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}>{link.label}</a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a href={`tel:${phone}`} style={{ textDecoration: 'none' }} className="hidden-mobile">
              <button style={{
                border: '1px solid rgba(255,255,255,0.5)', background: 'transparent', color: 'white',
                padding: '10px 20px', borderRadius: 999, fontSize: 12, fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.2s',
              }}>
                <Phone size={14} /> {phoneDisplay}
              </button>
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', padding: 8 }}
              className="show-mobile"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ background: 'rgba(18,9,5,0.98)', padding: '20px 24px', borderTop: '1px solid rgba(213,162,74,0.2)' }}>
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} style={{
                display: 'block', color: 'white', textDecoration: 'none',
                padding: '12px 0', fontSize: 14, fontWeight: 600,
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}>{link.label}</a>
            ))}
            <a href={`tel:${phone}`} style={{ display: 'block', color: '#d9a142', textDecoration: 'none', padding: '14px 0', fontSize: 14, fontWeight: 700 }}>
              📞 {phoneDisplay}
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="inicio" style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden', paddingTop: 80,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/loja.png')",
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(18,9,5,0.97) 0%, rgba(18,9,5,0.82) 35%, rgba(18,9,5,0.3) 70%, rgba(18,9,5,0.1) 100%)',
        }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 160, background: 'linear-gradient(to top, var(--dark), transparent)' }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: '80px 24px', width: '100%' }}>
          <div style={{ maxWidth: 560 }}>
            <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#d9a142', marginBottom: 16, fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
              Desde sempre,
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(52px, 8vw, 88px)', fontWeight: 600, lineHeight: 0.92, letterSpacing: '-0.01em', color: 'white' }}>
              O melhor sabor{' '}
              <span style={{ color: '#d9a142', display: 'block' }}>da sua rotina</span>
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#d9a142', margin: '28px 0' }}>
              <div style={{ height: 1, width: 80, background: '#d9a142' }} />
              <Wheat size={18} strokeWidth={1.4} />
              <div style={{ height: 1, width: 80, background: '#d9a142' }} />
            </div>

            <p style={{ fontSize: 18, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.95)', lineHeight: 1.6, maxWidth: 420 }}>
              Pães, doces e momentos que ficam na memória.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 40 }}>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                <button style={{
                  background: '#d6a348', color: 'white', border: 'none',
                  padding: '16px 36px', borderRadius: 6, fontSize: 12,
                  fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'background 0.2s, transform 0.1s',
                }}>
                  <ShoppingBag size={16} /> Faça seu pedido
                </button>
              </a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                <button style={{
                  background: 'transparent', color: 'white',
                  border: '1px solid rgba(255,255,255,0.6)',
                  padding: '16px 36px', borderRadius: 6, fontSize: 12,
                  fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.2s',
                }}>
                  <MapPin size={16} /> Como chegar
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES BAR */}
      <section style={{ background: 'var(--cream-2)' }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          borderTop: '1px solid #d6c6ad', borderBottom: '1px solid #d6c6ad',
        }}>
          {services.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={item.title} style={{
                padding: '32px 20px', textAlign: 'center',
                borderRight: i < services.length - 1 ? '1px solid #d6c6ad' : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14, color: '#c48a32' }}>
                  <Icon size={36} strokeWidth={1.3} />
                </div>
                <h3 style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', color: 'var(--brown)', letterSpacing: '0.05em', fontFamily: "'DM Sans', sans-serif" }}>{item.title}</h3>
                <p style={{ fontSize: 12, color: 'var(--brown-2)', marginTop: 10, lineHeight: 1.6, maxWidth: 160, margin: '10px auto 0' }}>{item.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* PRODUCTS + CONTACT */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        {/* Products */}
        <div id="produtos" style={{ background: 'var(--dark-2)', padding: '72px 48px' }}>
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d6a348' }}>Nossos destaques</h2>
              <div style={{ height: 1, width: 120, background: '#d6a348', margin: '16px auto 0' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {destaques.map(item => (
                <div key={item.title} style={{
                  background: 'var(--dark-4)', borderRadius: 8,
                  border: '1px solid rgba(214,163,72,0.2)', overflow: 'hidden',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}>
                  <div style={{ height: 120, backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div style={{ padding: '12px 14px' }}>
                    <h3 style={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', color: '#f0d398', letterSpacing: '0.06em', fontFamily: "'DM Sans', sans-serif" }}>{item.title}</h3>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 5, lineHeight: 1.5 }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                <button style={{
                  background: 'transparent', border: '1px solid #d6a348', color: '#d6a348',
                  padding: '12px 32px', fontSize: 11, fontWeight: 900,
                  textTransform: 'uppercase', letterSpacing: '0.06em', borderRadius: 4,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                }}>
                  Ver cardápio completo <ChevronRight size={14} />
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* Contact / Map */}
        <div id="contato" style={{ background: 'var(--cream)', padding: '72px 48px' }}>
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, textTransform: 'uppercase', color: '#3a2518', letterSpacing: '0.04em' }}>Onde estamos</h2>
            <div style={{ height: 1, width: 80, background: '#d6a348', margin: '16px 0 28px' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--brown-3)', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: '#c48a32', flexShrink: 0, marginTop: 2 }} />
                <span style={{ lineHeight: 1.6 }}>{address}, 08420-020, Brasil</span>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--brown-3)', alignItems: 'center' }}>
                <Phone size={18} style={{ color: '#c48a32', flexShrink: 0 }} />
                <a href={`tel:${phone}`} style={{ color: 'inherit', textDecoration: 'none' }}>{phone}</a>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--brown-3)', alignItems: 'center' }}>
                <Clock3 size={18} style={{ color: '#c48a32', flexShrink: 0 }} />
                <span>Abre às 6h · Todos os dias</span>
              </div>
            </div>

            <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <button style={{
                marginTop: 20, background: 'var(--dark-2)', color: 'white', border: 'none',
                padding: '12px 28px', fontSize: 11, fontWeight: 900,
                textTransform: 'uppercase', letterSpacing: '0.06em', borderRadius: 4,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>
                Ver no mapa
              </button>
            </a>

            <div style={{ marginTop: 24, borderRadius: 8, overflow: 'hidden', border: '1px solid #d8c8aa', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <iframe
                title="Mapa Ariane Pães e Doces"
                src="https://www.google.com/maps?q=Estr.%20Itaquera%20Guaianazes%2C%202366%20-%20Guaianases%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2008420-020&output=embed"
                style={{ width: '100%', height: 240, display: 'block', border: 'none' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="sobre" style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        borderTop: '1px solid rgba(214,163,72,0.3)',
      }}>
        <div style={{
          minHeight: 280,
          backgroundImage: "url('https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1100&q=90')",
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div style={{ background: 'var(--dark-2)', padding: '72px 48px', color: 'white' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.2, color: '#d6a348' }}>
            Tradição, qualidade <br />e carinho em cada detalhe
          </h2>
          <p style={{ marginTop: 20, maxWidth: 440, lineHeight: 1.8, color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
            Mais que uma padaria, um lugar feito para você e sua família se sentirem em casa. Todos os dias, pães frescos, doces especiais, cafés e encomendas com o cuidado que a sua rotina merece.
          </p>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 22, color: '#d6a348', marginTop: 20 }}>
            Ariane Pães e Doces
          </p>
        </div>
      </section>

      {/* DELIVERY CTA */}
      <section id="delivery" style={{ background: 'var(--dark-2)', padding: '40px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            border: '1px solid rgba(214,163,72,0.5)', background: 'var(--dark-3)',
            borderRadius: 8, padding: '32px 40px',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{
                width: 60, height: 60, border: '1px solid #d6a348', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d6a348',
              }}>
                <Phone size={28} />
              </div>
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, textTransform: 'uppercase', color: '#d6a348' }}>
                  Peça pelo WhatsApp
                </h2>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>Mais rápido e prático!</p>
              </div>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#d6a348', color: 'white', border: 'none',
                padding: '16px 48px', fontSize: 12, fontWeight: 900,
                textTransform: 'uppercase', letterSpacing: '0.08em', borderRadius: 4,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>
                Fale conosco
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="eventos" style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'var(--dark)', padding: '32px 24px', textAlign: 'center',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16, color: 'rgba(255,255,255,0.4)' }}>
          <Instagram size={18} />
          <Facebook size={18} />
          <Gift size={18} />
        </div>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
          © 2026 Ariane Pães e Doces. Todos os direitos reservados.
        </p>
      </footer>

      <style jsx global>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </main>
  )
}
