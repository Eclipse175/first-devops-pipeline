const request = require('supertest');
const app = require('./app');

test('homepage says Hello World', async () => {
  const response = await request(app).get('/');
  expect(response.text).toBe('Hello World!');
});

test('health check returns OK', async () => {
  const response = await request(app).get('/health');
  expect(response.text).toBe('OK');
});