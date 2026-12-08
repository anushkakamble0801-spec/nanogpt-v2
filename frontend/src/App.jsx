
import { useState } from 'react'
import './App.css'

function App() {
  const [prompt, setPrompt] = useState('ROMEO:')
  const [maxTokens, setMaxTokens] = useState(200)
  const [temperature, setTemperature] = useState(0.8)
  const [topK, setTopK] = useState(10)

  const [generatedText, setGeneratedText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt before generating text.')
      setGeneratedText('')
      return
    }

    setIsLoading(true)
    setError('')
    setGeneratedText('')
    setCopied(false)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          max_new_tokens: maxTokens,
          temperature,
          top_k: topK,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Text generation failed.')
      }

      if (!data.generated_text) {
        throw new Error('The model returned an empty response.')
      }

      setGeneratedText(data.generated_text)
    } catch (err) {
      if (err instanceof TypeError) {
        setError('Cannot connect to the backend. Check that the server is running.')
      } else {
        setError(err.message || 'Something went wrong.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Unable to copy text.')
    }
  }

  const handleClear = () => {
    setGeneratedText('')
    setError('')
    setCopied(false)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">n</div>
          <span>nano<span className="brand-light">GPT</span></span>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">WORKSPACE</span>
          <div className="nav-item active">
            <span className="nav-icon">⌘</span>
            Text generation
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="connection-card">
            <span className="status-dot" />
            <div>
              <strong>Model online</strong>
              <small>Shakespeare GPT</small>
            </div>
          </div>
          <div className="sidebar-version">nanoGPT · v2.0</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Text generation
          </div>
          <div className="topbar-label">MODEL PLAYGROUND</div>
        </header>

        <div className="workspace">
          <section className="page-heading">
            <div>
              <div className="eyebrow">LANGUAGE MODEL PLAYGROUND</div>
              <h1>Text generation</h1>
              <p>
                Explore what your GPT model can create.
                Experiment with prompts and generation parameters.
              </p>
            </div>

            <div className="model-tag">
              <span className="status-dot" />
              Shakespeare GPT
            </div>
          </section>

          <section className="panel prompt-panel">
            <div className="section-heading">
              <div>
                <span className="section-number">01</span>
                <h2>Input prompt</h2>
              </div>
              <span className="section-caption">YOUR STARTING TEXT</span>
            </div>

            <textarea
              className="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter a prompt to begin..."
              maxLength={128}
            />

            <div className="input-footer">
              <span>Character-level tokenizer</span>
              <span>{prompt.length} / 128</span>
            </div>
          </section>

          <section className="panel settings-panel">
            <div className="section-heading">
              <div>
                <span className="section-number">02</span>
                <h2>Generation parameters</h2>
              </div>
              <span className="section-caption">MODEL CONFIGURATION</span>
            </div>

            <div className="settings-grid">
              <label className="setting">
                <div className="setting-heading">
                  <span>Maximum tokens</span>
                  <strong>{maxTokens}</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="500"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                />
                <div className="range-labels">
                  <span>1</span>
                  <span>500</span>
                </div>
              </label>

              <label className="setting">
                <div className="setting-heading">
                  <span>Temperature</span>
                  <strong>{temperature.toFixed(1)}</strong>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                />
                <div className="range-labels">
                  <span>0.1</span>
                  <span>2.0</span>
                </div>
              </label>

              <label className="setting">
                <div className="setting-heading">
                  <span>Top K</span>
                  <strong>{topK}</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="65"
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                />
                <div className="range-labels">
                  <span>1</span>
                  <span>65</span>
                </div>
              </label>
            </div>
          </section>

          <section className="panel output-panel">
            <div className="section-heading">
              <div>
                <span className="section-number">03</span>
                <h2>Generated output</h2>
              </div>

              {generatedText && (
                <div className="output-actions">
                  <button className="text-button" onClick={handleCopy}>
                    {copied ? 'Copied ✓' : 'Copy output'}
                  </button>
                  <button className="text-button muted-button" onClick={handleClear}>
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className={`output-content ${generatedText ? 'has-output' : ''}`}>
              {isLoading ? (
                <div className="loading-state">
                  <div className="loading-spinner" />
                  <p>Generating text</p>
                  <span>Your model is processing the prompt...</span>
                </div>
              ) : error ? (
                <div className="empty-state error-state">
                  <span className="empty-icon">!</span>
                  <p>{error}</p>
                </div>
              ) : generatedText ? (
                <pre className="generated-text">{generatedText}</pre>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon">Aa</span>
                  <p>Your generated text will appear here.</p>
                  <span>Enter a prompt above and generate your first output.</span>
                </div>
              )}
            </div>

            <div className="generate-row">
              <span className="generate-note">
                Powered by your locally trained GPT model
              </span>
              <button
                className="generate-button"
                onClick={handleGenerate}
                disabled={isLoading}
              >
                {isLoading ? 'Generating...' : 'Generate text'}
                <span>↗</span>
              </button>
            </div>
          </section>

          <footer className="page-footer">
            <span>nanoGPT-v2</span>
            <span>Built with PyTorch · FastAPI · React</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
