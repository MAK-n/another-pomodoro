import { useCallback, useEffect, useMemo, useState } from 'react'

const MODE_SETTINGS = {
  pomodoro: { label: 'Pomodoro', minutes: 25, color: '#ff6f61' },
  short: { label: 'Short Break', minutes: 5, color: '#81d4fa' },
  long: { label: 'Long Break', minutes: 15, color: '#a5d6a7' },
}

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

const beep = () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  const ctx = new AudioCtx()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = 880
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1)
  osc.stop(ctx.currentTime + 1)
}

function TimerPage({ onSessionComplete }) {
  const [mode, setMode] = useState('pomodoro')
  const [isRunning, setIsRunning] = useState(false)
  const [durations, setDurations] = useState({
    pomodoro: MODE_SETTINGS.pomodoro.minutes,
    short: MODE_SETTINGS.short.minutes,
    long: MODE_SETTINGS.long.minutes,
  })
  const [secondsLeft, setSecondsLeft] = useState(durations.pomodoro * 60)

  const currentDuration = useMemo(() => durations[mode] * 60, [durations, mode])
  const progress = useMemo(
    () => Math.max(0, Math.min(100, ((currentDuration - secondsLeft) / currentDuration) * 100)),
    [currentDuration, secondsLeft],
  )

  const handleSessionEnd = useCallback(() => {
    beep()
    onSessionComplete?.(mode, durations[mode] * 60)
    const nextMode = mode === 'pomodoro' ? 'short' : 'pomodoro'
    setMode(nextMode)
    setIsRunning(false)
    setSecondsLeft(durations[nextMode] * 60)
  }, [durations, mode, onSessionComplete])

  useEffect(() => {
    if (!isRunning) return undefined
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleSessionEnd()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [handleSessionEnd, isRunning])

  useEffect(() => {
    setSecondsLeft(durations[mode] * 60)
    setIsRunning(false)
  }, [mode, durations])

  const handleStart = () => setIsRunning(true)
  const handlePause = () => setIsRunning(false)
  const handleReset = () => {
    setIsRunning(false)
    setSecondsLeft(durations[mode] * 60)
  }

  const handleSkip = () => handleSessionEnd()

  const handleDurationChange = (key, value) => {
    const minutes = Math.max(1, Number(value) || MODE_SETTINGS[key].minutes)
    setDurations((prev) => ({ ...prev, [key]: minutes }))
  }

  const openNotesWindow = () => {
    const noteWin = window.open('', 'pomodoro-notes', 'width=480,height=520')
    if (!noteWin) return
    noteWin.document.write(`
      <html>
        <head>
          <title>Pomodoro Notes</title>
          <style>
            body { font-family: system-ui, sans-serif; margin: 16px; background: #0b1021; color: #f5f7fb; }
            textarea { width: 100%; height: 400px; padding: 12px; border-radius: 10px; border: 1px solid #243b53; background:#0f172a; color:#f8fafc; resize: vertical; }
            h2 { margin-top: 0; }
          </style>
        </head>
        <body>
          <h2>Notes</h2>
          <textarea placeholder="Jot down thoughts while you focus..."></textarea>
        </body>
      </html>
    `)
    noteWin.document.close()
  }

  return (
    <section className="card timer-card">
      <div className="timer-header">
        <div>
          <p className="eyebrow">Focus smarter</p>
          <h1>{MODE_SETTINGS[mode].label}</h1>
          <p className="muted">
            Cycle between focus and breaks. Customize durations to fit your rhythm.
          </p>
        </div>
        <div className="mode-buttons">
          {Object.keys(MODE_SETTINGS).map((key) => (
            <button
              key={key}
              className={`pill ${mode === key ? 'active' : ''}`}
              style={{ borderColor: mode === key ? MODE_SETTINGS[key].color : 'transparent' }}
              onClick={() => setMode(key)}
            >
              {MODE_SETTINGS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="timer-display" style={{ borderColor: MODE_SETTINGS[mode].color }}>
        <div
          className="timer-circle"
          style={{
            '--progress': progress,
            '--progress-color': MODE_SETTINGS[mode].color,
          }}
        >
          <div className="time">{formatTime(secondsLeft)}</div>
          <div className="time-label">{MODE_SETTINGS[mode].label}</div>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%`, background: MODE_SETTINGS[mode].color }} />
        </div>
        <div className="timer-actions">
          {isRunning ? (
            <button className="circle-btn pause" onClick={handlePause}>
              ❚❚
            </button>
          ) : (
            <button className="circle-btn play" onClick={handleStart}>
              ▶
            </button>
          )}
          <button className="circle-btn ghost" onClick={handleReset} title="Reset">
            ↺
          </button>
          <button className="ghost" onClick={handleSkip}>
            Skip
          </button>
          <button className="ghost" onClick={openNotesWindow}>
            Notes
          </button>
        </div>
      </div>

      <div className="settings-grid">
        <div className="setting">
          <p className="label">Pomodoro (min)</p>
          <input
            type="number"
            min="1"
            value={durations.pomodoro}
            onChange={(e) => handleDurationChange('pomodoro', e.target.value)}
          />
        </div>
        <div className="setting">
          <p className="label">Short Break (min)</p>
          <input
            type="number"
            min="1"
            value={durations.short}
            onChange={(e) => handleDurationChange('short', e.target.value)}
          />
        </div>
        <div className="setting">
          <p className="label">Long Break (min)</p>
          <input
            type="number"
            min="1"
            value={durations.long}
            onChange={(e) => handleDurationChange('long', e.target.value)}
          />
        </div>
      </div>

      <div className="hints">
        <div>
          <p className="eyebrow">Session tips</p>
          <p className="muted">
            Complete a Pomodoro to automatically hop into a short break. Use the skip button to
            jump ahead whenever you need to recalibrate.
          </p>
        </div>
      </div>
    </section>
  )
}

export default TimerPage

