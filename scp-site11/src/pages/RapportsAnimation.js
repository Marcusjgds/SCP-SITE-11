import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Film } from 'lucide-react';

const CATEGORIES_ANIM = ['Brèche de confinement', 'Attaque GOI', 'Événement spécial', 'Test SCP', 'Scénario roleplay', 'Entraînement', 'Autre'];
const CAT_COLORS = {
  'Brèche de confinement': 'red', 'Attaque GOI': 'orange', 'Événement spécial': 'yellow',
  'Test SCP': 'blue', 'Scénario roleplay': 'green', 'Entraînement': 'blue', 'Autre': 'gray',
};

export default function RapportsAnimation() {
  const { data, addItem, deleteItem, canAnimate, isAdmin, ROLES } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [filterCat, setFilterCat] = useState('Tous');
  const [form, setForm] = useState({ nomAnimateur: '', titre: '', description: '', categorie: 'Brèche de confinement', date: '' });

  const canEdit = canAnimate() || isAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem('rapportsAnimation', form);
    setForm({ nomAnimateur: '', titre: '', description: '', categorie: 'Brèche de confinement', date: '' });
    setShowForm(false);
  };

  const filtered = filterCat === 'Tous' ? data.rapportsAnimation : data.rapportsAnimation.filter(r => r.categorie === filterCat);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title">Rapports <span>Animation</span></div>
          <div className="page-subtitle">// JOURNAL D'ANIMATION — SITE-11</div>
        </div>
      </div>

      <div className="container">
        {canEdit && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              <Plus size={16} /> Nouveau rapport d'animation
            </button>
          </div>
        )}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="modal-title">Nouveau rapport d'animation</div>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom de l'animateur</label>
                  <input className="form-input" value={form.nomAnimateur} onChange={e => setForm({...form, nomAnimateur: e.target.value})} placeholder="Pseudo de l'animateur" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Titre de l'animation</label>
                <input className="form-input" value={form.titre} onChange={e => setForm({...form, titre: e.target.value})} placeholder="Nom de l'événement" required />
              </div>
              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <select className="form-select" value={form.categorie} onChange={e => setForm({...form, categorie: e.target.value})}>
                  {CATEGORIES_ANIM.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Déroulé de l'animation..." required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><Plus size={14}/> Soumettre</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        <div className="tabs">
          {['Tous', ...CATEGORIES_ANIM].map(cat => (
            <button key={cat} className={`tab ${filterCat === cat ? 'active' : ''}`} onClick={() => setFilterCat(cat)}>{cat}</button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><Film size={32} /><p>Aucun rapport d'animation.</p></div>
        ) : (
          <div className="grid-2">
            {filtered.map(rapport => {
              const color = CAT_COLORS[rapport.categorie] || 'gray';
              return (
                <div key={rapport.id} className="card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                        {rapport.titre}
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span className={`badge badge-${color}`}>{rapport.categorie}</span>
                        <span className="badge badge-gray">Par {rapport.nomAnimateur}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>{rapport.date}</span>
                      {canEdit && (
                        <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem', color: 'var(--accent-red)' }} onClick={() => deleteItem('rapportsAnimation', rapport.id)}>
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>{rapport.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
