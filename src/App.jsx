import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('Abc');
  const [theme, setTheme] = useState('modern'); // 'modern' or 'classic'
  const [showCheckmark, setShowCheckmark] = useState(true);
  const [caseType, setCaseType] = useState('normal'); // 'normal', 'upper', 'lower', 'reverse'
  const [copied, setCopied] = useState(false);

  const textInputRef = useRef(null);

  // Helper to get displayed text based on selected case
  const getProcessedText = () => {
    if (!text) return '';
    switch (caseType) {
      case 'upper':
        return text.toUpperCase();
      case 'lower':
        return text.toLowerCase();
      case 'reverse':
        return text.split('').reverse().join('');
      default:
        return text;
    }
  };

  const processedText = getProcessedText();

  // Copy to clipboard action
  const handleCopy = () => {
    navigator.clipboard.writeText(processedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear text
  const handleClear = () => {
    setText('');
    if (textInputRef.current) {
      textInputRef.current.focus();
    }
  };

  return (
    <div className={`app-container ${theme}-theme`}>
      {/* Theme Switcher Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo-emoji">🧪</span>
            <h1>React Lab: <span className="highlight">Text Mirror</span></h1>
          </div>
          <div className="controls-group">
            <button 
              className={`theme-toggle-btn ${theme === 'classic' ? 'active' : ''}`}
              onClick={() => setTheme('classic')}
              title="Switch to the exact classic lab sketch style"
            >
              📝 Classic Sketch
            </button>
            <button 
              className={`theme-toggle-btn ${theme === 'modern' ? 'active' : ''}`}
              onClick={() => setTheme('modern')}
              title="Switch to the premium modern workspace"
            >
              ✨ Modern Workspace
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {theme === 'classic' ? (
          /* CLASSIC SKETCH MODE: Mimicking the exact paper notebook printout */
          <div className="classic-workspace-container">
            <div className="ruled-paper-background">
              <div className="red-margin-line"></div>
              <div className="classic-instructions">
                <p className="handwritten-note">
                  React Lab #1: Implement two-way data binding. The display below must mirror the input value in real-time.
                </p>
                <div className="classic-controls">
                  <label className="checkbox-container">
                    <input 
                      type="checkbox" 
                      checked={showCheckmark} 
                      onChange={(e) => setShowCheckmark(e.target.checked)} 
                    />
                    <span className="checkmark-label">Show Grading Mark</span>
                  </label>
                </div>
              </div>

              {/* The Lab Box (as drawn on paper) */}
              <div className="classic-card">
                {/* Text Input */}
                <input
                  ref={textInputRef}
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="classic-input"
                  placeholder="Type here..."
                />

                {/* Display Output */}
                <div className="classic-display">
                  {processedText}
                </div>

                {/* Grade Checkmark Overlay */}
                {showCheckmark && (
                  <div className="checkmark-overlay">
                    <svg className="grade-stroke" viewBox="0 0 600 350" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path 
                        d="M 210,310 C 205,335 208,345 220,345 C 245,345 275,280 325,185 C 345,145 375,100 405,115" 
                        stroke="#b83b3b" 
                        strokeWidth="3.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="drawn-path"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* MODERN PREMIUM MODE: Beautiful futuristic glassmorphic workspace */
          <div className="modern-workspace-container">
            <div className="modern-grid">
              
              {/* Left Column: Input and Controls */}
              <div className="modern-panel control-panel">
                <div className="panel-header">
                  <span className="panel-icon">⚙️</span>
                  <h2>Interactive Controls</h2>
                </div>

                <div className="input-group">
                  <label htmlFor="text-input" className="modern-label">Enter Input Text</label>
                  <div className="input-wrapper">
                    <input
                      ref={textInputRef}
                      id="text-input"
                      type="text"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="modern-input"
                      placeholder="Type something amazing..."
                    />
                    {text && (
                      <button className="clear-btn" onClick={handleClear} title="Clear text">
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {/* Case Transformation Buttons */}
                <div className="control-item">
                  <span className="control-label">Text Transformations</span>
                  <div className="case-buttons">
                    <button 
                      className={`case-btn ${caseType === 'normal' ? 'active' : ''}`}
                      onClick={() => setCaseType('normal')}
                    >
                      Aa (Normal)
                    </button>
                    <button 
                      className={`case-btn ${caseType === 'upper' ? 'active' : ''}`}
                      onClick={() => setCaseType('upper')}
                    >
                      AA (Caps)
                    </button>
                    <button 
                      className={`case-btn ${caseType === 'lower' ? 'active' : ''}`}
                      onClick={() => setCaseType('lower')}
                    >
                      aa (Small)
                    </button>
                    <button 
                      className={`case-btn ${caseType === 'reverse' ? 'active' : ''}`}
                      onClick={() => setCaseType('reverse')}
                    >
                      逆 (Reverse)
                    </button>
                  </div>
                </div>

                {/* Quick stats badges */}
                <div className="stats-container">
                  <div className="stat-card">
                    <span className="stat-val">{text.length}</span>
                    <span className="stat-lbl">Characters</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-val">
                      {text.trim() === '' ? 0 : text.trim().split(/\s+/).length}
                    </span>
                    <span className="stat-lbl">Words</span>
                  </div>
                </div>

                {/* Quick reset actions */}
                <div className="action-buttons">
                  <button className="action-btn copy-btn" onClick={handleCopy}>
                    {copied ? '✅ Copied!' : '📋 Copy Output'}
                  </button>
                  <button className="action-btn reset-btn" onClick={() => { setText('Abc'); setCaseType('normal'); }}>
                    🔄 Reset Lab State
                  </button>
                </div>
              </div>

              {/* Right Column: Beautiful Glowing Display Screen */}
              <div className="modern-panel output-panel">
                <div className="panel-header">
                  <span className="panel-icon">📺</span>
                  <h2>Real-time Mirror Display</h2>
                  <div className="glow-indicator">🟢 LIVE</div>
                </div>

                <div className="display-card-wrapper">
                  <div className="display-glass-card">
                    <div className="card-ambient-glow"></div>
                    <div className="card-content">
                      {processedText ? (
                        <h2 className="mirror-text-display">{processedText}</h2>
                      ) : (
                        <p className="mirror-text-placeholder">Waiting for input...</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="panel-footer">
                  <span className="engine-status">Render Engine: React Virtual DOM</span>
                  <span className="char-badge">{text.length} ch</span>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Footer info */}
      <footer className="app-footer">
        <p>React Lab Mirror Project • Crafted with ❤️ for your Assignment</p>
      </footer>
    </div>
  );
}

export default App;
