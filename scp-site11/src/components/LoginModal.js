import React, { useState } from 'react';
import { useApp, ROLES } from '../context/AppContext';
import { X, Shield, LogIn } from 'lucide-react';

const FAKE_USERS = [
  { pseudo: 'Visiteur', role: ROLES.VISITEUR, password: '' },
  { pseudo: 'ModTest01', role: ROLES.MOD_TEST, password: 'modtest' },
  { pseudo: 'ModAlpha', role: ROLES.MODERATEUR, password: 'moderateur' },
  { pseudo: 'ModOmega', role: ROLES.MOD_AVANCE, password: 'modavance' },
  { pseudo: 'AnimTest01', role: ROLES.ANIMATEUR_TEST, password: 'animtest' },
  { pseudo: 'AnimBeta', role: ROLES.ANIMATEUR, password: 'animateur' },
  { pseudo: 'AnimOmega', role: ROLES.ANIM_AVANCE, password: 'animavance' },
  { pseudo: 'CoFounder', role: ROLES.CO_FONDATEUR, password: 'cofondateur' },
  { pseudo: 'Fondateur', role: ROLES.FONDATEUR, password: 'fondateur' },
];

export default function LoginModal() {
  const { isLoginOpen, setIsLoginOpen, setCurrentUser, currentUser, ROLE_COLORS } = useApp();
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isLoginOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (!pseudo.trim()) { setError('Entrez un pseudo.'); return; }
    const user = FAKE_USERS.find(
      u => u.pseudo.toLowerCase() === pseudo.toLowerCase() && u.password === password
    );
    if (!user) { setError('Identifiants incorrects.'); return; }
    setCurrentUser({ pseudo: user.pseudo, role: user.role });
    setIsLoginOpen(false);
    setPseudo(''); setPassword(''); setError('');
  };

  const handleLogout = () => {
    setCurrentUser({ pseudo: 'Visiteur', role: ROLES.VISITEUR });
    setIsLoginOpen(false);
  };

  const roleColor = ROLE_COLORS[currentUser.role] || 'gray';

  return (
    <div className="modal-overlay" onClick={() => setIsLoginOpen(false)}>
      <div className="modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setIsLoginOpen(false)}><X size={20} /></button>
        <div className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Shield size={18} color="var(--accent-red)" />
          Authentification
        </div>

        {currentUser.role !== ROLES.VISITEUR ? (
          <div>
            <div style={{ marginBottom: 20, padding: '16px', background: 'var(--bg-primary)', borderRadius: 4, border: '1px solid var(--border-color)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase' }}>Connecté en tant que</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{currentUser.pseudo}</div>
                <span className={`badge badge-${roleColor}`}>{currentUser.role}</span>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>
              Se déconnecter
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16, padding: '12px', background: 'rgba(192,57,43,0.05)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 3, fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              ⚠ Accès restreint — Fondation SCP Site-11
            </div>
            <div className="form-group">
              <label className="form-label">Pseudo</label>
              <input className="form-input" type="text" value={pseudo} onChange={e => setPseudo(e.target.value)} placeholder="Votre pseudo" autoFocus />
            </div>
            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <div style={{ color: 'var(--accent-red)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: 12 }}>{error}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <LogIn size={16} /> Connexion
            </button>
            <div style={{ marginTop: 16, padding: '12px', background: 'var(--bg-primary)', borderRadius: 3, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>Comptes de démo :</div>
              <div>Fondateur / fondateur · ModAlpha / moderateur</div>
              <div>AnimBeta / animateur · CoFounder / cofondateur</div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
