require('dotenv').config();
const request = require('supertest');
const app = require('../app');
const sequelize = require('../config/db');
const User = require('../models/User');
const Service = require('../models/Service');
const Availability = require('../models/Availability');

jest.setTimeout(30000)

const password = 'password123';
const stamp = Date.now();
let provider, customer1, customer2, service;

async function makeUser(role, label) {
  const email = `${label}${stamp}@test.com`;
  await request(app).post('/auth/register').send({ name: `${label} user`, email, password });
  await User.update({ role }, { where: { email } });
  const login = await request(app).post('/auth/login').send({ email, password });
  const user = await User.findOne({ where: { email } });
  return { id: user.id, token: login.body.token };
}

function futureMonday(hour) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 7);
  while (d.getUTCDay() !== 1) d.setUTCDate(d.getUTCDate() + 1);
  d.setUTCHours(hour, 0, 0, 0);
  return d.toISOString();
}

beforeAll(async () => {
  provider = await makeUser('provider', 'stylist');
  customer1 = await makeUser('customer', 'custa');
  customer2 = await makeUser('customer', 'custb');
  service = await Service.create({
    name: 'Test cut', durationMinutes: 60, price: 5000, providerId: provider.id,
  });
  await Availability.create({
    providerId: provider.id, dayOfWeek: 1, startTime: '09:00', endTime: '17:00',
  });
});

afterAll(async () => {
  await sequelize.close();
});

test('registers a user and logs in', async () => {
  const email = `login${stamp}@test.com`;
  const reg = await request(app).post('/auth/register')
    .send({ name: 'Login User', email, password });
  expect(reg.status).toBe(201);

  const login = await request(app).post('/auth/login').send({ email, password });
  expect(login.status).toBe(200);
  expect(login.body.token).toBeDefined();
});

test('rejects a booking in the past', async () => {
  const res = await request(app).post('/bookings')
    .set('Authorization', `Bearer ${customer1.token}`)
    .send({ serviceId: service.id, startAt: '2020-01-06T10:00:00Z' });
  expect(res.status).toBe(400);
});

test('two simultaneous bookings for the same slot: only one succeeds', async () => {
  const startAt = futureMonday(10);
  const [a, b] = await Promise.all([
    request(app).post('/bookings')
      .set('Authorization', `Bearer ${customer1.token}`)
      .send({ serviceId: service.id, startAt }),
    request(app).post('/bookings')
      .set('Authorization', `Bearer ${customer2.token}`)
      .send({ serviceId: service.id, startAt }),
  ]);

  expect([a.status, b.status].sort()).toEqual([201, 409]);
});