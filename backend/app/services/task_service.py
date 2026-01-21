from bson import ObjectId
from datetime import datetime
from fastapi import HTTPException, status
from app.models.task_model import task_document
from app.utils.date_utils import compute_scheduler_state
from pymongo import ReturnDocument

class TaskService:
    def __init__(self, db):
        self.tasks = db.tasks

    def create_task(self, payload, user_id: str):
        task = task_document(
            title=payload.title,
            description=payload.description,
            priority=payload.priority,
            due_date=payload.due_date,
            user_id=ObjectId(user_id),
        )
        result = self.tasks.insert_one(task)
        task["_id"] = result.inserted_id
        return self._serialize(task)

    def get_tasks(self, user_id: str, filters: dict):
        query = {"user_id": ObjectId(user_id)}

        if "priority" in filters:
            query["priority"] = filters["priority"]

        if "status" in filters:
            query["status"] = filters["status"]

        tasks = self.tasks.find(query).sort("due_date", 1)
        return [self._serialize(task) for task in tasks]

    def update_task(self, task_id: str, payload, user_id: str):
        update_data = {k: v for k, v in payload.dict(exclude_unset=True).items()}
        update_data["updated_at"] = datetime.utcnow()

        result = self.tasks.find_one_and_update(
            {"_id": ObjectId(task_id), "user_id": ObjectId(user_id)},
            {"$set": update_data},
            return_document=ReturnDocument.AFTER,
        )


        if not result:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Task not found",
            )

        return self._serialize(result)

    def delete_task(self, task_id: str, user_id: str):
        result = self.tasks.find_one_and_delete(
            {"_id": ObjectId(task_id), "user_id": ObjectId(user_id)}
        )
        if not result:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Task not found",
            )

    def _serialize(self, task: dict) -> dict:
        return {
            "id": str(task["_id"]),
            "title": task["title"],
            "description": task.get("description"),
            "priority": task["priority"],
            "due_date": task["due_date"],
            "status": task["status"],
            "scheduler_state": compute_scheduler_state(task["due_date"]),
            "created_at": task["created_at"],
            "updated_at": task["updated_at"],
        }
