import request from 'supertest';
import { app } from '../src/app';

describe('Backend setup smoke tests', () => {
  it('responds with 200 and JSON payload on GET /api/live', async () => {
    const response = await request(app).get('/api/live');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/application\/json/);
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.body).toEqual({
      success: true,
      data: {
        status: 'ok',
        service: 'event-ticket-booking-api',
      },
    });
  });

  it('returns consistent 404 JSON error structure for unknown routes', async () => {
    const response = await request(app).get('/api/non-existent-route');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      error: {
        code: 'ROUTE_NOT_FOUND',
        message: 'Route GET /api/non-existent-route not found',
      },
    });
  });

  it('returns consistent 400 JSON error structure for malformed JSON payloads', async () => {
    const response = await request(app)
      .post('/api/live')
      .set('Content-Type', 'application/json')
      .send('{"invalid": json}');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body',
      },
    });
  });
});
