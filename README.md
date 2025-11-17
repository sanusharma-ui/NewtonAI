#  Newton AI — RAG-Powered Question Answering (FastAPI + LangChain + Ollama + React)

**"I do not know what I may appear to the world…" — Sir Isaac Newton**  
Now reborn as an AI who answers questions in glorious **17th-century English**, armed with modern RAG intelligence.

Newton AI is a **Retrieval-Augmented Generation (RAG)** system that uses your own documents (PDFs + TXT) to give historically-styled, factual answers locally — with **zero cloud dependency**.

Works flawlessly as of **November 2025** ✔

---

# Features

- 1) **Newton persona** — arrogant, wise, Early Modern English
- 2) **RAG** with custom documents (PDF/TXT)
- 3) **FastAPI** backend with async & caching
- 4) **LangChain** for prompt templates + retrievers
- 5) **Ollama** running locally (LLM + embeddings)
- 6) **ChromaDB** for persistent vector search
- 7) **React + Vite** frontend chat UI
- 8) **100% local & private** (no API keys needed)
- 9)  Redis or in-memory LRU caching
- 10) Clean modular architecture (production-ready)

---

# Tech Stack (Verified Working Versions — Nov 2025)

| Layer           | Technology                     |
|-----------------|--------------------------------|
| Backend         | FastAPI + Uvicorn             |
| RAG             | LangChain (0.1 ecosystem)     |
| LLM             | Ollama (llama3.2 / gemma2)    |
| Embeddings      | nomic-embed-text (Ollama)     |
| Vector Store    | ChromaDB (v0.5+)              |
| Frontend        | React + Vite + Axios          |
| Caching         | Redis / In-memory LRU         |
| Python Version  | **3.11.x** (recommended)       |

---

# Quick Start Guide (Guaranteed Working)

## 1️⃣ Clone Repository
```bash
git clone https://github.com/sanusharma-ui/NewtonAI.git

cd newton-ai
```

---

## 2️⃣ Install & Setup Ollama
Download: https://ollama.com/download

Then pull models:
```bash
ollama pull llama3.2
ollama pull nomic-embed-text
ollama serve
```

---

## 3️⃣ Backend Setup
```bash
python -m venv venv_final
venv_final\Scripts\activate   # Windows
# source venv_final/bin/activate  # Linux/Mac

pip install -r requirements.txt
```

---

## 4️⃣ Add Your Documents  
Place PDFs/TXT inside:

```
data/raw/
```

---

## 5️⃣ Ingest Documents (One-time)
```bash
python -m src.ingest.pipeline
```

This creates your vector store:

```
chroma_db/
```

---

## 6️⃣ Start Backend Server
```bash
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

Runs at:
```
http://localhost:8000
```

---

## 7️⃣ Start Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

Open:
```
http://localhost:5173
```

---

# 🔧 .env Example
Create `.env` in project root:

```
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
EMBEDDING_MODEL=nomic-embed-text
CHROMA_PATH=./chroma_db

# Optional caching
REDIS_URL=redis://localhost:6379/0
USE_REDIS=false
CACHE_TTL=3600

APP_HOST=0.0.0.0
APP_PORT=8000
```

---

#  Example Newton Questions

- “What is gravity, good sir?”
- “Explain thy laws of motion.”
- “Why did the apple fall?”
- “What thinkest thou of Einstein?”

---

# 🏗 Project Structure

```
newton-ai/
├── backend/
│   ├── main.py
│   └── src/
│       ├── rag/
│       │   ├── chain.py
│       │   ├── retriever.py
│       │   └── prompt.py
│       ├── ingest/
│       │   └── pipeline.py
│       ├── cache/
│       │   ├── redis_cache.py
│       │   └── lru_cache.py
│       └── config.py
├── frontend/
│   └── React + Vite app
├── data/raw/          # Your PDFs/TXT
├── chroma_db/         # Auto-created
├── requirements.txt
└── README.md
```

---

# 🎯 Future Improvements
- Conversational memory
- Multiple historical personalities
- Voice-to-voice Newton
- Web dashboard for uploading PDFs
- Mobile app interface

---

# ❤️ Credits

Created with dedication by **Sanu Sharma**  
AI Engineer & Innovator. 

---

**If you like this project, consider starring the repo!**