from pymongo import MongoClient
from app.config import settings

client = MongoClient(settings.MONGO_URI)
database = client[settings.DATABASE_NAME]


def get_database():
    return database
