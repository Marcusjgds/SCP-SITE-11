import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Zap, ChevronDown, ChevronUp } from 'lucide-react';

const UPDATE_TYPES = ['Mise à jour majeure', 'Mise à jour mineure', 'Correctif', 'Annonce', 'Événement'];

const TYPE_COLORS = {
  'Mise à jour majeure': 'red',
  'Mise à jour mineure': 'blue',
  'Correctif': 'orange',
  'Annonce': 'green',
  'Événement': 'yellow',
};

export default function MisesAJour() {
  const { data, addItem, deleteItem, isAdmin, canModerate } = useApp();
  const [expanded, setExpanded] = useState(data.majJeu[0]?.id || null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ version: '', titre: '', date: '', type: 'Mise à jour majeure', contenu: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem('majJeu', {
      ...form,
      contenu: form.contenu.split('\n').filter(l => l.trim()),
    });
    setForm({ version: '', titre: '', date: '', type: 'Mise à jour majeure', contenu: '' });
    setShowForm(false);
  };

  const canEdit = canModerate() || isAdmin();

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title"><span>Mises</span> à jour</div>
          <div className="page-subtitle">// JOURNAL DE VERSIONS — SITE-11</div>
        </div>
      </div>

      <div className="container">
        {canEdit && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              <Plus size={16} /> Ajouter une mise à jour
            </button>
          </div>
        )}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="modal-title">Nouvelle mise à jour</div>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Version</label>
                  <input className="form-input" value={form.version} onChange={e => setForm({...form, version: e.target.value})} placeholder="v2.5.0" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Titre</label>
                <input className="form-input" value={form.titre} onChange={e => setForm({...form, titre: e.target.value})} placeholder="Titre de la mise à jour" required />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  {UPDATE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Contenu (une ligne = un point)</label>
                <textarea className="form-textarea" style={{ minHeight: 120 }} value={form.contenu} onChange={e => setForm({...form, contenu: e.target.value})} placeholder={"Ajout de SCP-682\nRefonte du système\nCorrection de bugs"} required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><Plus size={14}/> Publier</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {data.majJeu.length === 0 && (
            <div className="empty-state"><Zap size={32} /><p>Aucune mise à jour.</p></div>
          )}
          {data.majJeu.map(maj => {
            const isExpanded = expanded === maj.id;
            const color = TYPE_COLORS[maj.type] || 'gray';
            return (
              <div key={maj.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <button
                  style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left' }}
                  onClick={() => setExpanded(isExpanded ? null : maj.id)}
                >
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                    <span className={`badge badge-${color}`}>{maj.version}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{maj.titre}</span>
                    <span className={`badge badge-${color}`} style={{ opacity: 0.7 }}>{maj.type}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>{maj.date}</span>
                  {isExpanded ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                </button>
                {isExpanded && (
                  <div style={{ padding: '0 24px 20px', borderTop: '1px solid var(--border-color)' }}>
                    <ul style={{ marginTop: 16, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {maj.contenu.map((item, i) => (
                        <li key={i} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                          <span style={{ color: 'var(--accent-red)', marginRight: 6 }}>▸</span>{item}
                        </li>
                      ))}
                    </ul>
                    {canEdit && (
                      <button className="btn btn-secondary" style={{ marginTop: 16, fontSize: '0.8rem', padding: '6px 12px' }} onClick={() => deleteItem('majJeu', maj.id)}>
                        <Trash2 size={14} /> Supprimer
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
