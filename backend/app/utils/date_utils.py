from datetime import datetime, date


def compute_scheduler_state(due_date: datetime) -> str:
    today = date.today()
    due = due_date.date()

    if due < today:
        return "OVERDUE"
    elif due == today:
        return "DUE_TODAY"
    return "UPCOMING"
