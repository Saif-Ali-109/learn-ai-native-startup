def daysOverdue(dueDate, today):
    overdue = (today - dueDate).days
    return max(overdue, 0)
