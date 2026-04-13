from pydantic import BaseModel

class OrderCreate(BaseModel):
    symbol: str
    side: str
    quantity: float