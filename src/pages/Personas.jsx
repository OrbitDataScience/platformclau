import React, { useState } from 'react'
import './Pages.css'
import './Personas.css'

const PERSONAS = [
  {
    id: 1, name: 'Executivo B2B', segment: 'Corporativo', users: 4280, conv: '8,4%',
    age: '40-55', devices: 'Desktop 78%', channels: 'Email, Web', ltv: 'R$ 12.400',
    tags: ['alto valor', 'decisor', 'recorrente'],
    color: '#1878BD',
  },
  {
    id: 2, name: 'Usuário Mobile Ativo', segment: 'Consumidor', users: 18940, conv: '3,2%',
    age: '25-35', devices: 'Mobile 95%', channels: 'App, Push', ltv: 'R$ 890',
    tags: ['frequente', 'mobile-first', 'preço-sensível'],
    color: '#10B981',
  },
  {
    id: 3, name: 'Profissional Liberal', segment: 'SMB', users: 7120, conv: '5,7%',
    age: '30-45', devices: 'Desktop 60%, Mobile 40%', channels: 'Web, Email', ltv: 'R$ 3.200',
    tags: ['autônomo', 'recorrente', 'médio ticket'],
    color: '#8B5CF6',
  },
  {
    id: 4, name: 'Novo Usuário / Trial', segment: 'Aquisição', users: 12350, conv: '1,8%',
    age: '18-40', devices: 'Mobile 65%', channels: 'Social, Organic', ltv: 'R$ 0',
    tags: ['trial', 'low-engagement', 'nurturing'],
    color: '#F59E0B',
  },
  {
    id: 5, name: 'Power User', segment: 'Corporativo', users: 1890, conv: '14,2%',
    age: '28-42', devices: 'Desktop 85%', channels: 'API, Web', ltv: 'R$ 28.000',
    tags: ['alto engajamento', 'api-user', 'referral'],
    color: '#EC4899',
  },
  {
    id: 6, name: 'Usuário em Risco de Churn', segment: 'Retenção', users: 3410, conv: '0,4%',
    age: '25-50', devices: 'Misto', channels: 'Email (baixo open rate)', ltv: 'R$ 1.100',
    tags: ['churn-risk', 'reativação', 'baixo uso'],
    color: '#EF4444',
  },
]

export default function Personas() {
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = PERSONAS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.segment.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">
              <span className="title-icon" style={{ background: 'linear-gradient(135deg, #831843, #EC4899)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
              </span>
              Personas
            </h1>
            <p className="page-subtitle">Perfis de comportamento e segmentação de usuários</p>
          </div>
          <button className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nova Persona
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 20, padding: '14px 16px' }}>
        <div style={{ position: 'relative' }}>
          <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'var(--orbit-gray-light)' }}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar persona por nome ou segmento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '9px 12px 9px 38px',
              border: '1.5px solid var(--orbit-border)', borderRadius: 8,
              fontSize: 13, outline: 'none', background: 'var(--orbit-bg)',
            }}
          />
        </div>
      </div>

      {/* Persona grid */}
      <div className="personas-grid">
        {filtered.map((p) => (
          <div
            key={p.id}
            className={`persona-card ${selected?.id === p.id ? 'selected' : ''}`}
            style={{ '--persona-color': p.color }}
            onClick={() => setSelected(selected?.id === p.id ? null : p)}
          >
            <div className="persona-avatar" style={{ background: p.color + '20', color: p.color }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="persona-info">
              <div className="persona-name">{p.name}</div>
              <div className="persona-segment" style={{ color: p.color }}>{p.segment}</div>
              <div className="persona-users">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
                {p.users.toLocaleString('pt-BR')} usuários
              </div>
            </div>
            <div className="persona-conv" style={{ color: p.color }}>{p.conv}</div>
          </div>
        ))}
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="card persona-detail">
          <div className="card-title">
            Detalhes — {selected.name}
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--orbit-gray)', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}>×</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
            {[
              { label: 'Usuários', value: selected.users.toLocaleString('pt-BR') },
              { label: 'Conversão', value: selected.conv },
              { label: 'LTV Médio', value: selected.ltv },
              { label: 'Faixa Etária', value: selected.age },
              { label: 'Dispositivos', value: selected.devices },
              { label: 'Canais', value: selected.channels },
            ].map((item) => (
              <div key={item.label} className="detail-item">
                <div className="detail-label">{item.label}</div>
                <div className="detail-value">{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="section-heading">Tags</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {selected.tags.map((tag) => (
                <span key={tag} className="persona-tag" style={{ background: selected.color + '18', color: selected.color }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" style={{ background: selected.color }}>Criar Campanha</button>
            <button className="btn btn-outline">Ver Usuários</button>
            <button className="btn btn-outline">Exportar</button>
          </div>
        </div>
      )}
    </div>
  )
}
