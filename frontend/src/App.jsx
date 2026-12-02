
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
  // Validate prompt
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
    const response = await fetch('http://127.0.0.1:8000/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        max_new_tokens: maxTokens,
        temperature: temperature,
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
      setError('Cannot connect to the backend. Please check whether your server is running.')
    } else {
      setError(err.message || 'Something went wrong.')
    }
  } finally {
    setIsLoading(false)
  }
}


// Copy generated text
const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(generatedText)
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)

  } catch (err) {
    setError('Unable to copy text.')
  }
}

// Clear generated text
const handleClear = () => {
  setGeneratedText('')
  setError('')
  setCopied(false)
}

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>

          <span>nano<span className="brand-accent">GPT</span></span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <button className="nav-item active">✳ Text Generation</button>

        <div className="sidebar-bottom">
          <div className="model-status">
            <span className="status-dot" />
            <div>
              <strong>Model connected</strong>
              <small>Shakespeare GPT</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Workspace / Text Generation</span>
          <span className="version">NANOGPT V2.0</span>
        </header>

        <section className="workspace">
          <div className="page-heading">
            <div>
              <div className="eyebrow">YOUR PERSONAL LANGUAGE MODEL</div>
              <h1>Text Generation Studio</h1>
              <p>Experiment with your own GPT model, one token at a time.</p>
            </div>
            <div className="model-badge">
              <span className="status-dot" /> GPT · 65 tokens
            </div>
          </div>

          <div className="editor-card">
            <div className="card-heading">
              <div>
                <h2>Input prompt</h2>
                <p>Give your model a starting point.</p>
              </div>
              <span className="step-label">01 / INPUT</span>
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Start writing something..."
              maxLength={128}
            />

            <div className="editor-footer">
              <span>{prompt.length} / 128 characters</span>
              <span>Character-level tokenizer</span>
            </div>
          </div>

          <div className="editor-card settings-card">
            <div className="card-heading">
              <div>
                <h2>Generation settings</h2>
                <p>Adjust how your model generates text.</p>
              </div>
              <span className="step-label">02 / CONFIGURE</span>
            </div>

            <div className="settings-grid">
              <label>
                <span>Max new tokens <strong>{maxTokens}</strong></span>
                <input
                  type="range"
                  min="1"
                  max="500"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                />
              </label>

              <label>
                <span>Temperature <strong>{temperature.toFixed(1)}</strong></span>
                <input
                  type="range"
                  min="0.1"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                />
              </label>

              <label>
                <span>Top K <strong>{topK}</strong></span>
                <input
                  type="range"
                  min="1"
                  max="65"
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="output-card">
            <div className="card-heading">
  <div>
    <h2>Generated output</h2>
    <p>Your model's response will appear here.</p>
  </div>

  <div className="output-actions">
    {generatedText && (
      <>
        <button
          className="utility-button"
          onClick={handleCopy}
        >
          {copied ? '✓ Copied!' : 'Copy output'}
        </button>

        <button
          className="utility-button"
          onClick={handleClear}
        >
          Clear
        </button>
      </>
    )}

    <span className="step-label">03 / OUTPUT</span>
  </div>
</div>

            <div className="output-placeholder">
  {isLoading ? (
  <div className="loading-state">
    <div className="loading-spinner"></div>

    <p className="loading-title">Generating text...</p>

    <small className="loading-subtitle">
      Your Shakespeare GPT is thinking
      <span className="loading-dots">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </small>
  </div>
  ) : error ? (
    <>
      <span className="output-symbol">⚠️</span>
      <p>{error}</p>
    </>
  ) : generatedText ? (
    <div className="generated-text">
      <pre>{generatedText}</pre>
    </div>
  ) : (
    <>
      <span className="output-symbol">✳</span>
      <p>Your generated text will appear here.</p>
      <small>Enter a prompt and run your model to begin.</small>
    </>
  )}
</div>

            <button
  className="generate-button"
  onClick={handleGenerate}
  disabled={isLoading}
>
  {isLoading ? 'Generating...' : 'Generate text'}
  <span>{isLoading ? '⏳' : '↗'}</span>
</button>
          </div>

          <footer className="page-footer">
            Built from scratch · Powered by PyTorch
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
