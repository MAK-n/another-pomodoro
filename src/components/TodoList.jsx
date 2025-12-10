import { useMemo, useState } from 'react'

const CATEGORIES = ['Pending', 'Completed']

function TodoListPage({ tasks, onAddTask, onUpdateTask, onDeleteTask }) {
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')

  const grouped = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      tasks: tasks.filter((t) => t.category === cat),
    }))
  }, [tasks])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAddTask(title.trim(), 'Pending')
    setTitle('')
  }

  const startEditing = (task) => {
    setEditingId(task.id)
    setEditingTitle(task.title)
  }

  const saveEdit = () => {
    if (!editingTitle.trim()) return
    onUpdateTask(editingId, { title: editingTitle.trim() })
    setEditingId(null)
    setEditingTitle('')
  }

  const markComplete = (task) => {
    onUpdateTask(task.id, { completed: true, category: 'Completed' })
  }

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Tasks</p>
          <h1>Todo List</h1>
          <p className="muted">Capture, prioritize, and ship tasks alongside your Pomodoro flow.</p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="task-columns">
        {grouped.map(({ category: cat, tasks: bucket }) => (
          <div className="task-column" key={cat}>
            <div className="column-header">
              <h3>{cat}</h3>
              <span className="pill tiny">{bucket.length} tasks</span>
            </div>

            {bucket.length === 0 && <p className="muted small">Nothing here yet.</p>}

            <ul className="task-list">
              {bucket.map((task) => (
                <li key={task.id} className={`task ${task.completed ? 'done' : ''}`}>
                  <div className="task-main">
                    {editingId === task.id ? (
                      <div className="edit-fields">
                        <input
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          autoFocus
                        />
                      </div>
                    ) : (
                      <div>
                        <p className="task-title">{task.title}</p>
                        <p className="muted tiny">
                          Created {new Date(task.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="task-actions">
                    {editingId === task.id ? (
                      <>
                        <button className="ghost tiny" type="button" onClick={saveEdit}>
                          Save
                        </button>
                        <button className="ghost tiny" type="button" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        {!task.completed && (
                          <button className="complete-btn" type="button" onClick={() => markComplete(task)}>
                            Mark Complete
                          </button>
                        )}
                        <button className="ghost tiny" type="button" onClick={() => startEditing(task)}>
                          Edit
                        </button>
                        <button className="ghost tiny danger" type="button" onClick={() => onDeleteTask(task.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TodoListPage

