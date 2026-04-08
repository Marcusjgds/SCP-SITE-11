import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Video, Clock, CheckCircle, ExternalLink, Image, X } from 'lucide-react';

const STATUS_INFO = {
  en_attente: { label: 'En attente', color: 'yellow', icon: Clock },
  pris_en_charge: { label: 'Pris en charge', color: 'green', icon: CheckCircle },
};

function getYoutubeEmbed(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return null;
}

const EMPTY_FORM = { joueur: '', description: '', videoUrl: '', preuves: [''] };

export default function Rec() {
  const { data, addItem, deleteItem, updateItem, currentUser, canModerate, isAdmin } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('tous');
  const [form, setForm] = useState(EMPTY_FORM);
  const [lightbox, setLightbox] = useState(null);

  const addPreuve = () => setForm(f => ({ ...f, preuves: [...f.preuves, ''] }));
  const removePreuve = (i) => setForm(f => ({ ...f, preuves: f.preuves.filter((_, idx) => idx !== i) }));
  const updatePreuve = (i, val) => setForm(f => ({ ...f, preuves: f.preuves.map((p, idx) => idx === i ? val : p) }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const preuvesFilled = form.preuves.filter(p => p.trim());
    if (!form.videoUrl.trim() && preuvesFilled.length === 0) {
      alert('Veuillez fournir au moins une vidéo ou une preuve (image).');
      return;
    }
    addItem('recs', {
      joueur: form.joueur,
      description: form.description,
      videoUrl: form.videoUrl.trim(),
      preuves: preuvesFilled,
      statut: 'en_attente',
      prisEnChargePar: '',
      date: new Date().toISOString().split('T')[0],
    });
    setForm(EMPTY_FORM);
    setShowForm(false);
  };

  const handlePrendreEnCharge = (id) => {
    updateItem('recs', id, { statut: 'pris_en_charge', prisEnChargePar: currentUser.pseudo });
  };

  const canStaff = canModerate() || isAdmin();
  const filtered = filterStatus === 'tous' ? data.recs : data.recs.filter(r => r.statut === filterStatus);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title"><span>REC</span> — Candidatures</div>
          <div className="page-subtitle">// SOUMISSION DE CANDIDATURE — SITE-11</div>
        </div>
      </div>

      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus size={16} /> Soumettre ma candidature
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="modal-title"><Video size={18} color="var(--accent-red)" /> Nouvelle candidature</div>
            <div style={{ background: 'rgba(192,57,43,0.05)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 3, padding: '10px 14px', marginBottom: 20, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              ℹ Votre candidature sera marquée <span className="badge badge-yellow" style={{ fontSize: '0.7rem' }}>En attente</span> jusqu'à ce qu'un staff la prenne en charge. Fournissez au moins une vidéo <em>ou</em> une preuve image.
            </div>
            <form onSubmit={handleSubmit}>
              {/* Nom */}
              <div className="form-group">
                <label className="form-label">Nom du joueur</label>
                <input
                  className="form-input"
                  value={form.joueur}
                  onChange={e => setForm({ ...form, joueur: e.target.value })}
                  placeholder="Votre pseudo in-game"
                  required
                />
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Décrivez votre candidature, le poste visé, votre expérience..."
                  required
                />
              </div>

              {/* Vidéo */}
              <div className="form-group">
                <label className="form-label">Lien vidéo (YouTube / autre) — optionnel</label>
                <input
                  className="form-input"
                  value={form.videoUrl}
                  onChange={e => setForm({ ...form, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>

              {/* Preuves images */}
              <div className="form-group">
                <label className="form-label">Preuves (URLs d'images) — optionnel</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {form.preuves.map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8 }}>
                      <input
                        className="form-input"
                        value={p}
                        onChange={e => updatePreuve(i, e.target.value)}
                        placeholder={`https://imgur.com/... (image ${i + 1})`}
                      />
                      {form.preuves.length > 1 && (
                        <button type="button" onClick={() => removePreuve(i)} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: 3, color: 'var(--accent-red)', cursor: 'pointer', padding: '0 10px', flexShrink: 0 }}>
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" className="btn btn-secondary" style={{ alignSelf: 'flex-start', fontSize: '0.8rem', padding: '6px 14px' }} onClick={addPreuve}>
                    <Plus size={13} /> Ajouter une preuve
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><Video size={14} /> Soumettre</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        {/* Filtres */}
        <div className="tabs">
          <button className={`tab ${filterStatus === 'tous' ? 'active' : ''}`} onClick={() => setFilterStatus('tous')}>
            Toutes ({data.recs.length})
          </button>
          <button className={`tab ${filterStatus === 'en_attente' ? 'active' : ''}`} onClick={() => setFilterStatus('en_attente')}>
            En attente ({data.recs.filter(r => r.statut === 'en_attente').length})
          </button>
          <button className={`tab ${filterStatus === 'pris_en_charge' ? 'active' : ''}`} onClick={() => setFilterStatus('pris_en_charge')}>
            Pris en charge ({data.recs.filter(r => r.statut === 'pris_en_charge').length})
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><Video size={32} /><p>Aucune candidature.</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {filtered.map(rec => {
              const status = STATUS_INFO[rec.statut] || STATUS_INFO.en_attente;
              const StatusIcon = status.icon;
              const embedUrl = getYoutubeEmbed(rec.videoUrl);
              const preuves = rec.preuves || [];

              return (
                <div key={rec.id} className="card">
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                          {rec.joueur}
                        </span>
                        <span className={`badge badge-${status.color}`}>
                          <StatusIcon size={10} /> {status.label}
                        </span>
                        {rec.statut === 'pris_en_charge' && rec.prisEnChargePar && (
                          <span className="badge badge-gray">par {rec.prisEnChargePar}</span>
                        )}
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{rec.date}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {canStaff && rec.statut === 'en_attente' && (
                        <button className="btn btn-green" style={{ fontSize: '0.82rem', padding: '8px 14px' }} onClick={() => handlePrendreEnCharge(rec.id)}>
                          <CheckCircle size={14} /> Prendre en charge
                        </button>
                      )}
                      {(isAdmin() || canModerate()) && (
                        <button className="btn btn-secondary" style={{ padding: '8px 12px', color: 'var(--accent-red)' }} onClick={() => deleteItem('recs', rec.id)}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 16 }}>
                    {rec.description}
                  </p>

                  {/* Vidéo */}
                  {rec.videoUrl && (
                    <div style={{ marginBottom: preuves.length > 0 ? 16 : 0 }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Video size={12} /> Vidéo
                      </div>
                      {embedUrl ? (
                        <div style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border-color)', background: '#000' }}>
                          <iframe
                            src={embedUrl}
                            title={`Vidéo de ${rec.joueur}`}
                            style={{ width: '100%', height: 280, display: 'block', border: 'none' }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <a href={rec.videoUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', wordBreak: 'break-all' }}>
                          <ExternalLink size={13} /> {rec.videoUrl}
                        </a>
                      )}
                    </div>
                  )}

                  {/* Preuves images */}
                  {preuves.length > 0 && (
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Image size={12} /> Preuves ({preuves.length})
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {preuves.map((url, i) => (
                          <div
                            key={i}
                            onClick={() => setLightbox(url)}
                            style={{ width: 110, height: 80, borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border-color)', cursor: 'zoom-in', flexShrink: 0, background: 'var(--bg-primary)', position: 'relative' }}
                          >
                            <img
                              src={url}
                              alt={`Preuve ${i + 1}`}
                              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.2s' }}
                              onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                            />
                            <div style={{ display: 'none', position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', textAlign: 'center', padding: 4 }}>
                              <ExternalLink size={14} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="modal-overlay"
          onClick={() => setLightbox(null)}
          style={{ cursor: 'zoom-out' }}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img src={lightbox} alt="Preuve" style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: 4, border: '1px solid var(--border-color)' }} />
            <button
              onClick={() => setLightbox(null)}
              style={{ position: 'absolute', top: -12, right: -12, background: 'var(--accent-red)', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
