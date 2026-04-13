from motor.motor_asyncio import AsyncIOMotorClient

client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client["trading"]

users_collection = db["users"]
orders_collection = db["orders"]