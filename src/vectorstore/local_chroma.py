from langchain.vectorstores import Chroma
from src.embeddings.ollama_embedder import embeddings
from src.config import Config
import os

def get_vectorstore():
    if not os.path.exists(Config.CHROMA_PATH):
        raise FileNotFoundError("Run ingestion first!")
    
    return Chroma(
        persist_directory=Config.CHROMA_PATH,
        embedding_function=embeddings
    )