import { useMemo } from 'react'

const getDateKey = (date) => date.toISOString().split('T')[0]

function AchievementsPage({ stats, tasks }) {
  const sessions = stats.sessions || []
  const todayKey = getDateKey(new Date())

  const counters = useMemo(() => {
    const weekStart = new Date()
    weekStart.setDate(weekStart.getDate() - 6)
    const weekKey = getDateKey(weekStart)
    const result = { todayPomodoro: 0, weekPomodoro: 0, uniqueDays30: 0 }

    const unique = new Set()
    sessions.forEach((s) => {
      const key = s.completedAt?.split('T')[0]
      if (!key) return
      const isPomodoro = s.type === 'pomodoro'
      if (key === todayKey && isPomodoro) result.todayPomodoro += 1
      if (key >= weekKey && isPomodoro) result.weekPomodoro += 1
      const dateObj = new Date(key)
      const diff = (new Date() - dateObj) / (1000 * 60 * 60 * 24)
      if (diff <= 30) unique.add(key)
    })
    result.uniqueDays30 = unique.size
    return result
  }, [sessions, todayKey])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.completed).length

  const achievements = [
    {
      title: 'Complete 5 Pomodoros in one day',
      target: 5,
      current: counters.todayPomodoro,
      description: 'Keep momentum by stacking focused blocks in a single day.',
    },
    {
      title: 'Finish all tasks in your To-Do list',
      target: totalTasks || 1,
      current: totalTasks === 0 ? 0 : completedTasks,
      description: 'Check every task off your board.',
    },
    {
      title: 'Complete 10 Pomodoros in a week',
      target: 10,
      current: counters.weekPomodoro,
      description: 'Build weekly consistency.',
    },
    {
      title: 'Track your work for 30 days straight',
      target: 30,
      current: counters.uniqueDays30,
      description: 'Log at least one session per day to keep the streak alive.',
    },
  ]

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Milestones</p>
          <h1>Achievements</h1>
          <p className="muted">Stay motivated with small wins and longer streaks.</p>
        </div>
      </div>

      <div className="achievement-list">
        {achievements.map((item) => {
          const progress = Math.min(1, item.current / item.target)
          return (
            <div key={item.title} className="achievement">
              <div className="achievement-head">
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted small">{item.description}</p>
                </div>
                <span className="pill tiny">{Math.round(progress * 100)}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
              </div>
              <p className="muted tiny">
                {item.current} / {item.target}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default AchievementsPage

