from datetime import date
from days_overdue import daysOverdue

def test_future_due_date():
    assert daysOverdue(date(2026, 12, 10), date(2026, 12, 5)) == 0


def test_due_date_is_today():
    assert daysOverdue(date(2026, 12, 5), date(2026, 12, 5)) == 0


def test_past_due_date():
    assert daysOverdue(date(2026, 12, 1), date(2026, 12, 5)) == 4