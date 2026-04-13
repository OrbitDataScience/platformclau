import React, { useState, useEffect } from 'react'
import './Pages.css'
import './LiveMonitor.css'

function genMetric(base, variance) {
  return (base + (Math.random() - 0.5) * variance).toFixed(1)
}

const SERVERS = [
  { id: 'SP-01', region: 'São Paulo', status: 'online' },
  { id: 'RJ-01', region: 'Rio de Janeiro', status: 'online' },
  { id: 'BH-01', region: 'Belo Horizonte', status: 'warning' },
  { id: 'RS-01', region: 'Porto Alegre', status: 'online' },
]

export default function LiveMonitor() {
  const [metrics, setMetrics] = useState({
    cpu: 42.3, mem: 67.8, latency: 34, rps: 2840, errors: 0.12,
  })
  const [alerts, setAlerts] = useState([
    { id: 1, msg: 'Latência elevada detectada em BH-01', level: 'warning', time: '13:52:01' },
    { id: 2, msg: 'CPU acima de 80% em SP-01 por 3 min', level: 'warning', time: '13:48:30' },
    { id: 3, msg: 'Reconexão automática ao banco de dados', level: 'info', time: '13:30:00' },
  ])
  const [history, setHistory] = useState(Array.from({ length: 30 }, () => Math.random() * 60 + 20))

  useEffect(() => {
    const t = setInterval(() => {
      setMetrics({
        cpu: parseFloat(genMetric(42, 18)),
        mem: parseFloat(genMetric(68, 8)),
        latency: parseFloat(genMetric(34, 20)),
        rps: Math.round(2840 + (Math.random() - 0.5) * 400),
        errors: parseFloat(genMetric(0.12, 0.1)),
      })
      setHistory((prev) => {
        const next = [...prev.slice(1), parseFloat(genMetric(42, 18))]
        return next
      })
    }, 2000)
    return () => clearInterval(t)
  }, [])

  const statusColor = { online: 'var(--orbit-success)', warning: 'var(--orbit-warning)', offline: 'var(--orbit-danger)' }

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">
              <span className="title-icon" style={{ background: 'linear-gradient(135deg, #92400E, #F59E0B)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              Live Monitor
            </h1>
            <p className="page-subtitle">Monitoramento de infraestrutura e performance em tempo real</p>
          </div>
          <span className="live-dot">Ao vivo</span>
        </div>
      </div>

      {/* Real-time metrics */}
      <div className="stats-grid">
        <div className={`stat-card ${metrics.cpu > 70 ? 'red' : metrics.cpu > 50 ? 'orange' : 'green'}`}>
          <div className="stat-label">CPU Média</div>
          <div className="stat-value">{metrics.cpu.toFixed(1)}%</div>
          <div className="progress-bar-wrap" style={{ marginTop: 6 }}>
            <div className={`progress-bar-fill ${metrics.cpu > 70 ? 'red' : metrics.cpu > 50 ? 'orange' : 'green'}`}
              style={{ width: `${metrics.cpu}%` }} />
          </div>
        </div>
        <div className={`stat-card ${metrics.mem > 85 ? 'red' : metrics.mem > 70 ? 'orange' : 'blue'}`}>
          <div className="stat-label">Memória RAM</div>
          <div className="stat-value">{metrics.mem.toFixed(1)}%</div>
          <div className="progress-bar-wrap" style={{ marginTop: 6 }}>
            <div className={`progress-bar-fill ${metrics.mem > 85 ? 'red' : metrics.mem > 70 ? 'orange' : ''}`}
              style={{ width: `${metrics.mem}%` }} />
          </div>
        </div>
        <div className={`stat-card ${metrics.latency > 100 ? 'red' : metrics.latency > 60 ? 'orange' : 'green'}`}>
          <div className="stat-label">Latência P95</div>
          <div className="stat-value">{metrics.latency.toFixed(0)}ms</div>
          <div className="stat-change neutral">Threshold: 100ms</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Req/segundo</div>
          <div className="stat-value">{metrics.rps.toLocaleString('pt-BR')}</div>
          <div className="stat-change up">▲ Pico atual</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Live CPU chart */}
        <div className="card">
          <div className="card-title">
            CPU — Últimos 60 segundos
            <span style={{ fontSize: 11, color: metrics.cpu > 70 ? 'var(--orbit-danger)' : 'var(--orbit-success)', fontWeight: 600 }}>
              {metrics.cpu.toFixed(1)}% agora
            </span>
          </div>
          <div className="monitor-chart">
            {history.map((v, i) => (
              <div
                key={i}
                className="monitor-bar"
                style={{
                  height: `${v}%`,
                  background: v > 70 ? 'var(--orbit-danger)' : v > 50 ? 'var(--orbit-warning)' : 'var(--orbit-blue)',
                  opacity: 0.5 + (i / history.length) * 0.5,
                }}
              />
            ))}
          </div>
          <div className="chart-axis">
            <span>60s atrás</span>
            <span>Agora</span>
          </div>
        </div>

        {/* Server status */}
        <div className="card">
          <div className="card-title">Status dos Servidores</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {SERVERS.map((sv) => (
              <div key={sv.id} className="server-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: statusColor[sv.status],
                    boxShadow: `0 0 6px ${statusColor[sv.status]}`,
                  }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{sv.id}</div>
                    <div style={{ fontSize: 11, color: 'var(--orbit-gray)' }}>{sv.region}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
                  <div>
                    <div style={{ color: 'var(--orbit-gray)', fontSize: 10 }}>CPU</div>
                    <div style={{ fontWeight: 600 }}>{genMetric(sv.status === 'warning' ? 75 : 45, 15)}%</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--orbit-gray)', fontSize: 10 }}>MEM</div>
                    <div style={{ fontWeight: 600 }}>{genMetric(65, 12)}%</div>
                  </div>
                  <span className={`badge ${sv.status === 'online' ? 'badge-success' : 'badge-warning'}`}>
                    {sv.status === 'online' ? 'Online' : 'Atenção'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert log */}
      <div className="card">
        <div className="card-title">
          Alertas Recentes
          <span style={{ fontSize: 12, color: 'var(--orbit-gray)', fontWeight: 400 }}>
            {alerts.length} alertas ativos
          </span>
        </div>
        {alerts.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <h3>Nenhum alerta ativo</h3>
            <p>Todos os sistemas estão funcionando normalmente.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {alerts.map((a) => (
              <div key={a.id} className={`alert-item alert-${a.level}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span style={{ flex: 1, fontSize: 13 }}>{a.msg}</span>
                <span style={{ fontSize: 11, color: 'var(--orbit-gray)', fontFamily: 'monospace' }}>{a.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
