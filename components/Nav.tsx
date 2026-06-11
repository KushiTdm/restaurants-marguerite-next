'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { M } from '@/lib/tokens';
import { useIsMobile } from '@/lib/useIsMobile';

const WA_URL =
  'https://wa.me/33143000000?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20une%20table%20chez%20Marguerite';

const WaIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.42-1.42a9.94 9.94 0 0 0 4.57 1.11c5.46 0 9.91-4.45 9.91-9.91C22 6.45 17.5 2 12.04 2zm5.52 14.09c-.23.63-1.35 1.21-1.85 1.28-.5.07-1.05.1-1.69-.11-.38-.12-.88-.28-1.51-.55-2.65-1.14-4.38-3.79-4.51-3.97-.13-.18-1.07-1.43-1.07-2.72 0-1.3.68-1.94 1.01-2.28.33-.34.72-.42 1-.42.27 0 .53 0 .77.01.24.01.57-.09.88.67.32.77.98 2.35 1.07 2.52.09.17.15.37.03.59-.12.22-.18.35-.36.54-.17.19-.37.42-.53.57-.17.17-.34.34-.15.68.19.34.85 1.4 1.83 2.27 1.26 1.12 2.32 1.47 2.65 1.64.33.17.52.14.71-.08.2-.23.84-1 1.06-1.34.22-.34.44-.28.74-.17.3.11 1.9.9 2.22 1.06.32.17.54.25.62.39.08.14.08.78-.15 1.41z" />
  </svg>
);

export default function Nav() {
  const pathname = usePathname();
  const m = useIsMobile();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!m) setOpen(false);
  }, [m]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navItem = (path: string, dim = false): React.CSSProperties => ({
    fontSize: m ? 22 : 14.5,
    color: pathname === path ? M.tomato : dim ? M.muted : M.ink,
    fontWeight: m ? 500 : 500,
    letterSpacing: '-0.01em',
    textDecoration: 'none',
    transition: 'color .15s',
  });

  const onHomeAnchor = (id: string) => (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        const navH = m ? 57 : 86;
        const top = window.scrollY + el.getBoundingClientRect().top - navH + 1;
        window.scrollTo({ top, behavior: 'smooth' });
        history.replaceState(null, '', `/#${id}`);
      }
      setOpen(false);
    }
  };

  const links = (
    <>
      <Link href="/carte" style={navItem('/carte')}>
        La carte
      </Link>
      <a href="/#formule" onClick={onHomeAnchor('formule')} style={navItem('', true)}>
        Le midi
      </a>
      <a href="/#lieu" onClick={onHomeAnchor('lieu')} style={navItem('', true)}>
        Le lieu
      </a>
      <a href="/#acces" onClick={onHomeAnchor('acces')} style={navItem('', true)}>
        Nous trouver
      </a>
    </>
  );

  return (
    <>
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(252,251,248,.96)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: m ? '16px 20px' : '22px 56px',
        borderBottom: `1px solid ${M.border}`,
      }}
    >
      <Link
        href="/"
        style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
      >
        <svg width={m ? 24 : 26} height={m ? 24 : 26} viewBox="0 0 34 34" aria-hidden="true">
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
        <span
          style={{
            fontSize: m ? 19 : 21,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: M.ink,
          }}
        >
          marguerite
        </span>
      </Link>

      {!m && (
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#fff',
                background: M.ink,
                padding: '11px 22px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <WaIcon /> Réserver
            </span>
          </a>
        </div>
      )}

      {m && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#fff',
                background: M.ink,
                padding: '9px 16px',
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <WaIcon size={14} /> Réserver
            </span>
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            style={{
              width: 40,
              height: 40,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {open ? (
                <g stroke={M.ink} strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="4" x2="18" y2="18" />
                  <line x1="18" y1="4" x2="4" y2="18" />
                </g>
              ) : (
                <g stroke={M.ink} strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="19" y2="6" />
                  <line x1="3" y1="11" x2="19" y2="11" />
                  <line x1="3" y1="16" x2="19" y2="16" />
                </g>
              )}
            </svg>
          </button>
        </div>
      )}

    </nav>
    {m && open && (
      <div
        style={{
          position: 'fixed',
          top: 57,
          left: 0,
          right: 0,
          bottom: 0,
          background: M.paper,
          zIndex: 49,
          display: 'flex',
          flexDirection: 'column',
          padding: '28px 24px 40px',
          gap: 24,
        }}
      >
        {links}
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: 'none',
            marginTop: 12,
            display: 'inline-flex',
            alignSelf: 'flex-start',
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: '#fff',
              background: M.tomato,
              padding: '14px 28px',
              borderRadius: 999,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <WaIcon size={18} /> Réserver via WhatsApp →
          </span>
        </a>
      </div>
    )}
    </>
  );
}
