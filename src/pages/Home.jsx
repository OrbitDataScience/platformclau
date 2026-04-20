import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Pages.css'
import './Home.css'

const QUICK_LINKS = [
  { path: '/live-insights', label: 'Live Insights', desc: 'Dados em tempo real', color: '#1878BD', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )},
  { path: '/live-shield', label: 'Live Shield', desc: 'Proteção e segurança', color: '#10B981', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )},
  { path: '/live-monitor', label: 'Live Monitor', desc: 'Monitoramento ao vivo', color: '#F59E0B', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )},
  { path: '/deep-dive', label: 'Deep Dive', desc: 'Análise aprofundada', color: '#8B5CF6', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  )},
  { path: '/personas', label: 'Personas', desc: 'Perfis de usuários', color: '#EC4899', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  )},
  { path: '/agendar-relatorios', label: 'Agendar Relatórios', desc: 'Automação de envios', color: '#0891B2', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )},
]

const RECENT_ACTIVITIES = [
  { type: 'insight', text: 'Novo pico de tráfego detectado — segmento Mobile', time: 'Há 5 min', color: 'blue' },
  { type: 'shield', text: 'Ameaça bloqueada: acesso não autorizado à API', time: 'Há 18 min', color: 'green' },
  { type: 'report', text: 'Relatório semanal enviado para 12 destinatários', time: 'Há 1 hora', color: 'orange' },
  { type: 'persona', text: 'Nova persona criada: "Usuário Corporativo B2B"', time: 'Há 2 horas', color: 'purple' },
  { type: 'monitor', text: 'Alerta de latência resolvido — servidor SP-01', time: 'Há 3 horas', color: 'blue' },
]

export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          <span className="title-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </span>
          Home
        </h1>
        <p className="page-subtitle">{greeting}, {user?.name?.split(' ')[0]}! Veja o resumo da sua plataforma.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="stat-label">Eventos Hoje</div>
          <div className="stat-value">48.290</div>
          <div className="stat-change up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
              <polyline points="18 15 12 9 6 15" />
            </svg>
            +12,4% vs ontem
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div className="stat-label">Ameaças Bloqueadas</div>
          <div className="stat-value">1.034</div>
          <div className="stat-change up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
              <polyline points="18 15 12 9 6 15" />
            </svg>
            +5,1% este mês
          </div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
          <div className="stat-label">Personas Ativas</div>
          <div className="stat-value">214</div>
          <div className="stat-change neutral">Sem variação</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div className="stat-label">Relatórios Enviados</div>
          <div className="stat-value">87</div>
          <div className="stat-change up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
              <polyline points="18 15 12 9 6 15" />
            </svg>
            +3 esta semana
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Quick Access */}
        <div className="card">
          <div className="card-title">Acesso Rápido</div>
          <div className="home-quick-grid">
            {QUICK_LINKS.map((item) => (
              <button
                key={item.path}
                className="quick-card"
                style={{ '--accent': item.color }}
                onClick={() => navigate(item.path)}
              >
                <div className="quick-icon" style={{ background: item.color + '18', color: item.color }}>
                  {item.icon}
                </div>
                <div>
                  <div className="quick-label">{item.label}</div>
                  <div className="quick-desc">{item.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-title">
            Atividade Recente
            <span className="live-dot">Ao vivo</span>
          </div>
          <div className="activity-list">
            {RECENT_ACTIVITIES.map((a, i) => (
              <div key={i} className="activity-item">
                <div className={`activity-dot activity-dot-${a.color}`} />
                <div className="activity-body">
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System health */}
      <div className="card">
        <div className="card-title">Status dos Sistemas</div>
        <div className="grid-3">
          {[
            { name: 'API Gateway', status: 'Operacional', pct: 99.9, color: 'green' },
            { name: 'Data Pipeline', status: 'Operacional', pct: 98.4, color: 'green' },
            { name: 'Shield Engine', status: 'Operacional', pct: 100, color: 'green' },
            { name: 'Monitor Service', status: 'Degradado', pct: 82, color: 'orange' },
            { name: 'Report Engine', status: 'Operacional', pct: 97.1, color: 'green' },
            { name: 'ML Inference', status: 'Operacional', pct: 95.6, color: 'green' },
          ].map((sys) => (
            <div key={sys.name} className="system-row">
              <div className="system-top">
                <span className="system-name">{sys.name}</span>
                <span className={`badge badge-${sys.color === 'green' ? 'success' : 'warning'}`}>
                  {sys.status}
                </span>
              </div>
              <div className="progress-bar-wrap" style={{ marginTop: 8 }}>
                <div className={`progress-bar-fill ${sys.color}`} style={{ width: `${sys.pct}%` }} />
              </div>
              <div className="system-pct">{sys.pct}% uptime</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
