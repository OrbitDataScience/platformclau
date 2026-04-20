import React, { useState, useEffect } from 'react'
import './Pages.css'
import './LiveInsights.css'

const CHANNELS = ['Todos', 'Web', 'Mobile', 'API', 'Email']
const METRICS = [
  { id: 'events', label: 'Eventos/min', value: 1247, trend: '+8%', up: true },
  { id: 'users', label: 'Usuários Ativos', value: 3891, trend: '+2,3%', up: true },
  { id: 'conv', label: 'Taxa de Conversão', value: '4,7%', trend: '-0,4%', up: false },
  { id: 'bounce', label: 'Taxa de Rejeição', value: '31,2%', trend: '+1,1%', up: false },
]

const TOP_EVENTS = [
  { event: 'page_view', count: '12.430', pct: 94 },
  { event: 'button_click', count: '7.821', pct: 59 },
  { event: 'form_submit', count: '2.340', pct: 18 },
  { event: 'video_play', count: '1.890', pct: 14 },
  { event: 'download', count: '943', pct: 7 },
  { event: 'share', count: '412', pct: 3 },
]

const BAR_HEIGHTS = [40, 55, 70, 60, 80, 65, 90, 75, 85, 95, 70, 60, 72, 88, 65, 78, 92, 68, 84, 77, 62, 85, 90, 74]

export default function LiveInsights() {
  const [channel, setChannel] = useState('Todos')
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 3000)
    return () => clearInterval(t)
  }, [])

  const liveValue = 1247 + (tick % 5) * 13 - 18

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">
              <span className="title-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </span>
              Live Insights
            </h1>
            <p className="page-subtitle">Análise de eventos e comportamento em tempo real</p>
          </div>
          <span className="live-dot">Ao vivo</span>
        </div>

        {/* Channel filter */}
        <div className="filter-tabs" style={{ marginTop: 16 }}>
          {CHANNELS.map((c) => (
            <button
              key={c}
              className={`filter-tab ${channel === c ? 'active' : ''}`}
              onClick={() => setChannel(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="stats-grid">
        {METRICS.map((m) => (
          <div key={m.id} className={`stat-card ${m.up ? 'blue' : 'orange'}`}>
            <div className="stat-label">{m.label}</div>
            <div className="stat-value" style={{ fontSize: 26 }}>
              {m.id === 'events' ? liveValue.toLocaleString('pt-BR') : m.value}
            </div>
            <div className={`stat-change ${m.up ? 'up' : 'down'}`}>
              {m.up ? '▲' : '▼'} {m.trend} vs hora anterior
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Event volume chart */}
        <div className="card">
          <div className="card-title">
            Volume de Eventos — Últimas 24h
            <span style={{ fontSize: 11, color: 'var(--orbit-gray)', fontWeight: 400 }}>Eventos/hora</span>
          </div>
          <div className="bar-chart">
            {BAR_HEIGHTS.map((h, i) => (
              <div key={i} className="bar-col">
                <div
                  className={`bar-fill ${i === BAR_HEIGHTS.length - 1 ? 'bar-current' : ''}`}
                  style={{ height: `${h}%` }}
                />
                {i % 6 === 0 && <div className="bar-label">{`${i}h`}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Top events */}
        <div className="card">
          <div className="card-title">Top Eventos</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TOP_EVENTS.map((e) => (
              <div key={e.event}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--orbit-dark)', fontFamily: 'monospace' }}>
                    {e.event}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--orbit-black)' }}>{e.count}</span>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{ width: `${e.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Source breakdown */}
      <div className="card">
        <div className="card-title">Distribuição por Canal</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {[
            { channel: 'Web', pct: 52, color: 'var(--orbit-blue)', events: '25.150' },
            { channel: 'Mobile', pct: 31, color: 'var(--orbit-success)', events: '14.990' },
            { channel: 'API', pct: 12, color: 'var(--orbit-warning)', events: '5.800' },
            { channel: 'Email', pct: 5, color: '#8B5CF6', events: '2.350' },
          ].map((s) => (
            <div key={s.channel} className="channel-card">
              <div className="channel-bar-wrap">
                <div className="channel-bar-fill" style={{ height: `${s.pct}%`, background: s.color }} />
              </div>
              <div className="channel-pct" style={{ color: s.color }}>{s.pct}%</div>
              <div className="channel-name">{s.channel}</div>
              <div className="channel-events">{s.events} eventos</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
