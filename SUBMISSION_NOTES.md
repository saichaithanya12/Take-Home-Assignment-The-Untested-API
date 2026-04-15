# Submission Notes

## What I would test next
I would add more validation tests, including invalid query parameters, invalid status values, repeated complete requests, and more edge cases for updating and deleting tasks.

## What surprised me
What surprised me was that the API already had several features like filtering, pagination, stats, and completion, but it had no tests. Writing tests quickly helped identify the pagination issue.

## Questions I would ask before shipping to production
I would ask whether tasks can be reassigned freely, whether completed tasks should still be editable, and what the expected pagination behavior should be for API clients.