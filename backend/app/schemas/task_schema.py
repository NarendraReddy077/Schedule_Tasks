from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, Literal


class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1)
    description: Optional[str] = None
    priority: Literal["low", "medium", "high"]
    due_date: datetime


class TaskUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    priority: Optional[Literal["low", "medium", "high"]]
    due_date: Optional[datetime]
    status: Optional[Literal["pending", "completed"]]


class TaskResponse(BaseModel):
    id: str
    title: str
    description: Optional[str]
    priority: str
    due_date: datetime
    status: str
    scheduler_state: str
    created_at: datetime
    updated_at: datetime
