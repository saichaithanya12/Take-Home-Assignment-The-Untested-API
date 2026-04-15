# Bug Report

## Bug: Pagination skips the first page of results

### Expected behavior
When requesting page 1 with a limit, the API should return the first set of tasks.

### Actual behavior
The pagination logic used `page * limit` as the starting offset, so page 1 skipped the first tasks instead of returning them.

### How I found it
I found this issue while writing tests for the pagination endpoint and checking whether page 1 returned the first two tasks.

### Fix
I changed the pagination offset from:

```js
const offset = page * limit;