from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from src.utils.logging_config import setup_logging
from src.rag.chain import rag_chain
from src.config import Config 

logger = setup_logging()

app = FastAPI(title="Newton AI (Upgraded)")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Optional in-memory LRU fallback if Redis not used
try:
    from src.cache.redis_cache import RedisCache
    cache = RedisCache(redis_url=Config.REDIS_URL, enabled=Config.USE_REDIS)
except Exception:
    from src.cache.lru_cache import LRUCache
    cache = LRUCache(max_size=1024)

# Request model
class Query(BaseModel):
    question: str

# Main endpoint
@app.post("/ask")
async def ask_newton(query: Query):
    q = query.question.strip()
    if not q:
        raise HTTPException(status_code=400, detail="Empty question")

    q_key = q.lower()

    # Attempt cache
    cached = await cache.get(q_key)
    if cached:
        logger.info("Cache hit")
        return {"answer": cached, "cached": True}

    try:
        # Ensure rag_chain.invoke is async-compatible
        answer = await rag_chain.invoke(q)
        if not answer or "error" in answer.lower():
            raise ValueError("Invalid response from LLM")

        await cache.set(q_key, answer, ttl=Config.CACHE_TTL)
        return {"answer": answer, "cached": False}
    except Exception as e:
        logger.exception("Failed to answer query")
        raise HTTPException(status_code=500, detail="Newton's mind is clouded. Try later.")

# Run the app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=Config.APP_HOST, port=Config.APP_PORT, reload=True)