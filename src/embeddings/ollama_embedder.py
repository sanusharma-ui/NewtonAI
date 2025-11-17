from langchain_ollama import OllamaEmbeddings
from src.config import Config

embeddings = OllamaEmbeddings(
    model=Config.EMBEDDING_MODEL,
    base_url=Config.OLLAMA_BASE_URL
)