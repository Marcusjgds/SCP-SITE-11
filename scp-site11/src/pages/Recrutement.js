import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Edit3, ExternalLink, Users, Lock, Unlock } from 'lucide-react';

export default function Recrutement() {
  const { data, addItem, deleteItem, updateItem, isAdmin, canModerate } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ titre: '', description: '', image: '', lien: '', statut: 'ouvert' });

  const canEdit = canModerate() || isAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateItem('recrutements', editId, form);
      setEditId(null);
    } else {
      addItem('recrutements', form);
    }
    setForm({ titre: '', description: '', image: '', lien: '', statut: 'ouvert' });
    setShowForm(false);
  };

  const startEdit = (rec) => {
    setForm({ titre: rec.titre, description: rec.description, image: rec.image || '', lien: rec.lien, statut: rec.statut });
    setEditId(rec.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title"><span>Recrutement</span></div>
          <div className="page-subtitle">// OFFRES DE RECRUTEMENT — SITE-11</div>
        </div>
      </div>

      <div className="container">
        {canEdit && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ titre: '', description: '', image: '', lien: '', statut: 'ouvert' }); }}>
              <Plus size={16} /> Nouvelle offre
            </button>
          </div>
        )}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="modal-title">{editId ? 'Modifier l\'offre' : 'Nouvelle offre de recrutement'}</div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Titre</label>
                <input className="form-input" value={form.titre} onChange={e => setForm({...form, titre: e.target.value})} placeholder="Recrutement — Modérateur" required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description du poste et des conditions..." required />
              </div>
              <div className="form-group">
                <label className="form-label">URL de l'image (optionnel)</label>
                <input className="form-input" value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label className="form-label">Lien de candidature</label>
                <input className="form-input" value={form.lien} onChange={e => setForm({...form, lien: e.target.value})} placeholder="https://discord.gg/..." required />
              </div>
              <div className="form-group">
                <label className="form-label">Statut</label>
                <select className="form-select" value={form.statut} onChange={e => setForm({...form, statut: e.target.value})}>
                  <option value="ouvert">Ouvert</option>
                  <option value="ferme">Fermé</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><Plus size={14}/> {editId ? 'Enregistrer' : 'Publier'}</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); setEditId(null); }}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        {data.recrutements.length === 0 ? (
          <div className="empty-state"><Users size={32} /><p>Aucune offre de recrutement.</p></div>
        ) : (
          <div className="grid-2">
            {data.recrutements.map(rec => (
              <div key={rec.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {rec.image && (
                  <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                    <img src={rec.image} alt={rec.titre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display='none'} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, var(--bg-card) 100%)' }} />
                  </div>
                )}
                {!rec.image && (
                  <div style={{ height: 80, background: 'linear-gradient(135deg, rgba(192,57,43,0.15) 0%, rgba(41,128,185,0.1) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={32} color="rgba(255,255,255,0.1)" />
                  </div>
                )}
                <div style={{ padding: '20px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, gap: 10 }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{rec.titre}</h3>
                    {rec.statut === 'ouvert' ? (
                      <span className="badge badge-green" style={{ flexShrink: 0 }}><Unlock size={10} /> Ouvert</span>
                    ) : (
                      <span className="badge badge-red" style={{ flexShrink: 0 }}><Lock size={10} /> Fermé</span>
                    )}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: 16 }}>{rec.description}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {rec.statut === 'ouvert' ? (
                      <a href={rec.lien} target="_blank" rel="noreferrer" className="btn btn-green" style={{ fontSize: '0.82rem', padding: '8px 16px' }}>
                        <ExternalLink size={13} /> Postuler
                      </a>
                    ) : (
                      <span className="btn btn-secondary" style={{ fontSize: '0.82rem', padding: '8px 16px', cursor: 'not-allowed', opacity: 0.5 }}>
                        <Lock size={13} /> Fermé
                      </span>
                    )}
                    {canEdit && (
                      <>
                        <button className="btn btn-secondary" style={{ fontSize: '0.82rem', padding: '8px 14px' }} onClick={() => startEdit(rec)}>
                          <Edit3 size={13} />
                        </button>
                        <button className="btn btn-secondary" style={{ fontSize: '0.82rem', padding: '8px 14px', color: 'var(--accent-red)' }} onClick={() => deleteItem('recrutements', rec.id)}>
                          <Trash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
