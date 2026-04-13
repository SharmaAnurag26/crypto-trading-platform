from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import asyncio

from app.api.routes import auth, orders
from app.websocket.routes import router as ws_router
from app.services.market_service import listen_binance

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth")
app.include_router(orders.router, prefix="/api")
app.include_router(ws_router)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(listen_binance())

@app.get("/")
def home():
    return {"message": "Backend running 🚀"}