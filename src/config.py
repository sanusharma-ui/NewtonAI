import os
from typing import Optional
from dotenv import load_dotenv
from pydantic_settings import BaseSettings

load_dotenv()

class Config(BaseSettings):
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3"
    EMBEDDING_MODEL: str = "nomic-embed-text"
    CHROMA_PATH: str = "./.chroma"
    REDIS_URL: Optional[str] = None
    USE_REDIS: bool = os.getenv("USE_REDIS", "false").lower() in ("1", "true", "yes")
    CACHE_TTL: int = int(os.getenv("CACHE_TTL", "3600"))
    APP_HOST: str = os.getenv("APP_HOST", "0.0.0.0")
    APP_PORT: int = int(os.getenv("APP_PORT", "8000"))

    class Config:
        env_file = ".env"

# Instantiate the config
Config = Config()