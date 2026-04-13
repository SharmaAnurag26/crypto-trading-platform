import websockets
import json
from app.db.redis import redis_client
from app.websocket.manager import manager

BINANCE_WS = "wss://stream.binance.com:9443/ws/btcusdt@ticker"

async def listen_binance():
    async with websockets.connect(BINANCE_WS) as ws:
        while True:
            data = await ws.recv()
            parsed = json.loads(data)

            price = parsed.get("c")

            if price:
                redis_client.set("BTCUSDT", price)

                await manager.broadcast(json.dumps({
                    "symbol": "BTCUSDT",
                    "price": price
                }))