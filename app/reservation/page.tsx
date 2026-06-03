'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Photo from '@/components/Photo';
import { M } from '@/lib/tokens';
import { PHOTOS } from '@/lib/photos';
import { useIsMobile } from '@/lib/useIsMobile';

const STEPS = ['Couverts', 'Date & service', 'Heure', 'Vos coordonnées'];

const fmtDay = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }).format(d).replace('.', '');
const fmtFull = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);

const SLOTS: Record<string, [string, boolean?][]> = {
  midi: [
    ['12:00'],
    ['12:15'],
    ['12:30', true],
    ['12:45'],
    ['13:00'],
    ['13:15'],
    ['13:30'],
    ['13:45'],
    ['14:00'],
  ],
  soir: [
    ['19:00'],
    ['19:15'],
    ['19:30'],
    ['19:45', true],
    ['20:00'],
    ['20:15'],
    ['20:30'],
    ['21:00'],
    ['21:30'],
    ['22:00'],
  ],
};

const DAYS = (() => {
  const t = new Date(2026, 5, 2);
  const out: { d: Date; closed: boolean }[] = [];
  for (let i = 0; i < 18; i++) {
    const d = new Date(t);
    d.setDate(t.getDate() + i);
    const dow = d.getDay();
    out.push({ d, closed: dow === 0 || dow === 1 });
  }
  return out;
})();

type Reservation = {
  party: number;
  dateIdx: number | null;
  service: string | null;
  time: string | null;
  first: string;
  last: string;
  phone: string;
  email: string;
  occasion: string;
  notes: string;
};

const inputCss = (error?: string): React.CSSProperties => ({
  width: '100%',
  fontFamily: M.font,
  fontSize: 15,
  padding: '12px 16px',
  border: `1.5px solid ${error ? M.tomato : 'rgba(26,23,20,.18)'}`,
  borderRadius: 8,
  outline: 'none',
  background: '#fff',
  color: M.ink,
  boxSizing: 'border-box',
});

export default function ReservationPage() {
  const router = useRouter();
  const m = useIsMobile();
  const [step, setStep] = useState(0);
  const [r, setR] = useState<Reservation>({
    party: 2,
    dateIdx: null,
    service: null,
    time: null,
    first: '',
    last: '',
    phone: '',
    email: '',
    occasion: 'Aucune',
    notes: '',
  });
  const [touched, setTouched] = useState(false);
  const [ref] = useState(() => 'MAR-' + Math.random().toString(36).slice(2, 6).toUpperCase());
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      window.scrollTo({ top: 0 });
    } catch {}
  }, [step, done]);

  const set = (patch: Partial<Reservation>) => setR((x) => ({ ...x, ...patch }));

  const errs = {
    first: !r.first.trim() ? 'requis' : '',
    last: !r.last.trim() ? 'requis' : '',
    phone: !r.phone.trim()
      ? 'requis'
      : !/^[0-9 +.()-]{8,}$/.test(r.phone.trim())
      ? 'numéro invalide'
      : '',
    email: !r.email.trim()
      ? 'requis'
      : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email.trim())
      ? 'email invalide'
      : '',
  };

  const canProceed = [
    !!r.party,
    r.dateIdx !== null && !!r.service,
    !!r.time,
    !errs.first && !errs.last && !errs.phone && !errs.email,
  ][step];

  const next = () => {
    if (step === 3) {
      if (!canProceed) {
        setTouched(true);
        return;
      }
      setDone(true);
      return;
    }
    if (!canProceed) {
      setTouched(true);
      return;
    }
    setTouched(false);
    setStep((s) => s + 1);
  };

  const back = () => {
    if (step === 0) router.push('/');
    else {
      setTouched(false);
      setStep((s) => s - 1);
    }
  };

  const recap = [
    {
      k: 'Couverts',
      v: r.party
        ? r.party === 9
          ? '9 et +'
          : r.party + (r.party > 1 ? ' personnes' : ' personne')
        : null,
    },
    { k: 'Date', v: r.dateIdx !== null ? fmtFull(DAYS[r.dateIdx].d) : null },
    { k: 'Service', v: r.service ? (r.service === 'midi' ? 'Le midi' : 'Le soir') : null },
    { k: 'Heure', v: r.time },
  ];

  const btnPrimary: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
    background: M.tomato,
    padding: '14px 26px',
    borderRadius: 999,
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  };

  const btnSecondary: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 600,
    color: M.ink,
    background: 'transparent',
    padding: '14px 22px',
    borderRadius: 999,
    border: 'none',
    cursor: 'pointer',
    boxShadow: 'inset 0 0 0 1.5px rgba(26,23,20,.2)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  };

  if (done) {
    return (
      <div style={{ fontFamily: M.font, background: M.paper, minHeight: '100vh' }}>
        <div
          style={{
            maxWidth: 640,
            margin: '0 auto',
            padding: m ? '40px 20px 64px' : '64px 32px 90px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: M.tomato,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              fontSize: 28,
            }}
          >
            ✓
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '.28em',
              textTransform: 'uppercase',
              color: M.tomato,
            }}
          >
            Réservation confirmée
          </div>
          <h1
            style={{
              fontSize: m ? 'clamp(30px,9vw,42px)' : 'clamp(36px,5vw,54px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              margin: '12px 0 0',
              lineHeight: 1.08,
            }}
          >
            À très vite, {r.first || 'cher convive'}.
          </h1>
          <p
            style={{
              fontSize: 15.5,
              lineHeight: 1.6,
              color: M.mutedDark,
              maxWidth: 440,
              margin: '14px auto 0',
            }}
          >
            Un e-mail de confirmation part à l&apos;instant. On garde votre table 15 minutes.
          </p>

          {/* confirmation card */}
          <div
            style={{
              background: '#fff',
              border: `1.5px solid rgba(26,23,20,.12)`,
              borderRadius: 12,
              textAlign: 'left',
              marginTop: 32,
              padding: m ? '22px 22px' : '28px 32px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                borderBottom: `1px solid rgba(26,23,20,.08)`,
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="18" height="18" viewBox="0 0 34 34" aria-hidden="true">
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
                <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>
                  marguerite
                </span>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '.12em',
                  color: M.muted,
                }}
              >
                RÉF. {ref}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: m ? '1fr' : '1fr 1fr', gap: '12px 24px' }}>
              {[
                ['Au nom de', `${r.first} ${r.last}`],
                ['Couverts', recap[0].v],
                ['Date', recap[1].v],
                ['Service', `${recap[2].v} · ${r.time}`],
                ['Téléphone', r.phone],
                ['Occasion', r.occasion],
              ].map(([k, v]) => (
                <div key={k}>
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: '.12em',
                      textTransform: 'uppercase',
                      color: M.muted,
                    }}
                  >
                    {k}
                  </div>
                  <div
                    style={{
                      fontSize: 15.5,
                      marginTop: 3,
                      textTransform: k === 'Date' ? 'capitalize' : 'none',
                    }}
                  >
                    {v}
                  </div>
                </div>
              ))}
            </div>
            {r.notes && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: `1px solid rgba(26,23,20,.08)`,
                  fontSize: 13.5,
                  color: M.muted,
                  fontStyle: 'italic',
                }}
              >
                « {r.notes} »
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'center',
              marginTop: 26,
              flexWrap: 'wrap',
            }}
          >
            <button onClick={() => router.push('/carte')} style={btnPrimary}>
              Voir la carte
            </button>
            <button onClick={() => router.push('/')} style={btnSecondary}>
              Retour à l&apos;accueil
            </button>
          </div>
          <div style={{ marginTop: 20, fontSize: 13, color: M.muted }}>
            34 rue de la Folie-Méricourt, 75011 ·{' '}
            <a href="tel:+33143000000" style={{ color: M.muted, textDecoration: 'none' }}>
              01 43 00 00 00
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: M.font, background: M.paper, minHeight: '100vh' }}>
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: m ? '28px 20px 56px' : '40px 56px 80px',
        }}
      >
        {/* header */}
        <div style={{ marginBottom: m ? 24 : 36 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '.28em',
              textTransform: 'uppercase',
              color: M.tomato,
            }}
          >
            Réservation
          </div>
          <h1
            style={{
              fontSize: m ? 'clamp(34px,10vw,46px)' : 'clamp(40px,5vw,64px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.04,
              margin: '8px 0 22px',
            }}
          >
            Réservez votre table
          </h1>
          {/* stepper */}
          <div
            style={{
              display: 'flex',
              gap: 6,
              flexWrap: m ? 'nowrap' : 'wrap',
              overflowX: m ? 'auto' : 'visible',
              paddingBottom: m ? 4 : 0,
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {STEPS.map((s, i) => (
              <div
                key={s}
                style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}
              >
                <span
                  style={{
                    fontSize: m ? 12 : 13,
                    fontWeight: 600,
                    padding: m ? '6px 12px' : '6px 16px',
                    borderRadius: 999,
                    background:
                      i === step ? M.tomato : i < step ? M.ink : 'transparent',
                    color: i <= step ? '#fff' : M.muted,
                    border: i > step ? `1.5px solid rgba(26,23,20,.15)` : 'none',
                    opacity: i > step ? 0.5 : 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {i < step ? '✓' : i + 1} {m ? s.split(' ')[0] : s}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    style={{
                      width: m ? 12 : 20,
                      height: 1,
                      background: 'rgba(26,23,20,.15)',
                      display: 'inline-block',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: m ? '1fr' : '1fr 300px',
            gap: m ? 28 : 48,
            alignItems: 'start',
          }}
        >
          <div>
            {step === 0 && (
              <div>
                <h2
                  style={{
                    fontSize: m ? 24 : 28,
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    margin: '0 0 6px',
                  }}
                >
                  Vous serez combien&nbsp;?
                </h2>
                <p style={{ fontSize: 14, color: M.muted, marginBottom: 22 }}>
                  Choisissez le nombre de couverts.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <button
                      key={n}
                      onClick={() => set({ party: n })}
                      style={{
                        width: m ? 54 : 60,
                        height: m ? 54 : 60,
                        fontSize: m ? 20 : 22,
                        fontWeight: 600,
                        cursor: 'pointer',
                        borderRadius: 12,
                        border: `2px solid ${r.party === n ? M.tomato : 'rgba(26,23,20,.15)'}`,
                        background: r.party === n ? M.tomato : '#fff',
                        color: r.party === n ? '#fff' : M.ink,
                        transition: 'all .14s',
                      }}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    onClick={() => set({ party: 9 })}
                    style={{
                      height: m ? 54 : 60,
                      padding: '0 18px',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      borderRadius: 12,
                      border: `2px solid ${r.party === 9 ? M.tomato : 'rgba(26,23,20,.15)'}`,
                      background: r.party === 9 ? M.tomato : '#fff',
                      color: r.party === 9 ? '#fff' : M.ink,
                      transition: 'all .14s',
                    }}
                  >
                    9 et +
                  </button>
                </div>
                {r.party === 9 && (
                  <p style={{ fontSize: 13.5, color: M.tomato, marginTop: 16 }}>
                    Pour les grandes tablées, appelez le{' '}
                    <a href="tel:+33143000000" style={{ color: M.tomato }}>
                      01 43 00 00 00
                    </a>
                    .
                  </p>
                )}
              </div>
            )}

            {step === 1 && (
              <div>
                <h2
                  style={{
                    fontSize: m ? 24 : 28,
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    margin: '0 0 6px',
                  }}
                >
                  Quel jour&nbsp;?
                </h2>
                <p style={{ fontSize: 14, color: M.muted, marginBottom: 18 }}>
                  Fermé dimanche et lundi.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    overflowX: 'auto',
                    paddingBottom: 10,
                    marginBottom: 22,
                    WebkitOverflowScrolling: 'touch',
                  }}
                >
                  {DAYS.map((day, i) => (
                    <button
                      key={i}
                      disabled={day.closed}
                      onClick={() => set({ dateIdx: i })}
                      style={{
                        flexShrink: 0,
                        width: m ? 58 : 62,
                        padding: '10px 0',
                        textAlign: 'center',
                        borderRadius: 12,
                        cursor: day.closed ? 'not-allowed' : 'pointer',
                        border: `2px solid ${r.dateIdx === i ? M.tomato : 'rgba(26,23,20,.1)'}`,
                        background: r.dateIdx === i ? M.tomato : day.closed ? 'transparent' : '#fff',
                        color: day.closed
                          ? 'rgba(26,23,20,.25)'
                          : r.dateIdx === i
                          ? '#fff'
                          : M.ink,
                        opacity: day.closed ? 0.6 : 1,
                        transition: 'all .14s',
                      }}
                    >
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '.06em',
                        }}
                      >
                        {fmtDay(day.d)}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 600,
                          lineHeight: 1.2,
                          marginTop: 2,
                        }}
                      >
                        {day.d.getDate()}
                      </div>
                      {day.closed && <div style={{ fontSize: 8.5, marginTop: 1 }}>fermé</div>}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '.12em',
                    textTransform: 'uppercase',
                    color: M.muted,
                    marginBottom: 10,
                  }}
                >
                  Service
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    maxWidth: 440,
                  }}
                >
                  {[
                    ['midi', 'Le midi', '12h – 14h30'],
                    ['soir', 'Le soir', '19h – 22h30'],
                  ].map(([id, t, h]) => (
                    <button
                      key={id}
                      onClick={() => set({ service: id, time: null })}
                      style={{
                        textAlign: 'left',
                        padding: m ? '16px 16px' : '18px 20px',
                        borderRadius: 12,
                        cursor: 'pointer',
                        border: `2px solid ${r.service === id ? M.tomato : 'rgba(26,23,20,.12)'}`,
                        background: r.service === id ? 'rgba(226,85,58,.06)' : '#fff',
                        color: M.ink,
                        transition: 'all .14s',
                      }}
                    >
                      <div style={{ fontSize: m ? 17 : 20, fontWeight: 500 }}>{t}</div>
                      <div style={{ fontSize: 13, color: M.muted, marginTop: 2 }}>{h}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2
                  style={{
                    fontSize: m ? 24 : 28,
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    margin: '0 0 6px',
                  }}
                >
                  À quelle heure&nbsp;?
                </h2>
                <p style={{ fontSize: 14, color: M.muted, marginBottom: 20 }}>
                  {r.service === 'midi' ? 'Service du midi' : 'Service du soir'} ·{' '}
                  {r.dateIdx !== null ? fmtFull(DAYS[r.dateIdx].d) : ''}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 480 }}>
                  {(SLOTS[r.service || 'midi'] || []).map(([t, full]) => (
                    <button
                      key={t}
                      disabled={!!full}
                      onClick={() => set({ time: t })}
                      style={{
                        padding: '12px 16px',
                        fontSize: 15,
                        fontWeight: 600,
                        borderRadius: 999,
                        cursor: full ? 'not-allowed' : 'pointer',
                        border: `2px solid ${r.time === t ? M.tomato : 'rgba(26,23,20,.12)'}`,
                        background: r.time === t ? M.tomato : full ? 'transparent' : '#fff',
                        color: full ? 'rgba(26,23,20,.3)' : r.time === t ? '#fff' : M.ink,
                        textDecoration: full ? 'line-through' : 'none',
                        transition: 'all .14s',
                      }}
                    >
                      {t}
                      {full ? ' ·' : ''}
                      {full && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: 9,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                          }}
                        >
                          complet
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2
                  style={{
                    fontSize: m ? 24 : 28,
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    margin: '0 0 6px',
                  }}
                >
                  Vos coordonnées
                </h2>
                <p style={{ fontSize: 14, color: M.muted, marginBottom: 22 }}>
                  Pour confirmer et vous prévenir en cas d&apos;imprévu.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: m ? '1fr' : '1fr 1fr',
                    gap: 14,
                    maxWidth: 560,
                  }}
                >
                  {[
                    ['first', 'Prénom', '', 'text', errs.first],
                    ['last', 'Nom', '', 'text', errs.last],
                    ['phone', 'Téléphone', '06 12 34 56 78', 'tel', errs.phone],
                    ['email', 'E-mail', 'vous@exemple.fr', 'email', errs.email],
                  ].map(([key, label, placeholder, type, err]) => (
                    <label key={key} style={{ display: 'block' }}>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '.12em',
                          textTransform: 'uppercase',
                          color: touched && err ? M.tomato : M.muted,
                          marginBottom: 6,
                        }}
                      >
                        {label}
                        {touched && err ? ` · ${err}` : ''}
                      </div>
                      <input
                        type={type}
                        value={r[key as keyof Reservation] as string}
                        onChange={(e) => set({ [key]: e.target.value })}
                        placeholder={placeholder}
                        style={inputCss(touched ? (err as string) : undefined)}
                      />
                    </label>
                  ))}
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '.12em',
                        textTransform: 'uppercase',
                        color: M.muted,
                        marginBottom: 6,
                      }}
                    >
                      Occasion (facultatif)
                    </div>
                    <select
                      value={r.occasion}
                      onChange={(e) => set({ occasion: e.target.value })}
                      style={{ ...inputCss(), appearance: 'none', cursor: 'pointer' }}
                    >
                      {['Aucune', 'Anniversaire', 'En amoureux', 'Entre amis', "Dîner d'affaires", 'Autre'].map(
                        (o) => (
                          <option key={o}>{o}</option>
                        )
                      )}
                    </select>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '.12em',
                        textTransform: 'uppercase',
                        color: M.muted,
                        marginBottom: 6,
                      }}
                    >
                      Note pour la maison (facultatif)
                    </div>
                    <textarea
                      value={r.notes}
                      onChange={(e) => set({ notes: e.target.value })}
                      rows={3}
                      placeholder="Allergies, poussette, terrasse…"
                      style={{ ...inputCss(), resize: 'vertical' }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                gap: 12,
                marginTop: m ? 28 : 36,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button onClick={back} style={btnSecondary}>
                ← {step === 0 ? 'Annuler' : 'Retour'}
              </button>
              <button
                onClick={next}
                style={{ ...btnPrimary, opacity: !canProceed ? 0.55 : 1 }}
              >
                {step === 3 ? 'Confirmer →' : 'Continuer →'}
              </button>
            </div>
          </div>

          {/* sidebar */}
          <aside
            style={{
              position: m ? 'static' : 'sticky',
              top: 86,
              order: m ? -1 : 0,
            }}
          >
            {!m && (
              <Photo
                from="#E8754F"
                to="#C23E26"
                src={PHOTOS.sidebar}
                caption="Votre table vous attend"
                tag="salle"
                style={{ height: 140, borderRadius: 12 }}
              />
            )}
            <div
              style={{
                background: '#fff',
                border: `1.5px solid rgba(26,23,20,.1)`,
                borderRadius: 12,
                padding: m ? '18px 20px' : '22px 24px',
                marginTop: 0,
              }}
            >
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  borderBottom: `1px solid rgba(26,23,20,.08)`,
                  paddingBottom: 12,
                  marginBottom: 14,
                }}
              >
                Votre réservation
              </div>
              {recap.map((x) => (
                <div
                  key={x.k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '7px 0',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '.1em',
                      textTransform: 'uppercase',
                      color: M.muted,
                    }}
                  >
                    {x.k}
                  </span>
                  <span
                    style={{
                      fontSize: 14,
                      textAlign: 'right',
                      textTransform: x.k === 'Date' ? 'capitalize' : 'none',
                      color: x.v ? M.ink : 'rgba(26,23,20,.3)',
                    }}
                  >
                    {x.v || '—'}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: `1px solid rgba(26,23,20,.08)`,
                  fontSize: 12.5,
                  color: M.muted,
                  lineHeight: 1.6,
                }}
              >
                34 rue de la Folie-Méricourt · Table gardée 15 min.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
