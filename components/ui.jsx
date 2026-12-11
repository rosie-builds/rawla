'use client';
import { motion, useReducedMotion } from 'framer-motion';

export function Icon({ name, size = 20 }) {
  const p = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
  };
  switch (name) {
    case 'bag':
      return (<svg {...p} aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>);
    case 'heart':
      return (<svg {...p} aria-hidden="true"><path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20Z" /></svg>);
    case 'user':
      return (<svg {...p} aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" /></svg>);
    case 'menu':
      return (<svg {...p} aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
    case 'close':
      return (<svg {...p} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>);
    case 'arrow':
      return (<svg {...p} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
    case 'plus':
      return (<svg {...p} aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>);
    case 'check':
      return (<svg {...p} aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>);
    case 'info':
      return (<svg {...p} aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
    case 'trash':
      return (<svg {...p} aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></svg>);
    case 'truck':
      return (<svg {...p} aria-hidden="true"><path d="M3 7h11v9H3zM14 11h4l3 3v2h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17.5" cy="18" r="1.6" /></svg>);
    default:
      return null;
  }
}

export function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M
      className={`reveal ${className}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export function Price({ value, className = '', lang }) {
  const n = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(value));
  return <span className={className}>{n} <span className="cur">{lang === 'ar' ? 'ج.م' : 'EGP'}</span></span>;
}
