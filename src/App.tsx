import { useEffect, useState } from 'react';
import { MarkdownPreviewer } from './components/MarkdownPreviewer';
import { SAMPLE_DOCUMENTS } from './sampleData';

type DemoKey = 'readme' | 'meetingNotes' | 'xssDemo' | 'empty' | null;

export default function App() {
  const [markdown, setMarkdown] = useState<string>(SAMPLE_DOCUMENTS.readme);
  const [activeDemo, setActiveDemo] = useState<DemoKey>('readme');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [simulatedError, setSimulatedError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const loadSample = (key: DemoKey, content: string) => {
    setSimulatedError(null);
    setIsLoading(false);
    setActiveDemo(key);
    setMarkdown(content);
  };

  const handleManualChange = (nextValue: string) => {
    setMarkdown(nextValue);
    if (!nextValue.trim()) {
      setActiveDemo('empty');
    } else {
      setActiveDemo(null);
    }
  };

  const toggleLoading = () => {
    setSimulatedError(null);
    setIsLoading((prev) => !prev);
  };

  const toggleError = () => {
    setIsLoading(false);
    setSimulatedError((prev) =>
      prev ? null : 'Failed to load document: Simulated error state active.'
    );
  };

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-1" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-2" aria-hidden="true" />

      <main className="page-container">
        <header className="page-header animate-fade-up">
          <div className="header-top-row">
            <span className="hero-pill">FE-058 • Interactive Prototype</span>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span className="theme-icon" aria-hidden="true">
                {theme === 'dark' ? '☀️' : '🌙'}
              </span>
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>

          <h1>Markdown Previewer</h1>
          <p className="subtitle">
            Standalone reusable React + TypeScript component with real-time GFM rendering,
            DOMPurify XSS sanitization, accessibility labels, and full UI state handling.
          </p>
        </header>

        <section
          className="controls-bar animate-fade-up delay-1"
          aria-label="Demo state and dataset controls"
        >
          <span className="controls-label">Quick Controls</span>
          <div className="controls-group">
            <button
              type="button"
              className={`demo-btn ${activeDemo === 'readme' && !isLoading && !simulatedError ? 'demo-btn-active' : ''}`}
              onClick={() => loadSample('readme', SAMPLE_DOCUMENTS.readme)}
            >
              Sample 1: README
            </button>
            <button
              type="button"
              className={`demo-btn ${activeDemo === 'meetingNotes' && !isLoading && !simulatedError ? 'demo-btn-active' : ''}`}
              onClick={() => loadSample('meetingNotes', SAMPLE_DOCUMENTS.meetingNotes)}
            >
              Sample 2: Notes
            </button>
            <button
              type="button"
              className={`demo-btn ${activeDemo === 'xssDemo' && !isLoading && !simulatedError ? 'demo-btn-active' : ''}`}
              onClick={() => loadSample('xssDemo', SAMPLE_DOCUMENTS.xssDemo)}
            >
              Test Security (XSS)
            </button>
            <button
              type="button"
              className={`demo-btn ${activeDemo === 'empty' && !isLoading && !simulatedError ? 'demo-btn-active' : ''}`}
              onClick={() => loadSample('empty', '')}
            >
              Empty State
            </button>
            <span className="controls-divider" aria-hidden="true" />
            <button
              type="button"
              className={`demo-btn ${isLoading ? 'demo-btn-active' : ''}`}
              onClick={toggleLoading}
            >
              {isLoading ? 'Stop Loading' : 'Loading State'}
            </button>
            <button
              type="button"
              className={`demo-btn ${simulatedError ? 'demo-btn-danger' : ''}`}
              onClick={toggleError}
            >
              {simulatedError ? 'Clear Error' : 'Error State'}
            </button>
          </div>
        </section>

        <div className="animate-fade-up delay-2">
          <MarkdownPreviewer
            title="Primary Editor (Controlled Mode)"
            value={markdown}
            onChange={handleManualChange}
            isLoading={isLoading}
            error={simulatedError}
          />
        </div>

        <section className="reuse-section animate-fade-up delay-3">
          <div className="reuse-header">
            <span className="section-tag">Reusability Verification</span>
            <h2>Independent Second Dataset Instance</h2>
            <p>
              A separate standalone instance of <code>MarkdownPreviewer</code> running
              independently with its own internal state and dataset.
            </p>
          </div>

          <MarkdownPreviewer
            title="Secondary Instance — Sprint Notes"
            initialValue={SAMPLE_DOCUMENTS.meetingNotes}
          />
        </section>
      </main>
    </div>
  );
}