from app.db.mongodb import users_collection, orders_collection
from app.db.redis import redis_client
from bson import ObjectId
from datetime import datetime

async def place_order(user_id, symbol, side, quantity):
    price = redis_client.get(symbol)

    if not price:
        raise Exception("Price not available")

    price = float(price)
    total = price * quantity

    user = await users_collection.find_one({"_id": ObjectId(user_id)})

    if side == "buy":
        if user["balance"]["USDT"] < total:
            raise Exception("Insufficient balance")

        await users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$inc": {"balance.USDT": -total, "balance.BTC": quantity}}
        )

    order = {
        "user_id": user_id,
        "symbol": symbol,
        "side": side,
        "quantity": quantity,
        "price": price,
        "total": total,
        "status": "filled",
        "created_at": datetime.utcnow()
    }

    await orders_collection.insert_one(order)

    return order