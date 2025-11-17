import aioredis
import asyncio

class RedisCache:
    def __init__(self, redis_url: str, enabled: bool = True):
        self.enabled = enabled
        self.redis_url = redis_url
        self._client = None

    async def _get_client(self):
        if not self.enabled:
            return None
        if self._client is None:
            self._client = aioredis.from_url(self.redis_url, decode_responses=True)
        return self._client

    async def get(self, key: str):
        if not self.enabled:
            return None
        client = await self._get_client()
        return await client.get(key)

    async def set(self, key: str, value: str, ttl: int = None):
        if not self.enabled:
            return None
        client = await self._get_client()
        if ttl:
            await client.setex(key, ttl, value)
        else:
            await client.set(key, value)

    async def close(self):
        if self._client:
            await self._client.close()