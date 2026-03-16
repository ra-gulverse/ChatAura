<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&size=40&pause=1000&color=00D4FF&center=true&vCenter=true&width=600&lines=CHATAURA;NEURAL+INTERFACE+v2.0;Local+AI.+Zero+Cloud." alt="ChatAura" />

<br/>

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Ollama](https://img.shields.io/badge/Ollama-Local_AI-white?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-00D4FF?style=for-the-badge)

**A futuristic local AI chat interface powered by Ollama — no cloud, no API keys, full privacy.**

[ Demo](#demo) · [ Setup](#setup) · [ Features](#features) · [ Screenshots](#screenshots)

</div>

---

##  Features

| Feature | Description |
|---|---|
|  **Local AI** | Runs entirely on your machine via Ollama |
|  **Streaming** | Real-time word-by-word response rendering |
|  **Multi-Model** | Auto-detects all installed Ollama models |
|  **Markdown** | Beautifully styled code blocks, lists & headers |
|  **Zero Cloud** | 100% private — no data leaves your machine |
|  **Futuristic UI** | Cyberpunk dark theme with neon glows & animations |
|  **Responsive** | Works on all screen sizes |

---

##  Screenshots

> ChatAura running locally with gemma2:2b

```
CHATAURA  ◈ gemma2:2b ▼  ⟳  ● ONLINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                                         [ hello ]
  [A]  Hello! 👋
       How can I help you today? 😊
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[ TRANSMIT MESSAGE TO AURA...          ] [ ▶ ]
```

---

##  Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v16+
- [Ollama](https://ollama.com/) installed and at least one model pulled

### 1. Clone the repo
```bash
git clone https://github.com/ra-gulverse/ChatAura.git
cd ChatAura
```

### 2. Install dependencies
```bash
npm install
```

### 3. Pull an Ollama model (if you haven't)
```bash
ollama pull gemma2:2b
```

### 4. Start Ollama with CORS enabled
```bash
# Windows
set OLLAMA_ORIGINS=http://localhost:3000 && ollama serve

# macOS / Linux
OLLAMA_ORIGINS=http://localhost:3000 ollama serve
```

### 5. Launch ChatAura
```bash
npm start
```

Opens at **http://localhost:3000** 

---

##  Supported Models

ChatAura works with **any Ollama model**. Auto-detected from your local installation.

| Model | Size | Best For |
|---|---|---|
| `gemma2:2b` | 1.6 GB | Fast responses, general chat |
| `llama3` | 4.7 GB | Reasoning, coding |
| `mistral` | 4.1 GB | Balanced performance |
| `phi3` | 2.3 GB | Lightweight, fast |
| `deepseek-r1` | varies | Deep reasoning |

---

##  Tech Stack

- **Frontend** — React 18, CSS3 Animations
- **AI Backend** — Ollama (local LLM runtime)
- **Fonts** — Orbitron + Rajdhani (Google Fonts)
- **Streaming** — Ollama `/api/chat` streaming API
- **Markdown** — react-markdown

---

##  Project Structure

```
ChatAura/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main chat component
│   ├── App.css         # Futuristic styling
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
└── package.json
```

---

##  Build for Production

```bash
npm run build
```
Outputs optimized files to `/build` folder.

---

## 👤 Author

**Ragul S N** · [@ra-gulverse](https://github.com/ra-gulverse)

---

<div align="center">

** Star this repo if you found it useful!**

*Built with ❤️‍🔥 by Ragul S N*

</div>
