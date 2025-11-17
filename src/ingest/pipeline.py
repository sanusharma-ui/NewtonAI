import os
import time
import glob
from concurrent.futures import ThreadPoolExecutor, as_completed

from langchain_community.document_loaders import TextLoader, PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import OllamaEmbeddings
from src.config import Config


# --- Helper function to load a single file ---
def _load_file(path, loader_cls):
    try:
        loader = loader_cls(path)
        return loader.load()
    except Exception as e:
        print(f"Failed to load {path}: {e}")
        return []


# --- Main ingestion function ---
def ingest_data(preview_lines=5, workers=8):
    start = time.time()
    docs = []
    data_path = os.path.join(os.getcwd(), "data", "raw")

    # Gather all .txt and .pdf files
    paths = []
    paths.extend(glob.glob(os.path.join(data_path, "**", "*.txt"), recursive=True))
    paths.extend(glob.glob(os.path.join(data_path, "**", "*.pdf"), recursive=True))

    if not paths:
        print("No files found in data/raw. Exiting.")
        return

    # Load all files using threads
    print(f"Found {len(paths)} files. Loading...")

    with ThreadPoolExecutor(max_workers=workers) as ex:
        future_map = {}
        for p in paths:
            ext = os.path.splitext(p)[1].lower()
            loader_cls = TextLoader if ext == ".txt" else PyPDFLoader
            future_map[ex.submit(_load_file, p, loader_cls)] = p

        for fut in as_completed(future_map):
            result = fut.result()
            if result:
                docs.extend(result)

    # Deduplicate by content hash
    unique = {}
    for d in docs:
        content = d.page_content.strip()
        key = hash(content[:1500])  # Hash only first part for speed + collision safety
        if key not in unique:
            unique[key] = d

    docs = list(unique.values())
    print(f"Loaded {len(docs)} unique documents")

    # Split into chunks for embeddings
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=2000,
        chunk_overlap=150
    )
    chunks = splitter.split_documents(docs)
    print(f"Created {len(chunks)} text chunks")

    # Preview some chunks
    print("\n===== Chunk Preview =====")
    for i, ch in enumerate(chunks[:preview_lines]):
        print(f"\n--- Chunk {i+1} ---")
        print(ch.page_content[:300])
    print("=========================\n")

    # Embedding + Store into Chroma
    print("Embedding & saving into ChromaDB...")
    embeddings = OllamaEmbeddings(
        model=Config.EMBEDDING_MODEL,
        base_url=Config.OLLAMA_BASE_URL
    )

    Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=Config.CHROMA_PATH
    )

    end = time.time()
    print(f"✓ Ingestion complete in {end - start:.2f} seconds")
if __name__ == "__main__":
    ingest_data()
