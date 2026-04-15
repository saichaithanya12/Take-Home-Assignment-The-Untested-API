const request = require('supertest');
const app = require('../src/app');
const taskService = require('../src/services/taskService');

describe('Task API routes', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('GET /tasks should return all tasks', async () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });

    const res = await request(app).get('/tasks');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('GET /tasks?status=done should filter tasks', async () => {
    taskService.create({ title: 'Todo', status: 'todo' });
    taskService.create({ title: 'Done', status: 'done' });

    const res = await request(app).get('/tasks?status=done');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].status).toBe('done');
  });

  test('GET /tasks?page=1&limit=2 should paginate tasks', async () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });
    taskService.create({ title: 'Task 3' });

    const res = await request(app).get('/tasks?page=1&limit=2');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0].title).toBe('Task 1');
    expect(res.body[1].title).toBe('Task 2');
  });

  test('GET /tasks/stats should return stats', async () => {
    taskService.create({ title: 'Todo', status: 'todo' });
    taskService.create({ title: 'Done', status: 'done' });

    const res = await request(app).get('/tasks/stats');

    expect(res.statusCode).toBe(200);
    expect(res.body.todo).toBe(1);
    expect(res.body.done).toBe(1);
  });

  test('POST /tasks should create a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'New task' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('New task');
    expect(res.body.id).toBeDefined();
  });

  test('POST /tasks should reject invalid body', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: '' });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('PUT /tasks/:id should update an existing task', async () => {
    const created = taskService.create({ title: 'Old task' });

    const res = await request(app)
      .put(`/tasks/${created.id}`)
      .send({ title: 'Updated task' });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Updated task');
  });

  test('PUT /tasks/:id should return 404 for unknown task', async () => {
    const res = await request(app)
      .put('/tasks/missing-id')
      .send({ title: 'Updated task' });

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Task not found');
  });

  test('DELETE /tasks/:id should delete an existing task', async () => {
    const created = taskService.create({ title: 'Delete me' });

    const res = await request(app).delete(`/tasks/${created.id}`);

    expect(res.statusCode).toBe(204);
  });

  test('DELETE /tasks/:id should return 404 for unknown task', async () => {
    const res = await request(app).delete('/tasks/missing-id');

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Task not found');
  });

  test('PATCH /tasks/:id/complete should mark task as complete', async () => {
    const created = taskService.create({ title: 'Complete me', priority: 'high' });

    const res = await request(app).patch(`/tasks/${created.id}/complete`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('done');
    expect(res.body.priority).toBe('high');
    expect(res.body.completedAt).toBeDefined();
  });

  test('PATCH /tasks/:id/complete should return 404 for unknown task', async () => {
    const res = await request(app).patch('/tasks/missing-id/complete');

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Task not found');
  });

  test('PATCH /tasks/:id/assign should assign task to a user', async () => {
    const created = taskService.create({ title: 'Assign me' });

    const res = await request(app)
      .patch(`/tasks/${created.id}/assign`)
      .send({ assignee: 'Alice' });

    expect(res.statusCode).toBe(200);
    expect(res.body.assignee).toBe('Alice');
  });

  test('PATCH /tasks/:id/assign should return 400 for empty assignee', async () => {
    const created = taskService.create({ title: 'Assign me' });

    const res = await request(app)
      .patch(`/tasks/${created.id}/assign`)
      .send({ assignee: '   ' });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('PATCH /tasks/:id/assign should return 404 for unknown task', async () => {
    const res = await request(app)
      .patch('/tasks/missing-id/assign')
      .send({ assignee: 'Alice' });

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Task not found');
  });
});