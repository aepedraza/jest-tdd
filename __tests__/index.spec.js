import request from 'supertest';
import app from '../index';

describe('Todos', () => {
  it('should get all todos', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.body.todos).toBeInstanceOf(Array);
  });

  it('should get single job by id', async () => {
    const response = await request(app).get('/todos/1');

    expect(response.statusCode).toBe(200);
    expect(response.body.todo).toEqual(
      expect.objectContaining({
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        completed: expect.any(Boolean),
      })
    );
  });

  it('should throw todo not found error', async () => {
    const response = await request(app).get('/todos/12351364784596');

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe('Todo not found');
  });
});
