import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import LoginModal from './LoginModal';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Accueil', icon: '⬡' },
  { path: '/mises-a-jour', label: 'Mises à jour', icon: '↻' },
  { path: '/recrutement', label: 'Recrutement', icon: '✦' },
  { path: '/rapports-staff', label: 'Rapp. Staff', icon: '▣' },
  { path: '/rapports-animation', label: 'Rapp. Anim.', icon: '◈' },
  { path: '/rapports-incident', label: 'Incidents', icon: '⚠' },
  { path: '/rec', label: 'REC', icon: '◉' },
];

export default function Navbar() {
  const { currentUser, setIsLoginOpen, ROLE_COLORS } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const roleColor = ROLE_COLORS[currentUser.role] || 'gray';

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <NavLink to="/" className="navbar-brand" onClick={() => setMobileOpen(false)}>
            <div className="brand-logo">
              <span className="brand-scp">SCP</span>
              <span className="brand-site">SITE</span>
              <span className="brand-num">11</span>
            </div>
            <div className="brand-subtitle">FONDATION SCP</div>
          </NavLink>

          <div className="navbar-links">
            {navLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="navbar-user">
            <button
              className={`user-btn badge-${roleColor}`}
              onClick={() => setIsLoginOpen(true)}
            >
              <Shield size={14} />
              <span className="user-pseudo">{currentUser.pseudo}</span>
              <span className="user-role">{currentUser.role}</span>
            </button>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
          <button
            className={`mobile-user badge-${roleColor}`}
            onClick={() => { setIsLoginOpen(true); setMobileOpen(false); }}
          >
            <Shield size={14} />
            {currentUser.pseudo} — {currentUser.role}
          </button>
        </div>
      </nav>
      <LoginModal />
    </>
  );
}
