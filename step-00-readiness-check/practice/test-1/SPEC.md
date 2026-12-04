# Specification: daysOverdue(dueDate, today)

The function accepts two dates: dueDate and today.
Both dates must be valid calendar dates.
The function calculates the difference between today and dueDate.
If dueDate is in the future, return 0.
If dueDate is today, return 0.
If dueDate is in the past, return the number of overdue days.
The result must be a non-negative integer.
The calculation must use calendar days, not hours.
The function must not modify either input date.
The function must return the same result for the same inputs.