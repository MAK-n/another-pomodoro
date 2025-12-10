import { useMemo } from 'react'

const formatMinutes = (seconds) => Math.round(seconds / 60)

const getDateKey = (date) => date.toISOString().split('T')[0]

function StatsPage({ stats }) {
  const sessions = stats.sessions || []

  const aggregates = useMemo(() => {
    return sessions.reduce(
      (acc, session) => {
        acc.counts[session.type] = (acc.counts[session.type] || 0) + 1
        acc.seconds[session.type] = (acc.seconds[session.type] || 0) + (session.durationSeconds || 0)
        return acc
      },
      { counts: { pomodoro: 0, short: 0, long: 0 }, seconds: { pomodoro: 0, short: 0, long: 0 } },
    )
  }, [sessions])

  const last7Days = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      days.push({ label: date.toLocaleDateString(undefined, { weekday: 'short' }), key: getDateKey(date), value: 0 })
    }
    sessions.forEach((s) => {
      const key = s.completedAt?.split('T')[0]
      const day = days.find((d) => d.key === key)
      if (day && s.type === 'pomodoro') day.value += 1
    })
    const max = Math.max(1, ...days.map((d) => d.value))
    return { days, max }
  }, [sessions])

  const todayKey = getDateKey(new Date())
  const todayPomodoros = sessions.filter((s) => s.type === 'pomodoro' && s.completedAt?.startsWith(todayKey)).length

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Stats</h1>
          <p className="muted">See how your focus blocks and breaks add up.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-tile">
          <p className="label">Pomodoros</p>
          <h2>{aggregates.counts.pomodoro}</h2>
          <p className="muted small">{formatMinutes(aggregates.seconds.pomodoro)} minutes</p>
        </div>
        <div className="stat-tile">
          <p className="label">Short Breaks</p>
          <h2>{aggregates.counts.short}</h2>
          <p className="muted small">{formatMinutes(aggregates.seconds.short)} minutes</p>
        </div>
        <div className="stat-tile">
          <p className="label">Long Breaks</p>
          <h2>{aggregates.counts.long}</h2>
          <p className="muted small">{formatMinutes(aggregates.seconds.long)} minutes</p>
        </div>
        <div className="stat-tile">
          <p className="label">Today</p>
          <h2>{todayPomodoros}</h2>
          <p className="muted small">Pomodoros completed</p>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <p className="label">Last 7 days</p>
            <h3>Pomodoros per day</h3>
          </div>
          <span className="pill tiny">Weekly</span>
        </div>
        <div className="bar-chart">
          {last7Days.days.map((day) => (
            <div key={day.key} className="bar-group">
              <div
                className="bar"
                style={{ height: `${(day.value / last7Days.max) * 100}%` }}
                title={`${day.value} pomodoros`}
              />
              <span className="bar-label">{day.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="breakdown">
        <h3>Break summary</h3>
        <div className="progress-row">
          <span>Short breaks</span>
          <div className="progress-bar thin">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, aggregates.counts.short * 5)}%`,
                background: '#4dabf7',
              }}
            />
          </div>
          <span className="muted small">{formatMinutes(aggregates.seconds.short)} mins</span>
        </div>
        <div className="progress-row">
          <span>Long breaks</span>
          <div className="progress-bar thin">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, aggregates.counts.long * 10)}%`,
                background: '#845ef7',
              }}
            />
          </div>
          <span className="muted small">{formatMinutes(aggregates.seconds.long)} mins</span>
        </div>
      </div>
    </section>
  )
}

export default StatsPage

