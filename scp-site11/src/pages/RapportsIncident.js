import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, AlertTriangle } from 'lucide-react';

const TYPES_INCIDENT = ['Brèche de confinement', 'Intrusion externe', 'Sabotage interne', 'Défaillance système', 'Incident biologique', 'Incident mémétique', 'Autre'];
const TYPE_COLORS = {
  'Brèche de confinement': 'red', 'Intrusion externe': 'orange', 'Sabotage interne': 'red',
  'Défaillance système': 'yellow', 'Incident biologique': 'orange', 'Incident mémétique': 'blue', 'Autre': 'gray',
};

export default function RapportsIncident() {
  const { data, addItem, deleteItem, canModerate, isAdmin } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState('Tous');
  const [form, setForm] = useState({ nomIncident: '', heure: '', date: '', typeIncident: 'Brèche de confinement', description: '' });

  const canEdit = canModerate() || isAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem('rapportsIncident', form);
    setForm({ nomIncident: '', heure: '', date: '', typeIncident: 'Brèche de confinement', description: '' });
    setShowForm(false);
  };

  const filtered = filterType === 'Tous' ? data.rapportsIncident : data.rapportsIncident.filter(r => r.typeIncident === filterType);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <div className="page-title">Rapports <span>Incident</span></div>
          <div className="page-subtitle">// JOURNAL DE SÉCURITÉ — SITE-11</div>
        </div>
      </div>

      <div className="container">
        {canEdit && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              <Plus size={16} /> Déclarer un incident
            </button>
          </div>
        )}

        {showForm && (
          <div className="card" style={{ marginBottom: 24, borderColor: 'rgba(192,57,43,0.4)' }}>
            <div className="modal-title" style={{ color: 'var(--accent-red)' }}>⚠ Déclaration d'incident</div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Nom de l'incident</label>
                <input className="form-input" value={form.nomIncident} onChange={e => setForm({...form, nomIncident: e.target.value})} placeholder="Incident Alpha-7" required />
              </div>
              <div className="grid-3">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Heure</label>
                  <input className="form-input" type="time" value={form.heure} onChange={e => setForm({...form, heure: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Type d'incident</label>
                  <select className="form-select" value={form.typeIncident} onChange={e => setForm({...form, typeIncident: e.target.value})}>
                    {TYPES_INCIDENT.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Décrire précisément l'incident..." required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary"><AlertTriangle size={14}/> Déclarer</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        )}

        <div className="tabs">
          {['Tous', ...TYPES_INCIDENT].map(t => (
            <button key={t} className={`tab ${filterType === t ? 'active' : ''}`} onClick={() => setFilterType(t)}>{t}</button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><AlertTriangle size={32} /><p>Aucun incident enregistré.</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(incident => {
              const color = TYPE_COLORS[incident.typeIncident] || 'gray';
              return (
                <div key={incident.id} className="card" style={{ borderLeft: `4px solid var(--accent-${color === 'red' ? 'red' : color === 'orange' ? 'orange' : color === 'yellow' ? 'yellow' : 'blue'})`, position: 'relative' }}>
                  <div className="classified-watermark">CONFIDENTIEL</div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <AlertTriangle size={16} color={`var(--accent-${color === 'red' ? 'red' : color === 'orange' ? 'orange' : 'yellow'})`} />
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {incident.nomIncident}
                        </h3>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span className={`badge badge-${color}`}>{incident.typeIncident}</span>
                        <span className="badge badge-gray">{incident.date}</span>
                        <span className="badge badge-gray">{incident.heure}</span>
                      </div>
                    </div>
                    {canEdit && (
                      <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem', color: 'var(--accent-red)', flexShrink: 0 }} onClick={() => deleteItem('rapportsIncident', incident.id)}>
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{incident.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
