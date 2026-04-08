import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Shield, Users, AlertTriangle, Activity, ChevronRight, Star, Zap, Lock } from 'lucide-react';
import './Home.css';

const STATS = [
  { label: 'Joueurs actifs (2026)', value: '1,247', icon: Users, color: 'green' },
  { label: 'SCPs confinés', value: '34', icon: Lock, color: 'red' },
  { label: 'Incidents résolus', value: '89', icon: AlertTriangle, color: 'orange' },
  { label: 'Missions complétées', value: '312', icon: Activity, color: 'blue' },
];

const SITE_INFO = [
  { label: 'Niveau de sécurité', value: 'OMEGA-5', color: 'red' },
  { label: 'Statut opérationnel', value: 'EN LIGNE', color: 'green' },
  { label: 'Classe du site', value: 'ARMÉ', color: 'orange' },
  { label: 'Personnel actif', value: '87 / 100', color: 'blue' },
];

const QUICK_LINKS = [
  { path: '/mises-a-jour', label: 'Mises à jour', desc: 'Derniers patches & changements', icon: Zap, color: 'blue' },
  { path: '/recrutement', label: 'Recrutement', desc: 'Rejoindre le Site-11', icon: Users, color: 'green' },
  { path: '/rapports-staff', label: 'Rapports Staff', desc: 'Activité de l\'équipe', icon: Shield, color: 'orange' },
  { path: '/rapports-incident', label: 'Incidents', desc: 'Journaux de sécurité', icon: AlertTriangle, color: 'red' },
];

export default function Home() {
  const { data } = useApp();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    let raf;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192,57,43,${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);

  const latestUpdate = data.majJeu[0];
  const latestIncident = data.rapportsIncident[0];

  return (
    <div className="home page-wrapper">
      {/* Hero */}
      <section className="hero">
        <canvas ref={canvasRef} className="hero-canvas" />
        <div className="hero-content container">
          <div className="hero-badge">
            <span className="scp-tag">SITE-11 — FONDATION SCP</span>
          </div>
          <div className="hero-logo-area">
            <div className="scp-logo-big">
              <div className="logo-ring">
                <div className="logo-inner">
                  <span className="logo-scp">SCP</span>
                  <span className="logo-dash">—</span>
                  <span className="logo-site">SITE</span>
                  <span className="logo-eleven">11</span>
                </div>
              </div>
            </div>
          </div>
          <h1 className="hero-title">
            <span className="hero-title-secure">Secure.</span>
            <span className="hero-title-contain">Contain.</span>
            <span className="hero-title-protect">Protect.</span>
          </h1>
          <p className="hero-desc">
            Bienvenue au Site-11 de la Fondation SCP. Portail officiel du personnel autorisé.<br/>
            Toute activité est enregistrée et surveillée. Niveau de clairance requis.
          </p>
          <div className="hero-actions">
            <Link to="/recrutement" className="btn btn-primary">
              <Users size={16} /> Rejoindre le Site-11
            </Link>
            <Link to="/mises-a-jour" className="btn btn-secondary">
              <Activity size={16} /> Dernières nouvelles
            </Link>
          </div>
        </div>
        <div className="hero-scan-line" />
      </section>

      {/* Site Status */}
      <section className="section container">
        <div className="site-status-grid">
          {SITE_INFO.map(item => (
            <div key={item.label} className="status-item">
              <div className="status-label">{item.label}</div>
              <div className={`status-value status-${item.color}`}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section container">
        <h2 className="section-title">Statistiques du Site</h2>
        <div className="grid-4 stats-grid">
          {STATS.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`stat-card stat-${stat.color}`}>
                <div className="stat-icon"><Icon size={22} /></div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Links */}
      <section className="section container">
        <h2 className="section-title">Navigation rapide</h2>
        <div className="grid-2 quick-links">
          {QUICK_LINKS.map(link => {
            const Icon = link.icon;
            return (
              <Link key={link.path} to={link.path} className={`quick-card quick-${link.color}`}>
                <div className="quick-icon"><Icon size={24} /></div>
                <div className="quick-text">
                  <div className="quick-title">{link.label}</div>
                  <div className="quick-desc">{link.desc}</div>
                </div>
                <ChevronRight size={20} className="quick-arrow" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest news row */}
      <section className="section container">
        <div className="news-row">
          {latestUpdate && (
            <div className="news-card">
              <div className="news-header">
                <span className="scp-tag">DERNIÈRE MAJ</span>
                <span className="badge badge-blue">{latestUpdate.version}</span>
              </div>
              <h3 className="news-title">{latestUpdate.titre}</h3>
              <p className="news-date">{latestUpdate.date}</p>
              <ul className="news-list">
                {latestUpdate.contenu.slice(0, 3).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <Link to="/mises-a-jour" className="news-link">Voir toutes les mises à jour <ChevronRight size={14} /></Link>
            </div>
          )}

          {latestIncident && (
            <div className="news-card news-card-red">
              <div className="news-header">
                <span className="scp-tag" style={{ borderColor: 'rgba(192,57,43,0.6)', color: 'var(--accent-red)' }}>DERNIER INCIDENT</span>
                <span className="badge badge-red">{latestIncident.typeIncident}</span>
              </div>
              <h3 className="news-title">{latestIncident.nomIncident}</h3>
              <p className="news-date">{latestIncident.date} à {latestIncident.heure}</p>
              <p className="news-body">{latestIncident.description.slice(0, 150)}...</p>
              <Link to="/rapports-incident" className="news-link">Voir tous les incidents <ChevronRight size={14} /></Link>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="brand-scp" style={{ fontSize: '1.1rem' }}>SCP</span>
              <span style={{ fontFamily: 'var(--font-display)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>SITE-11</span>
            </div>
            <div className="footer-text">
              Fondation SCP — Site-11 · Portail officiel · {new Date().getFullYear()}
            </div>
            <div className="footer-motto">Sécuriser. Contenir. Protéger.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
