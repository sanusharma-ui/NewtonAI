import asyncio

class LRUCache:
    def __init__(self, max_size=1024):
        self._cache = {}
        self._order = []
        self.max_size = max_size

    async def get(self, key):
        value = self._cache.get(key)
        if value is not None:
            # Move key to the end to mark it as recently used
            if key in self._order:
                self._order.remove(key)
            self._order.append(key)
        return value

    async def set(self, key, value, ttl=None):
        if key in self._cache:
            # Update value and move to end
            self._cache[key] = value
            self._order.remove(key)
            self._order.append(key)
            return

        if len(self._order) >= self.max_size:
            oldest = self._order.pop(0)
            self._cache.pop(oldest, None)

        self._cache[key] = value
        self._order.append(key)

    async def close(self):
        # No-op for in-memory cache
        pass