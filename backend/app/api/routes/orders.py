from fastapi import APIRouter, Depends, HTTPException
from app.core.dependencies import get_current_user
from app.schemas.order import OrderCreate
from app.services.order_service import place_order
from app.db.mongodb import orders_collection

router = APIRouter()

@router.post("/orders")
async def create_order(order: OrderCreate, user=Depends(get_current_user)):
    try:
        return await place_order(
            user["user_id"],
            order.symbol,
            order.side,
            order.quantity
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/orders")
async def get_orders(user=Depends(get_current_user)):
    orders = []
    cursor = orders_collection.find({"user_id": user["user_id"]}).sort("created_at", -1)

    async for order in cursor:
        order["_id"] = str(order["_id"])
        orders.append(order)

    return orders