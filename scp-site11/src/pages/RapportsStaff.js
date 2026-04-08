import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Shield } from 'lucide-react';

const CATEGORIES = ['Avertissement', 'Sanction', 'Bannissement', 'Félicitation', 'Note', 'Blâme'];
const CAT_COLORS = {
  'Avertissement': 'orange', 'Sanction': 'red', 'Bannissement': 'red',
  'Félicitation': 'green', 'Note': 'blue', 'Blâme': 'orange',
};

export default function RapportsStaff() {
  const { data, addItem, deleteItem, currentUser, isAdmin, canModerate, ROLES } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [filterCat, setFilterCat] = useState('Tous');
  const [form, setForm] = useState({ nomStaff: '', categorie: 'Avertissement', date: '', description: '', fonction: ROLES.MODERATEUR });

  const canEdit = canModerate() || isAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem('rapportsStaff', form);
    setForm({ nomStaff: '', categorie: 'Avertissement', date: '', description: '', fonction: ROLES.MODERATEUR });
    setShowForm(false);
  };

  const filtered = filterCat === 'Tous' ? data.rapportsStaff : data.rapportsStaff.filter(r => r.categorie === filterCat);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title">Rapports <span>Staff</span></div>
          <div className="page-subtitle">// REGISTRE DU PERSONNEL — SITE-11</div>
        </div>
      </div>

      <div className="container">
        {canEdit && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              <Plus size={16} /> Nouveau rapport
            </button>
          </div>
        )}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="modal-title">Nouveau rapport staff</div>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom du staff</label>
                  <input className="form-input" value={form.nomStaff} onChange={e => setForm({...form, nomStaff: e.target.value})} placeholder="Pseudo du joueur" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Catégorie</label>
                  <select className="form-select" value={form.categorie} onChange={e => setForm({...form, categorie: e.target.value})}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Fonction du joueur</label>
                  <select className="form-select" value={form.fonction} onChange={e => setForm({...form, fonction: e.target.value})}>
                    {Object.values(ROLES).map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Détails du rapport..." required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><Plus size={14}/> Soumettre</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        {/* Filter tabs */}
        <div className="tabs">
          {['Tous', ...CATEGORIES].map(cat => (
            <button key={cat} className={`tab ${filterCat === cat ? 'active' : ''}`} onClick={() => setFilterCat(cat)}>{cat}</button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><Shield size={32} /><p>Aucun rapport.</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(rapport => {
              const color = CAT_COLORS[rapport.categorie] || 'gray';
              return (
                <div key={rapport.id} className="card" style={{ position: 'relative' }}>
                  <div className="classified-watermark">INTERNE</div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                        {rapport.nomStaff}
                      </div>
                      <span className={`badge badge-${color}`}>{rapport.categorie}</span>
                      <span className="badge badge-gray">{rapport.fonction}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rapport.date}</span>
                      {canEdit && (
                        <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem', color: 'var(--accent-red)' }} onClick={() => deleteItem('rapportsStaff', rapport.id)}>
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{rapport.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
