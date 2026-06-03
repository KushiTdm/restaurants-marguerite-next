'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Photo from '@/components/Photo';
import { M } from '@/lib/tokens';
import { ARDOISE_DU_JOUR } from '@/lib/menu-data';
import { PHOTOS } from '@/lib/photos';
import { useIsMobile } from '@/lib/useIsMobile';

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
            <button
              onClick={() => router.push('/reservation')}
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#fff',
                background: M.tomato,
                padding: '14px 26px',
                borderRadius: 999,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Réserver une table
            </button>
            <button
              onClick={() => router.push('/carte')}
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: M.ink,
                boxShadow: 'inset 0 0 0 1.5px rgba(26,23,20,.2)',
                padding: '14px 24px',
                borderRadius: 999,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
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
            alignSelf: m ? 'flex-start' : 'auto',
          }}
        >
          Réserver maintenant →
        </button>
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
            <svg width="22" height="22" viewBox="0 0 34 34" aria-hidden="true">
              <g fill={M.tomato}>
                <circle cx="17" cy="6" r="4" />
                <circle cx="17" cy="28" r="4" />
                <circle cx="6" cy="17" r="4" />
                <circle cx="28" cy="17" r="4" />
                <circle cx="9.2" cy="9.2" r="4" />
                <circle cx="24.8" cy="9.2" r="4" />
                <circle cx="9.2" cy="24.8" r="4" />
                <circle cx="24.8" cy="24.8" r="4" />
              </g>
              <circle cx="17" cy="17" r="5" fill={M.saf} />
            </svg>
            <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>marguerite</span>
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
      </footer>
    </div>
  );
}
