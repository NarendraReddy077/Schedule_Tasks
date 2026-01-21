from datetime import datetime


def task_document(
    title: str,
    description: str | None,
    priority: str,
    due_date,
    user_id,
) -> dict:
    now = datetime.utcnow()
    return {
        "title": title,
        "description": description,
        "priority": priority,
        "due_date": due_date,
        "status": "pending",
        "user_id": user_id,
        "created_at": now,
        "updated_at": now,
    }
