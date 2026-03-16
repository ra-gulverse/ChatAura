import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

const OLLAMA_URL = 'http://localhost:11434';

const DEFAULT_MODELS = ['gemma2:2b', 'llama3', 'mistral', 'phi3', 'deepseek-r1'];

function GridBackground() {
  return (
    <div className="grid-bg">
      <div className="grid-lines" />
      <div className="scan-line" />
      <div className="corner-decor tl" />
      <div className="corner-decor tr" />
      <div className="corner-decor bl" />
      <div className="corner-decor br" />
    </div>
  );
}

function AuraOrb({ thinking }) {
  return (
    <div className={`aura-orb ${thinking ? 'thinking' : ''}`}>
      <div className="orb-core" />
      <div className="orb-ring r1" />
      <div className="orb-ring r2" />
      <div className="orb-ring r3" />
      <div className="orb-particles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="particle" style={{ '--i': i }} />
        ))}
      </div>
    </div>
  );
}

function ModelSelector({ models, selected, onChange, loading }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="model-selector">
      <button className="model-btn" onClick={() => setOpen(!open)}>
        <span className="model-icon">◈</span>
        <span>{selected || 'Select Model'}</span>
        <span className="chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="model-dropdown">
          {loading ? (
            <div className="model-option dim">Fetching models...</div>
          ) : models.length === 0 ? (
            DEFAULT_MODELS.map(m => (
              <div key={m} className="model-option" onClick={() => { onChange(m); setOpen(false); }}>{m}</div>
            ))
          ) : (
            models.map(m => (
              <div key={m.name} className={`model-option ${selected === m.name ? 'active' : ''}`}
                onClick={() => { onChange(m.name); setOpen(false); }}>
                <span>{m.name}</span>
                <span className="model-size">{m.size ? (m.size / 1e9).toFixed(1) + 'B' : ''}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function Message({ msg, idx }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`message-row ${isUser ? 'user' : 'bot'}`}
      style={{ animationDelay: `${idx * 0.05}s` }}>
      {!isUser && (
        <div className="avatar bot-avatar">
          <span>A</span>
          <div className="avatar-glow" />
        </div>
      )}
      <div className={`bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`}>
        {isUser ? (
          <span>{msg.content}</span>
        ) : (
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        )}
        <div className="bubble-ts">{msg.time}</div>
      </div>
      {isUser && (
        <div className="avatar user-avatar">
          <span>U</span>
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="message-row bot">
      <div className="avatar bot-avatar">
        <span>A</span>
        <div className="avatar-glow" />
      </div>
      <div className="bubble bot-bubble typing-bubble">
        <div className="typing-dots">
          <span /><span /><span />
        </div>
        <span className="typing-label">AURA IS THINKING</span>
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [model, setModel] = useState('gemma2:2b');
  const [models, setModels] = useState([]);
  const [modelsLoading, setModelsLoading] = useState(true);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState('');
  const [streamText, setStreamText] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    fetch(`${OLLAMA_URL}/api/tags`)
      .then(r => r.json())
      .then(d => { setModels(d.models || []); if (d.models?.length) setModel(d.models[0].name); })
      .catch(() => setError('⚠ Ollama not running — start it with: ollama serve'))
      .finally(() => setModelsLoading(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamText, thinking]);

  const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const send = async () => {
    const text = input.trim();
    if (!text || thinking) return;
    setInput('');
    setError('');

    const userMsg = { role: 'user', content: text, time: now() };
    const history = [...messages, userMsg];
    setMessages(history);
    setThinking(true);
    setStreamText('');

    try {
      const res = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages: history.map(m => ({ role: m.role === 'bot' ? 'assistant' : m.role, content: m.content })),
          stream: true,
        }),
      });

      if (!res.ok) throw new Error(`Ollama error: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split('\n').filter(Boolean);
        for (const line of lines) {
          try {
            const json = JSON.parse(line);
            if (json.message?.content) {
              full += json.message.content;
              setStreamText(full);
            }
          } catch {}
        }
      }

      setMessages([...history, { role: 'bot', content: full, time: now() }]);
      setStreamText('');
    } catch (e) {
      setError(`Connection failed — is Ollama running? (${e.message})`);
    } finally {
      setThinking(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const clearChat = () => { setMessages([]); setStreamText(''); setError(''); };

  return (
    <div className="app">
      <GridBackground />

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <AuraOrb thinking={thinking} />
          <div className="brand">
            <h1 className="brand-name">CHAT<span className="brand-accent">AURA</span></h1>
            <p className="brand-sub">NEURAL INTERFACE v2.0</p>
          </div>
        </div>
        <div className="header-right">
          <ModelSelector models={models} selected={model} onChange={setModel} loading={modelsLoading} />
          <button className="icon-btn" onClick={clearChat} title="Clear chat">⟳</button>
          <div className="status-badge">
            <span className={`status-dot ${error ? 'offline' : 'online'}`} />
            <span>{error ? 'OFFLINE' : 'ONLINE'}</span>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="error-banner">
          <span>⚠</span> {error}
        </div>
      )}

      {/* Chat Area */}
      <main className="chat-area">
        {messages.length === 0 && !thinking && (
          <div className="empty-state">
            <div className="empty-orb-wrap"><AuraOrb thinking={false} /></div>
            <h2 className="empty-title">AURA ONLINE</h2>
            <p className="empty-sub">Local AI. Zero cloud. Full privacy.</p>
            <div className="suggestions">
              {['Explain quantum computing', 'Write a Python script', 'What is the meaning of life?', 'Help me debug my code'].map(s => (
                <button key={s} className="suggestion-chip" onClick={() => { setInput(s); inputRef.current?.focus(); }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => <Message key={i} msg={msg} idx={i} />)}

        {thinking && !streamText && <TypingIndicator />}

        {streamText && (
          <div className="message-row bot">
            <div className="avatar bot-avatar"><span>A</span><div className="avatar-glow" /></div>
            <div className="bubble bot-bubble stream-bubble">
              <ReactMarkdown>{streamText}</ReactMarkdown>
              <span className="cursor-blink">▌</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      {/* Input */}
      <footer className="input-area">
        <div className="input-wrap">
          <div className="input-decoration" />
          <textarea
            ref={inputRef}
            className="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="TRANSMIT MESSAGE TO AURA..."
            rows={1}
            disabled={thinking}
          />
          <button className={`send-btn ${thinking ? 'disabled' : ''}`} onClick={send} disabled={thinking}>
            <span className="send-icon">▶</span>
          </button>
        </div>
        <p className="input-hint">ENTER to send &nbsp;·&nbsp; SHIFT+ENTER for new line &nbsp;·&nbsp; Model: {model}</p>
      </footer>
    </div>
  );
}
