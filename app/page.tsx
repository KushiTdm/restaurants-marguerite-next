'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Photo from '@/components/Photo';
import { M } from '@/lib/tokens';
import { ARDOISE_DU_JOUR } from '@/lib/menu-data';
import { PHOTOS, LOCAL, ICONS } from '@/lib/photos';
import Reveal from '@/components/Reveal';
import { useIsMobile } from '@/lib/useIsMobile';

const WA_URL =
  'https://wa.me/33143000000?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20une%20table%20chez%20Marguerite';

const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.42-1.42a9.94 9.94 0 0 0 4.57 1.11c5.46 0 9.91-4.45 9.91-9.91C22 6.45 17.5 2 12.04 2zm5.52 14.09c-.23.63-1.35 1.21-1.85 1.28-.5.07-1.05.1-1.69-.11-.38-.12-.88-.28-1.51-.55-2.65-1.14-4.38-3.79-4.51-3.97-.13-.18-1.07-1.43-1.07-2.72 0-1.3.68-1.94 1.01-2.28.33-.34.72-.42 1-.42.27 0 .53 0 .77.01.24.01.57-.09.88.67.32.77.98 2.35 1.07 2.52.09.17.15.37.03.59-.12.22-.18.35-.36.54-.17.19-.37.42-.53.57-.17.17-.34.34-.15.68.19.34.85 1.4 1.83 2.27 1.26 1.12 2.32 1.47 2.65 1.64.33.17.52.14.71-.08.2-.23.84-1 1.06-1.34.22-.34.44-.28.74-.17.3.11 1.9.9 2.22 1.06.32.17.54.25.62.39.08.14.08.78-.15 1.41z" />
  </svg>
);

const PHONE = '+33143000000';
// Lien de commande externe (Formule 1 : pas de commande native) — plateforme de livraison
const ORDER_URL = 'https://www.ubereats.com/fr';

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const BagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const GALLERY = [
  { src: PHOTOS.salle, from: '#E8754F', to: '#C23E26', tag: 'salle', alt: 'La grande salle de Marguerite' },
  { src: LOCAL.legumes, from: '#F0B24E', to: '#E2553A', tag: 'le midi', alt: 'Assiette de légumes de saison' },
  { src: LOCAL.dressage, from: '#D9C5A0', to: '#B89B6E', tag: 'cuisine', alt: 'Dressage en cuisine' },
  { src: LOCAL.espresso, from: '#E8754F', to: '#B23A22', tag: 'café', alt: 'Espresso sur le comptoir en zinc' },
  { src: LOCAL.marche, from: '#C23E26', to: '#7E2417', tag: 'marché', alt: 'Cagettes de produits du marché' },
  { src: LOCAL.table, from: '#E0995A', to: '#C23E26', tag: 'à table', alt: 'Table dressée, nappe en lin' },
  { src: LOCAL.tarte, from: '#E8B04F', to: '#C2552A', tag: 'dessert', alt: 'Tarte aux fruits maison' },
  { src: LOCAL.tomates, from: '#D98B4E', to: '#9E3320', tag: 'saison', alt: 'Salade de tomates anciennes et basilic' },
];

const ENGAGEMENTS = [
  { icon: ICONS.saison, title: '100 % de saison', text: 'La carte suit le marché : ce qui arrive le matin finit dans l’assiette le midi.' },
  { icon: ICONS.marche, title: 'Producteurs d’Île-de-France', text: 'Maraîchers, boulanger du 11ᵉ, fromager affineur — on connaît leurs prénoms.' },
  { icon: ICONS.ardoise, title: 'Allergènes indiqués', text: 'Chaque plat de l’ardoise est signalé. Dites-nous, on adapte sans histoires.' },
  { icon: ICONS.cafe, title: 'Servi en 45 minutes', text: 'Formule du midi pensée pour que la pause reste une pause.' },
];

const kicker: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: '.28em',
  textTransform: 'uppercase',
  color: M.tomato,
};

export default function HomePage() {
  const router = useRouter();
  const m = useIsMobile();
  const padX = m ? 20 : 56;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const field: React.CSSProperties = {
    fontFamily: M.font,
    fontSize: 15,
    padding: '13px 16px',
    border: `1.5px solid ${M.border}`,
    borderRadius: 8,
    outline: 'none',
    background: '#fff',
    color: M.ink,
    width: '100%',
    boxSizing: 'border-box',
  };
  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div style={{ fontFamily: M.font, background: M.paper, color: M.ink, width: '100%' }}>
      {/* hero */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: m ? '1fr' : '1.05fr 0.95fr',
          gap: m ? 28 : 56,
          padding: m ? '40px 20px 36px' : '76px 56px 64px',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={kicker}>Cantine de quartier · Paris 11ᵉ</div>
          <h1
            style={{
              fontSize: m ? 'clamp(38px,11vw,52px)' : 'clamp(48px,6vw,76px)',
              lineHeight: 1.02,
              fontWeight: 500,
              letterSpacing: '-0.035em',
              margin: '18px 0 0',
            }}
          >
            Le déjeuner
            <br />
            sans chichis.
            <br />
            <span style={{ color: M.tomato }}>Le dîner, soigné.</span>
          </h1>
          <p
            style={{
              fontSize: m ? 16 : 18,
              lineHeight: 1.6,
              color: M.mutedDark,
              maxWidth: 460,
              margin: '22px 0 0',
            }}
          >
            Une cuisine de marché qui change chaque jour, servie dans une salle baignée de lumière. On
            vient en voisin, on repart conquis.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 28,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#fff',
                background: M.tomato,
                padding: '14px 26px',
                borderRadius: 999,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <WaIcon /> Réserver via WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: M.ink,
                boxShadow: 'inset 0 0 0 1.5px rgba(26,23,20,.2)',
                padding: '14px 22px',
                borderRadius: 999,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <PhoneIcon /> Appeler
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: M.ink,
                boxShadow: 'inset 0 0 0 1.5px rgba(26,23,20,.2)',
                padding: '14px 22px',
                borderRadius: 999,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <BagIcon /> Commander
            </a>
            <button
              onClick={() => router.push('/carte')}
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: M.tomato,
                padding: '14px 8px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: 4,
              }}
            >
              Voir la carte
            </button>
          </div>
          <div
            style={{
              display: 'flex',
              gap: m ? 16 : 28,
              marginTop: 32,
              fontSize: 13.5,
              color: M.muted,
              flexWrap: 'wrap',
            }}
          >
            <span>
              <strong style={{ color: M.ink }}>Midi</strong> · 12h–14h30
            </span>
            <span>
              <strong style={{ color: M.ink }}>Soir</strong> · 19h–22h30
            </span>
            <span>Fermé dim. &amp; lun.</span>
          </div>
        </div>
        <Photo
          from="#E8754F"
          to="#C23E26"
          src={PHOTOS.salle}
          alt="La salle de Marguerite en lumière du midi"
          caption="La salle, en lumière du midi"
          tag="salle"
          style={{ height: m ? 320 : 520, borderRadius: 8 }}
        />
      </div>

      {/* ardoise du jour */}
      <div style={{ background: M.ink, color: M.paper, padding: m ? '44px 20px' : '60px 56px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: m ? 'flex-start' : 'baseline',
            flexDirection: m ? 'column' : 'row',
            gap: m ? 8 : 0,
            marginBottom: m ? 24 : 36,
          }}
        >
          <h2
            style={{
              fontSize: m ? 28 : 34,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            L&apos;ardoise du jour
          </h2>
          <span style={{ fontSize: 13.5, color: M.saf, letterSpacing: '.04em' }}>
            Mardi 2 juin · au marché ce matin
          </span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: m ? '1fr' : 'repeat(3,1fr)',
            gap: m ? 28 : 40,
          }}
        >
          {(
            [
              ['Entrées', ARDOISE_DU_JOUR.entrees],
              ['Plats', ARDOISE_DU_JOUR.plats],
              ['Desserts', ARDOISE_DU_JOUR.desserts],
            ] as [string, readonly (readonly [string, string])[]][]
          ).map(([head, rows]) => (
            <div key={head}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '.18em',
                  textTransform: 'uppercase',
                  color: M.saf,
                  marginBottom: 14,
                }}
              >
                {head}
              </div>
              {rows.map(([n, p]) => (
                <div
                  key={n}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 10,
                    padding: '11px 0',
                    borderBottom: '1px solid rgba(255,255,255,.1)',
                  }}
                >
                  <span style={{ fontSize: 15.5, color: 'rgba(252,251,248,.92)' }}>{n}</span>
                  <span
                    style={{
                      flex: 1,
                      borderBottom: '1px dotted rgba(255,255,255,.2)',
                      transform: 'translateY(-4px)',
                    }}
                  />
                  <span style={{ fontSize: 16, color: M.saf, fontVariantNumeric: 'tabular-nums' }}>
                    {p}€
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* formule du midi */}
      <div
        id="formule"
        style={{
          display: 'grid',
          gridTemplateColumns: m ? '1fr' : '0.9fr 1.1fr',
          gap: m ? 28 : 56,
          padding: m ? '48px 20px' : '76px 56px',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={kicker}>La formule du midi</div>
          <h2
            style={{
              fontSize: m ? 'clamp(30px,8vw,40px)' : 'clamp(36px,4vw,52px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.04,
              margin: '16px 0 0',
            }}
          >
            Deux plats,
            <br />
            un café, <span style={{ color: M.tomato }}>19€.</span>
          </h2>
          <p
            style={{
              fontSize: m ? 16 : 17,
              lineHeight: 1.6,
              color: M.mutedDark,
              maxWidth: 420,
              margin: '20px 0 0',
            }}
          >
            Le marché du matin dicte la carte. On dresse vite, on dresse bien — pour que la pause
            déjeuner reste une pause.
          </p>
          <div style={{ display: 'flex', gap: 24, marginTop: 26 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 600, color: M.tomato }}>
                45<span style={{ fontSize: 17 }}>min</span>
              </div>
              <div style={{ fontSize: 13, color: M.muted }}>servi en moyenne</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 600, color: M.tomato }}>100%</div>
              <div style={{ fontSize: 13, color: M.muted }}>produits de marché</div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: m ? '160px 160px' : '200px 200px',
            gap: m ? 10 : 16,
          }}
        >
          <Photo
            from="#F0B24E"
            to="#E2553A"
            src={PHOTOS.plat}
            alt="Plat du jour servi à Marguerite"
            caption="Plat du jour"
            tag="plat"
            style={{ borderRadius: 8, gridRow: 'span 2' }}
          />
          <Photo
            from="#E8754F"
            to="#B23A22"
            src={PHOTOS.cafe}
            alt="Café servi en fin de repas"
            tag="café"
            style={{ borderRadius: 8 }}
          />
          <Photo
            from="#D9C5A0"
            to="#B89B6E"
            src={PHOTOS.dressage}
            alt="Dressage en cuisine"
            tag="dressage"
            style={{ borderRadius: 8 }}
          />
        </div>
      </div>

      {/* nos engagements */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: m ? '1fr 1fr' : 'repeat(4,1fr)',
          gap: m ? 24 : 40,
          padding: m ? '8px 20px 48px' : '8px 56px 76px',
        }}
      >
        {ENGAGEMENTS.map((e, i) => (
          <Reveal key={e.title} delay={i * 80}>
            <img src={e.icon} alt="" width={44} height={44} loading="lazy" style={{ width: 44, height: 44 }} />
            <div style={{ fontSize: 16.5, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 14 }}>{e.title}</div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: M.mutedDark, margin: '6px 0 0' }}>{e.text}</p>
          </Reveal>
        ))}
      </div>

      {/* le lieu */}
      <div
        id="lieu"
        style={{ margin: m ? '0 20px' : '0 56px', position: 'relative' }}
      >
        <Photo
          from="#C23E26"
          to="#7E2417"
          src={PHOTOS.lieu}
          alt="L'intérieur du restaurant Marguerite"
          tag="le lieu"
          style={{
            height: m ? 360 : 460,
            borderRadius: 12,
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: m ? 24 : 48,
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.55) 100%)',
              width: '100%',
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '.28em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,.9)',
              }}
            >
              Le lieu
            </div>
            <div
              style={{
                fontSize: m ? 26 : 44,
                fontWeight: 500,
                letterSpacing: '-0.02em',
                color: '#fff',
                maxWidth: 560,
                lineHeight: 1.12,
                marginTop: 10,
                textShadow: '0 2px 12px rgba(0,0,0,.35)',
              }}
            >
              Une grande salle, des nappes en lin, le bourdon des conversations.
            </div>
          </div>
        </Photo>
      </div>

      {/* galerie */}
      <div id="galerie" style={{ padding: m ? '48px 20px' : '76px 56px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: m ? 20 : 28,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div>
            <div style={kicker}>En images</div>
            <h2
              style={{
                fontSize: m ? 30 : 'clamp(34px,4vw,48px)',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                margin: '12px 0 0',
              }}
            >
              La maison en photos
            </h2>
          </div>
          <span style={{ fontSize: 13.5, color: M.muted }}>Salle, cuisine &amp; ardoise du jour</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: m ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
            gap: m ? 10 : 14,
          }}
        >
          {GALLERY.map((g, i) => (
            <Reveal key={i} delay={(i % 4) * 70}>
              <Photo
                from={g.from}
                to={g.to}
                src={g.src}
                alt={g.alt}
                tag={g.tag}
                style={{ height: m ? 150 : 220, borderRadius: 8 }}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* réservation */}
      <div
        style={{
          background: M.tomato,
          color: '#fff',
          padding: m ? '40px 20px' : '64px 56px',
          margin: m ? '56px 0 0' : '76px 0 0',
          display: 'flex',
          alignItems: m ? 'flex-start' : 'center',
          justifyContent: 'space-between',
          gap: m ? 22 : 40,
          flexDirection: m ? 'column' : 'row',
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
              fontSize: m ? 34 : 46,
              fontWeight: 500,
              letterSpacing: '-0.025em',
              marginTop: 10,
              lineHeight: 1.08,
            }}
          >
            Réservez en deux clics.
          </div>
        </div>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: M.tomato,
            background: '#fff',
            padding: '16px 32px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
            alignSelf: m ? 'flex-start' : 'auto',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={M.tomato} aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.42-1.42a9.94 9.94 0 0 0 4.57 1.11c5.46 0 9.91-4.45 9.91-9.91C22 6.45 17.5 2 12.04 2zm5.52 14.09c-.23.63-1.35 1.21-1.85 1.28-.5.07-1.05.1-1.69-.11-.38-.12-.88-.28-1.51-.55-2.65-1.14-4.38-3.79-4.51-3.97-.13-.18-1.07-1.43-1.07-2.72 0-1.3.68-1.94 1.01-2.28.33-.34.72-.42 1-.42.27 0 .53 0 .77.01.24.01.57-.09.88.67.32.77.98 2.35 1.07 2.52.09.17.15.37.03.59-.12.22-.18.35-.36.54-.17.19-.37.42-.53.57-.17.17-.34.34-.15.68.19.34.85 1.4 1.83 2.27 1.26 1.12 2.32 1.47 2.65 1.64.33.17.52.14.71-.08.2-.23.84-1 1.06-1.34.22-.34.44-.28.74-.17.3.11 1.9.9 2.22 1.06.32.17.54.25.62.39.08.14.08.78-.15 1.41z" />
          </svg>
          Réserver maintenant →
        </a>
      </div>

      {/* contact + accès */}
      <div
        id="contact"
        style={{
          display: 'grid',
          gridTemplateColumns: m ? '1fr' : '1fr 1fr',
          gap: m ? 28 : 0,
          padding: m ? '48px 20px' : '76px 56px',
          borderTop: `1px solid ${M.border}`,
        }}
      >
        {/* formulaire */}
        <div style={{ paddingRight: m ? 0 : 48 }}>
          <div style={kicker}>Une question&nbsp;?</div>
          <h2
            style={{
              fontSize: m ? 30 : 'clamp(32px,4vw,44px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              margin: '12px 0 0',
            }}
          >
            Écrivez-nous
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: M.mutedDark, maxWidth: 420, margin: '14px 0 24px' }}>
            Privatisation, allergies, grande tablée — laissez-nous un mot, on revient vers vous dans
            la journée.
          </p>
          {sent ? (
            <div
              style={{
                background: 'rgba(231,84,55,.08)',
                border: `1px solid rgba(231,84,55,.25)`,
                borderRadius: 10,
                padding: '20px 22px',
                maxWidth: 460,
                fontSize: 15,
                color: M.ink,
                lineHeight: 1.6,
              }}
            >
              <strong style={{ color: M.tomato }}>✓ Merci{name ? `, ${name}` : ''}&nbsp;!</strong>
              <br />
              Votre message est bien parti. À très vite chez Marguerite.
            </div>
          ) : (
            <form onSubmit={handleContact} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 460 }}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
                required
                style={field}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre e-mail"
                required
                style={field}
              />
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Votre message"
                required
                rows={4}
                style={{ ...field, resize: 'vertical' }}
              />
              <button
                type="submit"
                style={{
                  alignSelf: 'flex-start',
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#fff',
                  background: M.tomato,
                  padding: '13px 28px',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Envoyer le message
              </button>
            </form>
          )}
          <div style={{ marginTop: 24, fontSize: 14.5, color: M.mutedDark, lineHeight: 1.8 }}>
            <a href={`tel:${PHONE}`} style={{ color: M.tomato, textDecoration: 'none', fontWeight: 600 }}>
              01 43 00 00 00
            </a>{' '}
            · bonjour@marguerite-paris.fr
          </div>
        </div>
        {/* carte Google Maps */}
        <div style={{ minHeight: m ? 280 : 360 }}>
          <iframe
            title="Marguerite sur Google Maps"
            src="https://www.google.com/maps?q=34+rue+de+la+Folie-M%C3%A9ricourt,+75011+Paris&output=embed"
            style={{
              width: '100%',
              height: m ? 280 : '100%',
              minHeight: m ? 280 : 360,
              border: 0,
              borderRadius: 10,
              filter: 'grayscale(.15)',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* footer */}
      <footer
        id="acces"
        style={{
          background: M.paper,
          padding: m ? '40px 20px 48px' : '56px 56px 60px',
          display: 'grid',
          gridTemplateColumns: m ? '1fr' : '1.4fr 1fr 1fr',
          gap: m ? 28 : 40,
          borderTop: `1px solid ${M.border}`,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/logo.png" alt="Marguerite" style={{ height: 34, width: 'auto', display: 'block' }} />
          </div>
          <p style={{ fontSize: 14, color: M.muted, marginTop: 14, maxWidth: 280, lineHeight: 1.6 }}>
            Cantine de marché, midi et soir. À deux pas d&apos;Oberkampf.
          </p>
        </div>
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#a99',
              marginBottom: 12,
            }}
          >
            Nous trouver
          </div>
          <address style={{ fontStyle: 'normal', fontSize: 14.5, lineHeight: 1.8, color: M.mutedDark }}>
            34 rue de la Folie-Méricourt
            <br />
            75011 Paris
            <br />
            <a href="tel:+33143000000" style={{ color: M.mutedDark, textDecoration: 'none' }}>
              01 43 00 00 00
            </a>
          </address>
        </div>
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#a99',
              marginBottom: 12,
            }}
          >
            Horaires
          </div>
          <div style={{ fontSize: 14.5, lineHeight: 1.8, color: M.mutedDark }}>
            Mar–Sam · 12h–14h30
            <br />
            Mar–Sam · 19h–22h30
            <br />
            Fermé dim. &amp; lun.
          </div>
        </div>
        <div
          style={{
            gridColumn: '1 / -1',
            marginTop: m ? 8 : 16,
            paddingTop: 20,
            borderTop: `1px solid ${M.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
            color: M.muted,
          }}
        >
          <span>© 2026 marguerite — Tous droits réservés</span>
          <span>
            Site créé par{' '}
            <a
              href="https://neuraweb.fr"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: M.tomato, textDecoration: 'none', fontWeight: 600 }}
            >
              NeuraWeb.fr
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
