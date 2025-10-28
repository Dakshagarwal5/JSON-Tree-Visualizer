import React, { useState, useRef, useCallback } from 'react'
import TreeBuilder from './components/TreeBuilder'

const SAMPLE = {
  user: {
    id: 1,
    name: "John Doe",
    address: {
      city: "New York",
      country: "USA"
    },
    items: [
      "item1",
      "item2"
    ]
  }
}

export default function App() {
  const [jsonText, setJsonText] = useState(JSON.stringify(SAMPLE, null, 2))
  const [data, setData] = useState(SAMPLE)
  const [error, setError] = useState('')
  const [theme, setTheme] = useState('light')
  const treeRef = useRef()

  const visualize = useCallback(() => {
    try {
      const parsed = JSON.parse(jsonText)
      setData(parsed)
      setError('')
    } catch (e) {
      setError('Invalid JSON: ' + e.message)
    }
  }, [jsonText])

  const reset = () => {
    setJsonText('')
    setData(null)
    setError('')
    if (treeRef.current?.clear) treeRef.current.clear()
  }

  return (
    <div className={theme === 'dark' ? 'app dark' : 'app'}>
      <header className="header">
        <h1>JSON Tree Visualizer</h1>
      </header>

      <main className="main">
        <section className="left">
          <label>Paste or type JSON data</label>
          <textarea
            value={jsonText}
            onChange={e => setJsonText(e.target.value)}
            placeholder='Paste or type JSON here (sample provided)'
          />
          {error && <div className="error">{error}</div>}
          <div className="btnrow">
            <button onClick={visualize}>Generate Tree</button>
            <button onClick={reset} className="secondary">Clear</button>
          </div>
        </section>

        <section className="right">
          <div className="right-header">
            <div className="controls">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={theme === 'dark'}
                  onChange={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
                />
                <span className="slider">{theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
              </label>
            </div>
          </div>
          <TreeBuilder ref={treeRef} data={data} theme={theme} />
        </section>
      </main>
    </div>
  )
}
