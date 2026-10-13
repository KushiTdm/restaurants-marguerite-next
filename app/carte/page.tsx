'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { M } from '@/lib/tokens';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { MENU, WINES, type DietTag, type MenuCat } from '@/lib/menu-data';
import { useIsMobile } from '@/lib/useIsMobile';

const CATS = [
  { id: 'tout', label: 'Tout' },
  { id: 'grignoter', label: 'À grignoter' },
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'vins', label: 'Vins' },
];

const SECTIONS = [
  { id: 'grignoter' as MenuCat, head: 'À grignoter' },
  { id: 'entrees' as MenuCat, head: 'Entrées' },
  { id: 'plats' as MenuCat, head: 'Les plats' },
  { id: 'desserts' as MenuCat, head: 'Desserts' },
];

const DIETS: { id: DietTag; label: string }[] = [
  { id: 'vege', label: '🌿 Végétarien' },
  { id: 'vegan', label: '🌱 Vegan' },
  { id: 'sansgluten', label: '✦ Sans gluten' },
  { id: 'signature', label: '★ Signature' },
];

const TAGMETA: Record<DietTag, { label: string; c: string }> = {
  vege: { label: 'Végé', c: '#3f6b3a' },
  vegan: { label: 'Vegan', c: '#2f6b4f' },
  sansgluten: { label: 'S. gluten', c: '#8a6a1f' },
  signature: { label: 'Signature', c: M.tomato },
};

const kicker: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: '.28em',
  textTransform: 'uppercase',
  color: M.tomato,
};

const STRIP = [
  { src: '/img/soupe.jpg', alt: 'Velouté de saison et pain', tag: 'entrée', from: '#F0B24E', to: '#E2553A' },
  { src: '/img/poisson.jpg', alt: 'Poisson du jour, haricots verts', tag: 'plat', from: '#E8754F', to: '#B23A22' },
  { src: '/img/gratin.jpg', alt: 'Gratin de légumes', tag: 'végétarien', from: '#D9C5A0', to: '#B89B6E' },
  { src: '/img/mousse.jpg', alt: 'Mousse au chocolat maison', tag: 'dessert', from: '#C23E26', to: '#7E2417' },
];

export default function CartePage() {
  const router = useRouter();
  const m = useIsMobile();
  const [cat, setCat] = useState('tout');
  const [diets, setDiets] = useState<Set<DietTag>>(new Set());
  const [q, setQ] = useState('');

  const padX = m ? 20 : 56;

  const toggleDiet = (id: DietTag) =>
    setDiets((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const match = (m: (typeof MENU)[0]) => {
    if (diets.size && ![...diets].every((d) => m.tags.includes(d))) return false;
    if (q.trim()) {
      const s = (m.n + ' ' + m.d).toLowerCase();
      if (!s.includes(q.toLowerCase().trim())) return false;
    }
    return true;
  };

  const showVins = cat === 'tout' || cat === 'vins';
  const visibleSections = SECTIONS.filter((s) => cat === 'tout' || cat === s.id)
    .map((s) => ({ ...s, items: MENU.filter((mi) => mi.cat === s.id && match(mi)) }))
    .filter((s) => s.items.length);
  const total = visibleSections.reduce((a, s) => a + s.items.length, 0);
  const winesMatch =
    !q.trim() || WINES.some((w) => (w.n + w.d).toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ fontFamily: M.font, background: M.paper, color: M.ink }}>
      {/* header */}
      <div style={{ padding: m ? '36px 20px 0' : '60px 56px 0' }}>
        <div style={kicker}>L&apos;ardoise · réécrite chaque matin</div>
        <h1
          style={{
            fontSize: m ? 'clamp(42px,12vw,60px)' : 'clamp(48px,7vw,80px)',
            lineHeight: 1.0,
            fontWeight: 500,
            letterSpacing: '-0.035em',
            margin: '14px 0 0',
          }}
        >
          La carte
        </h1>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: m ? 'flex-start' : 'flex-end',
            flexDirection: m ? 'column' : 'row',
            gap: m ? 6 : 0,
            marginTop: 8,
            paddingBottom: m ? 18 : 28,
            borderBottom: `1px solid ${M.border}`,
          }}
        >
          <p style={{ fontSize: m ? 14.5 : 16, color: M.mutedDark, margin: 0 }}>
            Formule du midi à 19€ · Midi 12h–14h30 · Soir 19h–22h30
          </p>
          <span style={{ ...kicker, color: M.muted }}>Mardi 2 juin</span>
        </div>
      </div>

      {/* en images */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: m ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
          gap: m ? 10 : 14,
          padding: m ? '20px 20px 0' : '28px 56px 0',
        }}
      >
        {STRIP.map((x, i) => (
          <Reveal key={x.tag} delay={i * 70}>
            <Photo from={x.from} to={x.to} src={x.src} alt={x.alt} tag={x.tag} style={{ height: m ? 120 : 170, borderRadius: 8 }} />
          </Reveal>
        ))}
      </div>

      {/* filter bar */}
      <div
        style={{
          position: 'sticky',
          top: m ? 57 : 66,
          zIndex: 20,
          background: 'rgba(252,251,248,.95)',
          backdropFilter: 'blur(8px)',
          borderBottom: `1px solid ${M.border}`,
        }}
      >
        <div
          style={{
            padding: m ? '10px 20px' : '12px 56px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 6,
              flexWrap: m ? 'nowrap' : 'wrap',
              overflowX: m ? 'auto' : 'visible',
              alignItems: 'center',
              paddingBottom: m ? 2 : 0,
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {CATS.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: '8px 16px',
                  borderRadius: 999,
                  border: 'none',
                  background: cat === c.id ? M.ink : 'transparent',
                  color: cat === c.id ? '#fff' : M.muted,
                  transition: 'all .15s',
                  boxShadow: cat !== c.id ? 'inset 0 0 0 1.5px rgba(26,23,20,.15)' : 'none',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {c.label}
              </button>
            ))}
            {!m && (
              <div
                style={{
                  marginLeft: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  border: `1.5px solid ${M.border}`,
                  borderRadius: 999,
                  padding: '8px 16px',
                  background: '#fff',
                  minWidth: 200,
                }}
              >
                <span style={{ color: M.muted, fontSize: 14 }}>🔍</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rechercher…"
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontFamily: M.font,
                    fontSize: 14,
                    width: '100%',
                    color: M.ink,
                  }}
                />
                {q && (
                  <button
                    onClick={() => setQ('')}
                    style={{
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      color: M.muted,
                      fontSize: 16,
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            )}
          </div>
          {m && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                border: `1.5px solid ${M.border}`,
                borderRadius: 999,
                padding: '8px 14px',
                background: '#fff',
              }}
            >
              <span style={{ color: M.muted, fontSize: 14 }}>🔍</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher un plat…"
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: M.font,
                  fontSize: 15,
                  width: '100%',
                  color: M.ink,
                }}
              />
              {q && (
                <button
                  onClick={() => setQ('')}
                  style={{
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    color: M.muted,
                    fontSize: 18,
                  }}
                  aria-label="Effacer la recherche"
                >
                  ×
                </button>
              )}
            </div>
          )}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: M.muted, marginRight: 4 }}>Filtrer</span>
            {DIETS.map((d) => (
              <button
                key={d.id}
                onClick={() => toggleDiet(d.id)}
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: `1.5px solid ${diets.has(d.id) ? M.tomato : 'rgba(26,23,20,.15)'}`,
                  background: diets.has(d.id) ? 'rgba(226,85,58,.08)' : 'transparent',
                  color: diets.has(d.id) ? M.tomato : M.muted,
                  transition: 'all .15s',
                }}
              >
                {d.label}
              </button>
            ))}
            {(diets.size > 0 || q) && (
              <button
                onClick={() => {
                  setDiets(new Set());
                  setQ('');
                  setCat('tout');
                }}
                style={{
                  fontSize: 12,
                  color: M.tomato,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Effacer
              </button>
            )}
          </div>
        </div>
      </div>

      {/* plats */}
      <div style={{ padding: m ? '28px 20px 56px' : '40px 56px 80px' }}>
        {visibleSections.map((s) => (
          <section key={s.id} style={{ marginBottom: m ? 36 : 52 }}>
            <h2
              style={{
                fontSize: m ? 24 : 28,
                fontWeight: 500,
                letterSpacing: '-0.02em',
                marginBottom: 4,
                color: M.ink,
              }}
            >
              {s.head}
            </h2>
            <div
              style={{
                width: 40,
                height: 3,
                background: M.tomato,
                borderRadius: 999,
                marginBottom: 16,
              }}
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: m ? '1fr' : '1fr 1fr',
                gap: m ? '0' : '0 48px',
              }}
            >
              {s.items.map((mi) => (
                <div
                  key={mi.n}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 10,
                    padding: '14px 0',
                    borderBottom: `1px solid ${M.border}`,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: m ? 16.5 : 18, fontWeight: 500 }}>{mi.n}</span>
                      {mi.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: 9.5,
                            fontWeight: 700,
                            letterSpacing: '.08em',
                            textTransform: 'uppercase',
                            color: TAGMETA[t].c,
                            border: `1px solid ${TAGMETA[t].c}`,
                            borderRadius: 999,
                            padding: '2px 7px',
                          }}
                        >
                          {TAGMETA[t].label}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: 13.5, color: M.muted, marginTop: 4 }}>{mi.d}</div>
                  </div>
                  <span
                    style={{
                      fontSize: m ? 16.5 : 18,
                      fontWeight: 600,
                      color: M.tomato,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {mi.p}€
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* vins */}
        {showVins && winesMatch && diets.size === 0 && (
          <section
            style={{
              background: M.ink,
              color: M.paper,
              padding: m ? '28px 22px 24px' : '40px 44px 36px',
              borderRadius: 8,
            }}
          >
            <h2
              style={{
                fontSize: m ? 22 : 26,
                fontWeight: 500,
                letterSpacing: '-0.02em',
                marginBottom: 4,
              }}
            >
              La cave
            </h2>
            <div
              style={{
                width: 40,
                height: 3,
                background: M.saf,
                borderRadius: 999,
                marginBottom: 18,
              }}
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: m ? '1fr' : '1fr 1fr',
                gap: m ? '0' : '0 48px',
              }}
            >
              {WINES.map((w) => (
                <div
                  key={w.n}
                  style={{
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,.1)',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 12,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: m ? 16.5 : 18, fontWeight: 500 }}>{w.n}</div>
                    <div
                      style={{
                        fontSize: 13,
                        color: 'rgba(252,251,248,.55)',
                        marginTop: 3,
                      }}
                    >
                      {w.d}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                    <span style={{ fontSize: 16, color: M.saf }}>{w.g}€</span>
                    <span style={{ fontSize: 12, color: 'rgba(252,251,248,.4)', margin: '0 5px' }}>
                      /
                    </span>
                    <span style={{ fontSize: 16 }}>{w.b}€</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {total === 0 && cat !== 'vins' && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: M.muted }}>
            <p style={{ fontSize: 18, fontWeight: 500, color: M.ink }}>Rien à cette table.</p>
            <p style={{ fontSize: 14, marginTop: 8 }}>Aucun plat ne correspond à ces filtres.</p>
            <button
              onClick={() => {
                setDiets(new Set());
                setQ('');
                setCat('tout');
              }}
              style={{
                marginTop: 18,
                fontSize: 14,
                fontWeight: 600,
                color: M.tomato,
                background: 'none',
                border: `1.5px solid ${M.tomato}`,
                borderRadius: 999,
                padding: '10px 24px',
                cursor: 'pointer',
              }}
            >
              Tout afficher
            </button>
          </div>
        )}
      </div>

      {/* CTA */}
      <div
        style={{
          background: M.tomato,
          color: '#fff',
          padding: m ? '40px 20px' : '60px 56px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: m ? 'flex-start' : 'center',
          gap: m ? 22 : 32,
          flexDirection: m ? 'column' : 'row',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '.28em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,.75)',
            }}
          >
            Une table vous attend
          </div>
          <div
            style={{
              fontSize: m ? 32 : 44,
              fontWeight: 500,
              letterSpacing: '-0.025em',
              marginTop: 10,
              lineHeight: 1.08,
            }}
          >
            Cette carte vous plaît&nbsp;?
          </div>
        </div>
        <button
          onClick={() => router.push('/reservation')}
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: M.tomato,
            background: '#fff',
            padding: '16px 32px',
            borderRadius: 999,
            border: 'none',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Réserver maintenant →
        </button>
      </div>
    </div>
  );
}
