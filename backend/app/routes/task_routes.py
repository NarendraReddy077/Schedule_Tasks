from fastapi import APIRouter, Depends, Query
from typing import Optional
from app.schemas.task_schema import TaskCreate, TaskUpdate
from app.database import get_database
from app.services.task_service import TaskService
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/tasks", tags=["Tasks"])


@router.post("")
def create_task(
    payload: TaskCreate,
    db=Depends(get_database),
    current_user=Depends(get_current_user),
):
    service = TaskService(db)
    return service.create_task(payload, current_user["id"])


@router.get("")
def get_tasks(
    priority: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    db=Depends(get_database),
    current_user=Depends(get_current_user),
):
    filters = {}
    if priority:
        filters["priority"] = priority
    if status:
        filters["status"] = status

    service = TaskService(db)
    return service.get_tasks(current_user["id"], filters)


@router.put("/{task_id}")
def update_task(
    task_id: str,
    payload: TaskUpdate,
    db=Depends(get_database),
    current_user=Depends(get_current_user),
):
    service = TaskService(db)
    return service.update_task(task_id, payload, current_user["id"])


@router.delete("/{task_id}", status_code=204)
def delete_task(
    task_id: str,
    db=Depends(get_database),
    current_user=Depends(get_current_user),
):
    service = TaskService(db)
    service.delete_task(task_id, current_user["id"])
