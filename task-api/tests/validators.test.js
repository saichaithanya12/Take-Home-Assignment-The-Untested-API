const {
  validateCreateTask,
  validateUpdateTask,
  validateAssignTask,
} = require('../src/utils/validators');

describe('validators', () => {
  describe('validateCreateTask', () => {
    test('should return null for valid create body', () => {
      const result = validateCreateTask({
        title: 'Test task',
        status: 'todo',
        priority: 'medium',
        dueDate: '2026-12-31T00:00:00.000Z',
      });

      expect(result).toBeNull();
    });

    test('should reject missing title', () => {
      const result = validateCreateTask({});
      expect(result).toBe('title is required and must be a non-empty string');
    });

    test('should reject empty title', () => {
      const result = validateCreateTask({ title: '   ' });
      expect(result).toBe('title is required and must be a non-empty string');
    });

    test('should reject invalid status', () => {
      const result = validateCreateTask({
        title: 'Task',
        status: 'invalid_status',
      });

      expect(result).toBe('status must be one of: todo, in_progress, done');
    });

    test('should reject invalid priority', () => {
      const result = validateCreateTask({
        title: 'Task',
        priority: 'urgent',
      });

      expect(result).toBe('priority must be one of: low, medium, high');
    });

    test('should reject invalid dueDate', () => {
      const result = validateCreateTask({
        title: 'Task',
        dueDate: 'not-a-date',
      });

      expect(result).toBe('dueDate must be a valid ISO date string');
    });
  });

  describe('validateUpdateTask', () => {
    test('should return null for valid update body', () => {
      const result = validateUpdateTask({
        title: 'Updated task',
        status: 'done',
        priority: 'high',
        dueDate: '2026-12-31T00:00:00.000Z',
      });

      expect(result).toBeNull();
    });

    test('should reject empty title', () => {
      const result = validateUpdateTask({ title: '' });
      expect(result).toBe('title must be a non-empty string');
    });

    test('should reject invalid status', () => {
      const result = validateUpdateTask({ status: 'bad_status' });
      expect(result).toBe('status must be one of: todo, in_progress, done');
    });

    test('should reject invalid priority', () => {
      const result = validateUpdateTask({ priority: 'super-high' });
      expect(result).toBe('priority must be one of: low, medium, high');
    });

    test('should reject invalid dueDate', () => {
      const result = validateUpdateTask({ dueDate: 'abc' });
      expect(result).toBe('dueDate must be a valid ISO date string');
    });
  });

  describe('validateAssignTask', () => {
    test('should return null for valid assignee', () => {
      const result = validateAssignTask({ assignee: 'Alice' });
      expect(result).toBeNull();
    });

    test('should reject missing assignee', () => {
      const result = validateAssignTask({});
      expect(result).toBe('assignee is required and must be a non-empty string');
    });

    test('should reject empty assignee', () => {
      const result = validateAssignTask({ assignee: '   ' });
      expect(result).toBe('assignee is required and must be a non-empty string');
    });

    test('should reject non-string assignee', () => {
      const result = validateAssignTask({ assignee: 123 });
      expect(result).toBe('assignee is required and must be a non-empty string');
    });
  });
});