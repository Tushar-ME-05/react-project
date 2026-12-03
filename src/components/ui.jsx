import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import Planet from './Planet.jsx';

export function Reveal({ children, delay = 0, className, x = 0, y = 36 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function TextReveal({ text, as: Tag = 'h1', className }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              {word}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  );
}

export function Typing({ words }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[i % words.length];

  useEffect(() => {
    if (reduced) return;
    const full = !deleting && len === word.length;
    const t = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && len === 0) { setDeleting(false); setI((n) => n + 1); }
      else setLen((n) => n + (deleting ? -1 : 1));
    }, full ? 1600 : deleting ? 30 : 65);
    return () => clearTimeout(t);
  }, [len, deleting, word, reduced]);

  if (reduced) return <span>{words.join(' · ')}</span>;
  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{word.slice(0, len)}<span className="caret" /></span>
    </>
  );
}

export function Magnetic({ children }) {
  const x = useSpring(0, { stiffness: 220, damping: 14 });
  const y = useSpring(0, { stiffness: 220, damping: 14 });
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  return (
    <motion.span className="magnetic" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

export function Button({ to, href, children, variant = 'primary', external, ...rest }) {
  const cls = `btn btn-${variant}`;
  const el = to ? <Link className={cls} to={to} {...rest}>{children}</Link>
    : href ? <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>{children}</a>
    : <button className={cls} {...rest}>{children}</button>;
  return <Magnetic>{el}</Magnetic>;
}

export function Tilt({ children, className = '', style }) {
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  const move = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
    if (e.pointerType !== 'mouse') return;
    rx.set((0.5 - py) * 6);
    ry.set((px - 0.5) * 6);
  };
  return (
    <motion.article className={`card tilt ${className}`} style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 1100 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.article>
  );
}

export function Counter({ value, label, from = 0 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(from);
  useEffect(() => {
    if (!seen) return;
    const c = animate(from, value, { duration: 1.4, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, value, from]);
  return (
    <div className="counter" ref={ref}>
      <strong><span className="sr-only">{value}</span><span aria-hidden="true">{n}</span></strong>
      <span>{label}</span>
    </div>
  );
}

export function PageHero({ planet, eyebrow, title, lead, children, layout = 'right' }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 90]);
  return (
    <section className={`hero hero-${layout} hero-${planet}`}>
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{eyebrow}</motion.p>
        <TextReveal text={title} />
        {lead && <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>{lead}</motion.p>}
        {children}
      </div>
      <motion.div className="hero-planet" style={{ y }}>
        <Planet type={planet} />
      </motion.div>
    </section>
  );
}
