@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&display=swap');

:root {
  --green:      #00ff41;
  --green-dim:  #00cc33;
  --green-dark: #003a12;
  --green-glow: rgba(0, 255, 65, 0.15);
  --red:        #ff3333;
  --bg:         #0a0f0a;
  --bg2:        #0d140d;
  --border:     #1a3a1a;
  --text-dim:   #4a8a4a;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--green);
  font-family: 'Share Tech Mono', monospace;
  font-size: 15px;
  min-height: 100vh;
  overflow-x: hidden;
}

/* CRT scanlines */
.scanlines {
  pointer-events: none;
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.08) 2px,
    rgba(0, 0, 0, 0.08) 4px
  );
  z-index: 999;
}

.container {
  max-width: 860px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Header */
header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 12px;
  margin-bottom: 24px;
}

.logo {
  font-family: 'VT323', monospace;
  font-size: 28px;
  letter-spacing: 2px;
}

.status-bar {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 4px;
}

/* Footer */
footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  color: var(--text-dim);
  text-align: center;
}

/* Terminal window */
.terminal-window {
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
  background: var(--bg2);
  margin: 20px 0;
}

.terminal-bar {
  background: #111811;
  border-bottom: 1px solid var(--border);
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 7px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}
.dot.red    { background: #ff5f57; }
.dot.yellow { background: #febc2e; }
.dot.green  { background: #28c840; }

.terminal-title {
  margin-left: 8px;
  font-size: 12px;
  color: var(--text-dim);
}

.terminal-body {
  padding: 20px 24px;
  line-height: 1.9;
}
.terminal-body p { margin-bottom: 4px; }

/* Text utilities */
.highlight { color: #7fff7f; font-weight: bold; }
.danger    { color: var(--red); }
.success   { color: var(--green); }
.hint      { color: var(--text-dim); font-size: 13px; }

/* Animations */
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
.blink  { animation: blink 1.2s step-end infinite; }
.cursor { animation: blink 0.8s step-end infinite; }

/* ASCII art */
.ascii-art {
  color: var(--green-dim);
  font-family: 'Share Tech Mono', monospace;
  font-size: 12px;
  line-height: 1.2;
  text-align: center;
  margin: 10px 0 20px;
  overflow-x: auto;
}
.win-art { color: var(--green); font-size: 10px; }

/* Landing / win centering */
.landing {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Start / play-again button */
.btn-start {
  display: inline-block;
  margin-top: 20px;
  padding: 14px 40px;
  border: 2px solid var(--green);
  color: var(--green);
  text-decoration: none;
  font-family: 'VT323', monospace;
  font-size: 26px;
  letter-spacing: 3px;
  background: transparent;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s, color 0.2s;
}
.btn-start:hover {
  background: var(--green-glow);
  box-shadow: 0 0 16px rgba(0, 255, 65, 0.3);
  color: #fff;
}

/* Progress bar */
.progress-bar-wrap { margin-bottom: 10px; }
.progress-label    { font-size: 12px; color: var(--text-dim); margin-bottom: 6px; }
.progress-track    { display: flex; gap: 6px; }
.progress-seg      { flex: 1; height: 6px; border-radius: 2px; background: var(--border); transition: background 0.4s; }
.progress-seg.done   { background: var(--green-dim); }
.progress-seg.active { background: var(--green); }

/* Puzzle flavor + clue */
.flavor    { color: #88cc88; font-style: italic; }
.clue-label { margin-top: 10px; color: var(--text-dim); }

.clue-box {
  background: #071207;
  border-left: 3px solid var(--green-dim);
  padding: 14px 18px;
  margin: 10px 0 16px;
  color: #a0ffa0;
  line-height: 2;
  font-size: 15px;
}

/* Error message */
.error-msg {
  margin: 8px 0 12px;
  padding: 10px 14px;
  border-left: 3px solid var(--red);
  background: rgba(255, 50, 50, 0.06);
  font-size: 13px;
}

/* Answer form */
.answer-form { margin-top: 16px; }
.answer-form label {
  display: block;
  color: var(--text-dim);
  margin-bottom: 8px;
  font-size: 13px;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 4px 8px;
  background: #050d05;
}

.prompt-symbol { color: var(--green); font-size: 18px; }

.input-row input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--green);
  font-family: 'Share Tech Mono', monospace;
  font-size: 16px;
  caret-color: var(--green);
  padding: 6px 4px;
}
.input-row input::placeholder { color: #1a4a1a; }

.input-row button {
  background: var(--green-dark);
  border: 1px solid var(--green-dim);
  color: var(--green);
  font-family: 'Share Tech Mono', monospace;
  font-size: 14px;
  letter-spacing: 1px;
  padding: 6px 16px;
  cursor: pointer;
  border-radius: 3px;
  transition: background 0.15s, box-shadow 0.15s;
}
.input-row button:hover {
  background: var(--green-glow);
  box-shadow: 0 0 10px rgba(0, 255, 65, 0.25);
}

/* Responsive */
@media (max-width: 600px) {
  .ascii-art { font-size: 7px; }
  .win-art   { font-size: 5px; }
  .logo      { font-size: 20px; }
  .terminal-body { padding: 14px 16px; }
}
