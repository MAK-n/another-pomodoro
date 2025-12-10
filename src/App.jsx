import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import TimerPage from './components/Timer'
import TodoListPage from './components/TodoList'
import StatsPage from './components/Stats'
import AchievementsPage from './components/Achievements'
import './App.css'

const defaultStats = {
  sessions: [],
}

function App() {
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState(defaultStats)

  useEffect(() => {
    const savedTasks = localStorage.getItem('pomodoro_tasks')
    const savedStats = localStorage.getItem('pomodoro_stats')
    if (savedTasks) setTasks(JSON.parse(savedTasks))
    if (savedStats) setStats(JSON.parse(savedStats))
  }, [])

  useEffect(() => {
    localStorage.setItem('pomodoro_tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('pomodoro_stats', JSON.stringify(stats))
  }, [stats])

  const handleSessionComplete = (type, durationSeconds) => {
    setStats((prev) => {
      const updated = [
        { type, durationSeconds, completedAt: new Date().toISOString() },
        ...prev.sessions,
      ].slice(0, 200)
      return { ...prev, sessions: updated }
    })
  }

  const addTask = (title, category) => {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        category,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ])
  }

  const updateTask = (id, updates) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <span role="img" aria-label="timer">
            ⏱️
          </span>{' '}
          Pomodoro Flow
        </div>
        <nav className="nav-links">
          <NavLink to="/" end>
            Timer
          </NavLink>
          <NavLink to="/todos">Todo List</NavLink>
          <NavLink to="/stats">Stats</NavLink>
          <NavLink to="/achievements">Achievements</NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route
            path="/"
            element={<TimerPage onSessionComplete={handleSessionComplete} stats={stats} />}
          />
          <Route
            path="/todos"
            element={
              <TodoListPage
                tasks={tasks}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
              />
            }
          />
          <Route path="/stats" element={<StatsPage stats={stats} />} />
          <Route
            path="/achievements"
            element={<AchievementsPage stats={stats} tasks={tasks} completedCount={completedCount} />}
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
