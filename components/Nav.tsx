'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { M } from '@/lib/tokens';
import { useIsMobile } from '@/lib/useIsMobile';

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
          <Link href="/reservation" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#fff',
                background: M.ink,
                padding: '11px 22px',
                borderRadius: 999,
                display: 'inline-block',
              }}
            >
              Réserver
            </span>
          </Link>
        </div>
      )}

      {m && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/reservation" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#fff',
                background: M.ink,
                padding: '9px 16px',
                borderRadius: 999,
                display: 'inline-block',
              }}
            >
              Réserver
            </span>
          </Link>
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
        <Link
          href="/reservation"
          style={{
            textDecoration: 'none',
            marginTop: 12,
            display: 'inline-block',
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
              display: 'inline-block',
            }}
          >
            Réserver une table →
          </span>
        </Link>
      </div>
    )}
    </>
  );
}
