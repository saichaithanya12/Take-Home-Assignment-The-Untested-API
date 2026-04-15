const taskService = require('../src/services/taskService');

describe('taskService', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('create should add a task with defaults', () => {
    const task = taskService.create({ title: 'Learn Jest' });

    expect(task.id).toBeDefined();
    expect(task.title).toBe('Learn Jest');
    expect(task.description).toBe('');
    expect(task.status).toBe('todo');
    expect(task.priority).toBe('medium');
    expect(task.dueDate).toBeNull();
    expect(task.completedAt).toBeNull();
    expect(task.createdAt).toBeDefined();
  });

  test('getAll should return all tasks', () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });

    const tasks = taskService.getAll();

    expect(tasks).toHaveLength(2);
  });

  test('findById should return the correct task', () => {
    const created = taskService.create({ title: 'Find me' });

    const found = taskService.findById(created.id);

    expect(found).toBeDefined();
    expect(found.title).toBe('Find me');
  });

  test('findById should return undefined for unknown id', () => {
    const found = taskService.findById('missing-id');
    expect(found).toBeUndefined();
  });

  test('getByStatus should return only matching tasks', () => {
    taskService.create({ title: 'Todo task', status: 'todo' });
    taskService.create({ title: 'Done task', status: 'done' });

    const result = taskService.getByStatus('done');

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Done task');
  });

  test('getPaginated should return first page correctly', () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });
    taskService.create({ title: 'Task 3' });

    const page1 = taskService.getPaginated(1, 2);

    expect(page1).toHaveLength(2);
    expect(page1[0].title).toBe('Task 1');
    expect(page1[1].title).toBe('Task 2');
  });

  test('getStats should return counts and overdue', () => {
    taskService.create({ title: 'Todo', status: 'todo' });
    taskService.create({ title: 'In progress', status: 'in_progress' });
    taskService.create({ title: 'Done', status: 'done' });
    taskService.create({
      title: 'Overdue',
      status: 'todo',
      dueDate: '2000-01-01T00:00:00.000Z',
    });

    const stats = taskService.getStats();

    expect(stats.todo).toBe(2);
    expect(stats.in_progress).toBe(1);
    expect(stats.done).toBe(1);
    expect(stats.overdue).toBe(1);
  });

  test('update should modify an existing task', () => {
    const created = taskService.create({ title: 'Old title' });

    const updated = taskService.update(created.id, { title: 'New title' });

    expect(updated.title).toBe('New title');
    expect(taskService.findById(created.id).title).toBe('New title');
  });

  test('update should return null for unknown id', () => {
    const updated = taskService.update('missing-id', { title: 'Nope' });
    expect(updated).toBeNull();
  });

  test('remove should delete an existing task', () => {
    const created = taskService.create({ title: 'Delete me' });

    const removed = taskService.remove(created.id);

    expect(removed).toBe(true);
    expect(taskService.findById(created.id)).toBeUndefined();
  });

  test('remove should return false for unknown id', () => {
    const removed = taskService.remove('missing-id');
    expect(removed).toBe(false);
  });

  test('completeTask should mark task as done without changing priority', () => {
    const created = taskService.create({
      title: 'Complete me',
      priority: 'high',
      status: 'in_progress',
    });

    const completed = taskService.completeTask(created.id);

    expect(completed.status).toBe('done');
    expect(completed.priority).toBe('high');
    expect(completed.completedAt).toBeDefined();
  });

  test('completeTask should return null for unknown id', () => {
    const completed = taskService.completeTask('missing-id');
    expect(completed).toBeNull();
  });

  test('assignTask should assign an assignee', () => {
    const created = taskService.create({ title: 'Assign me' });

    const updated = taskService.assignTask(created.id, 'Alice');

    expect(updated.assignee).toBe('Alice');
  });

  test('assignTask should return null for unknown id', () => {
    const updated = taskService.assignTask('missing-id', 'Alice');
    expect(updated).toBeNull();
  });
});