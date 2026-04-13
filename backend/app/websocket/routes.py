from fastapi import APIRouter, WebSocket
from app.websocket.manager import manager

router = APIRouter()

@router.websocket("/ws/prices")
async def ws_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except:
        manager.disconnect(websocket)