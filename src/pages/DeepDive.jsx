import React, { useState } from 'react'
import './Pages.css'
import './DeepDive.css'

const DIMENSIONS = ['Produto', 'Canal', 'Região', 'Dispositivo', 'Segmento']
const METRICS_LIST = ['Conversão', 'Receita', 'Sessões', 'Retenção', 'Churn']
const PERIODS = ['7 dias', '30 dias', '90 dias', '12 meses']

const TABLE_DATA = [
  { dim: 'Produto A', sessions: '18.430', conv: '6,2%', revenue: 'R$ 142.800', retention: '78%', churn: '2,1%' },
  { dim: 'Produto B', sessions: '12.890', conv: '4,8%', revenue: 'R$ 98.200', retention: '72%', churn: '3,4%' },
  { dim: 'Produto C', sessions: '9.210', conv: '5,5%', revenue: 'R$ 76.500', retention: '81%', churn: '1,8%' },
  { dim: 'Produto D', sessions: '6.740', conv: '3,1%', revenue: 'R$ 34.100', retention: '65%', churn: '5,2%' },
  { dim: 'Produto E', sessions: '4.320', conv: '7,4%', revenue: 'R$ 52.300', retention: '84%', churn: '1,2%' },
]

const COHORT = [
  [100, 68, 54, 42, 38, 33],
  [100, 71, 59, 48, 41, null],
  [100, 65, 50, 44, null, null],
  [100, 73, 61, null, null, null],
  [100, 70, null, null, null, null],
]

const WEEKS = ['Sem 0', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5']

export default function DeepDive() {
  const [dimension, setDimension] = useState('Produto')
  const [period, setPeriod] = useState('30 dias')
  const [metric, setMetric] = useState('Conversão')

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          <span className="title-icon" style={{ background: 'linear-gradient(135deg, #5B21B6, #8B5CF6)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </span>
          Deep Dive
        </h1>
        <p className="page-subtitle">Análise aprofundada de dados, coortes e funis de conversão</p>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          <div>
            <div className="section-heading" style={{ marginBottom: 6 }}>Dimensão</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {DIMENSIONS.map((d) => (
                <button key={d} className={`filter-tab ${dimension === d ? 'active' : ''}`} onClick={() => setDimension(d)}>{d}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="section-heading" style={{ marginBottom: 6 }}>Período</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {PERIODS.map((p) => (
                <button key={p} className={`filter-tab ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>{p}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="section-heading" style={{ marginBottom: 6 }}>Métrica</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {METRICS_LIST.map((m) => (
                <button key={m} className={`filter-tab ${metric === m ? 'active' : ''}`} onClick={() => setMetric(m)}>{m}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KPI highlight */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card blue">
          <div className="stat-label">Conversão Geral</div>
          <div className="stat-value">5,4%</div>
          <div className="stat-change up">▲ +0,7pp vs período anterior</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Receita Total</div>
          <div className="stat-value">R$ 403,9K</div>
          <div className="stat-change up">▲ +18% vs período anterior</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Sessões</div>
          <div className="stat-value">51.590</div>
          <div className="stat-change up">▲ +9,2%</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-label">Churn Médio</div>
          <div className="stat-value">2,7%</div>
          <div className="stat-change down">▼ +0,3pp</div>
        </div>
      </div>

      {/* Breakdown table */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-title">Detalhamento por {dimension}</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>{dimension}</th>
                <th>Sessões</th>
                <th>Conversão</th>
                <th>Receita</th>
                <th>Retenção</th>
                <th>Churn</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_DATA.map((row) => (
                <tr key={row.dim}>
                  <td style={{ fontWeight: 600 }}>{row.dim}</td>
                  <td>{row.sessions}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {row.conv}
                      <div className="progress-bar-wrap" style={{ width: 60 }}>
                        <div className="progress-bar-fill" style={{ width: row.conv }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--orbit-success)' }}>{row.revenue}</td>
                  <td><span className="badge badge-info">{row.retention}</span></td>
                  <td><span className={`badge ${parseFloat(row.churn) > 3 ? 'badge-danger' : 'badge-success'}`}>{row.churn}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cohort analysis */}
      <div className="card">
        <div className="card-title">Análise de Coorte — Retenção (%)</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="cohort-table">
            <thead>
              <tr>
                <th>Coorte</th>
                {WEEKS.map((w) => <th key={w}>{w}</th>)}
              </tr>
            </thead>
            <tbody>
              {COHORT.map((row, ri) => (
                <tr key={ri}>
                  <td className="cohort-label">Sem {ri + 1}</td>
                  {row.map((val, ci) => (
                    <td key={ci} className={`cohort-cell ${val === null ? 'cohort-empty' : ''}`}
                      style={val !== null ? {
                        background: `rgba(24,120,189,${val / 100 * 0.7 + 0.08})`,
                        color: val > 60 ? 'white' : 'var(--orbit-dark)',
                      } : {}}>
                      {val !== null ? `${val}%` : '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, color: 'var(--orbit-gray)', marginTop: 12 }}>
          Células mais escuras indicam maior retenção. Coortes incompletas exibem "—".
        </p>
      </div>
    </div>
  )
}
