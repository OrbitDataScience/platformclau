import React, { useState } from 'react'
import './Pages.css'
import './AgendarRelatorios.css'

const SCHEDULED = [
  {
    id: 1, name: 'Relatório Executivo Semanal', type: 'PDF', freq: 'Semanal',
    day: 'Segunda-feira', time: '08:00', recipients: 8, status: 'Ativo',
    lastSent: '07/04/2026', nextSend: '14/04/2026',
  },
  {
    id: 2, name: 'Dashboard de Performance Diário', type: 'Excel', freq: 'Diário',
    day: 'Todos os dias', time: '07:00', recipients: 15, status: 'Ativo',
    lastSent: '12/04/2026', nextSend: '13/04/2026',
  },
  {
    id: 3, name: 'Análise de Coorte Mensal', type: 'PDF', freq: 'Mensal',
    day: 'Dia 1', time: '09:00', recipients: 4, status: 'Ativo',
    lastSent: '01/04/2026', nextSend: '01/05/2026',
  },
  {
    id: 4, name: 'Alerta de Churn — Quinzenal', type: 'Email', freq: 'Quinzenal',
    day: 'Sexta-feira', time: '17:00', recipients: 6, status: 'Pausado',
    lastSent: '28/03/2026', nextSend: '—',
  },
  {
    id: 5, name: 'Live Shield — Resumo de Ameaças', type: 'PDF', freq: 'Semanal',
    day: 'Sexta-feira', time: '18:00', recipients: 3, status: 'Ativo',
    lastSent: '11/04/2026', nextSend: '18/04/2026',
  },
]

const REPORT_TYPES = ['Live Insights', 'Live Shield', 'Live Monitor', 'Deep Dive', 'Personas', 'Personalizado']
const FREQ_OPTIONS = ['Diário', 'Semanal', 'Quinzenal', 'Mensal']
const FORMAT_OPTIONS = ['PDF', 'Excel', 'CSV', 'Email']
const DAYS = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo']

export default function AgendarRelatorios() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: '', type: 'Live Insights', format: 'PDF', freq: 'Semanal',
    day: 'Segunda-feira', time: '08:00', emails: '',
  })
  const [saved, setSaved] = useState(false)
  const [schedules, setSchedules] = useState(SCHEDULED)

  const handleChange = (field, val) => setForm((f) => ({ ...f, [field]: val }))

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.emails.trim()) return
    const newItem = {
      id: schedules.length + 1,
      name: form.name,
      type: form.format,
      freq: form.freq,
      day: form.freq === 'Diário' ? 'Todos os dias' : form.day,
      time: form.time,
      recipients: form.emails.split(',').filter(Boolean).length,
      status: 'Ativo',
      lastSent: '—',
      nextSend: form.freq === 'Diário' ? 'Amanhã' : form.day,
    }
    setSchedules([...schedules, newItem])
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      setShowForm(false)
      setForm({ name: '', type: 'Live Insights', format: 'PDF', freq: 'Semanal', day: 'Segunda-feira', time: '08:00', emails: '' })
    }, 1800)
  }

  const toggleStatus = (id) => {
    setSchedules((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: s.status === 'Ativo' ? 'Pausado' : 'Ativo' } : s)
    )
  }

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">
              <span className="title-icon" style={{ background: 'linear-gradient(135deg, #0E7490, #06B6D4)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <line x1="12" y1="14" x2="12" y2="18" />
                  <line x1="10" y1="16" x2="14" y2="16" />
                </svg>
              </span>
              Agendar Relatórios
            </h1>
            <p className="page-subtitle">Automatize o envio de relatórios por e-mail para sua equipe</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Novo Agendamento
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card blue">
          <div className="stat-label">Agendamentos Ativos</div>
          <div className="stat-value">{schedules.filter((s) => s.status === 'Ativo').length}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Relatórios Este Mês</div>
          <div className="stat-value">87</div>
          <div className="stat-change up">▲ +12 vs mês anterior</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Destinatários Únicos</div>
          <div className="stat-value">34</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-label">Pausados</div>
          <div className="stat-value">{schedules.filter((s) => s.status === 'Pausado').length}</div>
        </div>
      </div>

      {/* New schedule form */}
      {showForm && (
        <div className="card schedule-form-card" style={{ marginBottom: 20 }}>
          <div className="card-title">
            Novo Agendamento
            <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--orbit-gray)', fontSize: 18 }}>×</button>
          </div>

          {saved ? (
            <div className="save-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Agendamento criado com sucesso!
            </div>
          ) : (
            <form className="schedule-form" onSubmit={handleSave}>
              <div className="form-row">
                <div className="sched-field">
                  <label className="sched-label">Nome do Relatório</label>
                  <input
                    type="text"
                    className="sched-input"
                    placeholder="Ex: Relatório Semanal de Performance"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                  />
                </div>
                <div className="sched-field">
                  <label className="sched-label">Tipo de Relatório</label>
                  <select className="sched-input" value={form.type} onChange={(e) => handleChange('type', e.target.value)}>
                    {REPORT_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="sched-field">
                  <label className="sched-label">Formato</label>
                  <select className="sched-input" value={form.format} onChange={(e) => handleChange('format', e.target.value)}>
                    {FORMAT_OPTIONS.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div className="sched-field">
                  <label className="sched-label">Frequência</label>
                  <select className="sched-input" value={form.freq} onChange={(e) => handleChange('freq', e.target.value)}>
                    {FREQ_OPTIONS.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </div>
                {form.freq !== 'Diário' && (
                  <div className="sched-field">
                    <label className="sched-label">Dia da Semana</label>
                    <select className="sched-input" value={form.day} onChange={(e) => handleChange('day', e.target.value)}>
                      {DAYS.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                )}
                <div className="sched-field">
                  <label className="sched-label">Horário</label>
                  <input type="time" className="sched-input" value={form.time} onChange={(e) => handleChange('time', e.target.value)} />
                </div>
              </div>

              <div className="sched-field">
                <label className="sched-label">Destinatários (e-mails separados por vírgula)</label>
                <input
                  type="text"
                  className="sched-input"
                  placeholder="ana@empresa.com, pedro@empresa.com"
                  value={form.emails}
                  onChange={(e) => handleChange('emails', e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button type="submit" className="btn btn-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                    <polyline points="17 21 17 13 7 13 7 21" />
                    <polyline points="7 3 7 8 15 8" />
                  </svg>
                  Salvar Agendamento
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancelar</button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Schedule list */}
      <div className="card">
        <div className="card-title">Agendamentos Configurados</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Relatório</th>
                <th>Formato</th>
                <th>Frequência</th>
                <th>Horário</th>
                <th>Destinatários</th>
                <th>Último Envio</th>
                <th>Próximo Envio</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600, minWidth: 200 }}>{s.name}</td>
                  <td><span className="badge badge-info">{s.type}</span></td>
                  <td style={{ fontSize: 12 }}>{s.freq} • {s.day}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{s.time}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      </svg>
                      {s.recipients}
                    </div>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--orbit-gray)' }}>{s.lastSent}</td>
                  <td style={{ fontSize: 12, fontWeight: 600 }}>{s.nextSend}</td>
                  <td>
                    <span className={`badge ${s.status === 'Ativo' ? 'badge-success' : 'badge-warning'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className="btn btn-outline"
                        style={{ padding: '5px 10px', fontSize: 11 }}
                        onClick={() => toggleStatus(s.id)}
                      >
                        {s.status === 'Ativo' ? 'Pausar' : 'Ativar'}
                      </button>
                      <button className="btn btn-outline" style={{ padding: '5px 10px', fontSize: 11 }}>
                        Editar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
