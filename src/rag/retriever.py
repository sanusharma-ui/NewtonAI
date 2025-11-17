# from langchain_chroma import Chroma
# from langchain_ollama import OllamaEmbeddings
# from src.config import Config
# import os

# def get_vectorstore():
#     if not os.path.exists(Config.CHROMA_PATH):
#         raise FileNotFoundError("Run python scripts\\ingest.py first!")
#     embeddings = OllamaEmbeddings(model=Config.EMBEDDING_MODEL, base_url=Config.OLLAMA_BASE_URL)
#     return Chroma(persist_directory=Config.CHROMA_PATH, embedding_function=embeddings)

# def get_retriever(k=4):
#     return get_vectorstore().as_retriever(search_kwargs={"k": k})
import os
from langchain_chroma import Chroma
from langchain_ollama import OllamaEmbeddings
from src.config import Config

def get_vectorstore():
    if not os.path.exists(Config.CHROMA_PATH):
        raise FileNotFoundError("No vector store found. Run ingest first.")
    
    embeddings = OllamaEmbeddings(
        model=Config.EMBEDDING_MODEL,
        base_url=Config.OLLAMA_BASE_URL
    )
    
    return Chroma(
        persist_directory=Config.CHROMA_PATH,
        embedding_function=embeddings
    )

def get_retriever(k=4):
    vs = get_vectorstore()
    return vs.as_retriever(search_kwargs={"k": k})