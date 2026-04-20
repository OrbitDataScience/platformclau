import React, { useState, useEffect } from 'react'
import './Pages.css'
import './LiveShield.css'

const THREAT_LEVELS = ['Todos', 'Crítico', 'Alto', 'Médio', 'Baixo']
const THREAT_COLORS = { Crítico: 'danger', Alto: 'warning', Médio: 'info', Baixo: 'neutral' }

const THREATS = [
  { id: 1, type: 'SQL Injection', source: '185.220.101.32', target: '/api/users', level: 'Crítico', status: 'Bloqueado', time: '13:47:22' },
  { id: 2, type: 'Brute Force', source: '91.240.118.44', target: '/auth/login', level: 'Alto', status: 'Bloqueado', time: '13:44:05' },
  { id: 3, type: 'XSS Attack', source: '45.138.74.116', target: '/comments', level: 'Médio', status: 'Bloqueado', time: '13:39:51' },
  { id: 4, type: 'DDoS Attempt', source: '103.21.244.0/22', target: 'API Gateway', level: 'Crítico', status: 'Mitigado', time: '13:31:00' },
  { id: 5, type: 'Path Traversal', source: '178.62.112.19', target: '/files/..', level: 'Alto', status: 'Bloqueado', time: '13:25:44' },
  { id: 6, type: 'Scanner Bot', source: '192.241.0.0/18', target: 'Todos endpoints', level: 'Baixo', status: 'Monitorado', time: '13:18:30' },
]

const SHIELD_RULES = [
  { name: 'Anti-DDoS Rate Limiting', enabled: true, blocked: '24.190' },
  { name: 'SQL Injection Filter', enabled: true, blocked: '1.834' },
  { name: 'XSS Protection', enabled: true, blocked: '712' },
  { name: 'Bot Detection', enabled: true, blocked: '5.521' },
  { name: 'Geo-blocking (restrito)', enabled: false, blocked: '—' },
  { name: 'Zero-Day Signature DB', enabled: true, blocked: '89' },
]

export default function LiveShield() {
  const [filter, setFilter] = useState('Todos')
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 4000)
    return () => clearInterval(t)
  }, [])

  const totalBlocked = 1034 + tick * 2
  const filtered = filter === 'Todos' ? THREATS : THREATS.filter((t) => t.level === filter)

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">
              <span className="title-icon" style={{ background: 'linear-gradient(135deg, #065F46, #10B981)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              Live Shield
            </h1>
            <p className="page-subtitle">Proteção em tempo real contra ameaças e ataques</p>
          </div>
          <span className="live-dot">Protegido</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-label">Ameaças Bloqueadas</div>
          <div className="stat-value">{totalBlocked.toLocaleString('pt-BR')}</div>
          <div className="stat-change up">▲ Hoje</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Ataques Críticos</div>
          <div className="stat-value">12</div>
          <div className="stat-change down">▼ -3 vs ontem</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Regras Ativas</div>
          <div className="stat-value">5</div>
          <div className="stat-change neutral">de 6 regras</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Uptime do Shield</div>
          <div className="stat-value">99,98%</div>
          <div className="stat-change up">▲ SLA OK</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Threat log */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-title">
            Log de Ameaças em Tempo Real
            <div style={{ display: 'flex', gap: 8 }}>
              {THREAT_LEVELS.map((l) => (
                <button
                  key={l}
                  className={`filter-tab ${filter === l ? 'active' : ''}`}
                  onClick={() => setFilter(l)}
                  style={{ fontSize: 11 }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tipo de Ameaça</th>
                  <th>IP de Origem</th>
                  <th>Alvo</th>
                  <th>Nível</th>
                  <th>Status</th>
                  <th>Hora</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 600 }}>{t.type}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{t.source}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{t.target}</td>
                    <td><span className={`badge badge-${THREAT_COLORS[t.level]}`}>{t.level}</span></td>
                    <td>
                      <span className={`badge ${t.status === 'Bloqueado' ? 'badge-success' : t.status === 'Mitigado' ? 'badge-info' : 'badge-warning'}`}>
                        {t.status}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--orbit-gray)' }}>{t.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Shield rules */}
      <div className="card">
        <div className="card-title">Regras de Proteção</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SHIELD_RULES.map((rule) => (
            <div key={rule.name} className="shield-rule">
              <div className="shield-rule-left">
                <div className={`shield-rule-toggle ${rule.enabled ? 'on' : 'off'}`} />
                <span className="shield-rule-name">{rule.name}</span>
              </div>
              <div className="shield-rule-right">
                <span style={{ fontSize: 12, color: 'var(--orbit-gray)' }}>Bloqueados:</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: rule.enabled ? 'var(--orbit-success)' : 'var(--orbit-gray-light)' }}>
                  {rule.blocked}
                </span>
                <span className={`badge ${rule.enabled ? 'badge-success' : 'badge-neutral'}`}>
                  {rule.enabled ? 'Ativa' : 'Inativa'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
