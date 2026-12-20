# Salon Booking System API

A REST API for a salon. Stylists publish their working hours and customers
book free times. Built with Node.js, Express, PostgreSQL and Sequelize.

## Setup
1. Clone the repo and run `npm install`
2. Copy `.env.example` to `.env` and fill in the values
3. Create an empty PostgreSQL database with the name from `.env`
4. Run the migrations: `npx sequelize-cli db:migrate`
5. Start the server: `npm run dev` (or `npm start`)
6. Run the tests: `npm test`

## Environment variables
DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, PORT, JWT_SECRET
(In production, DATABASE_URL replaces the DB_* values.)

## Assumptions
- All times are stored and handled in UTC. Lagos is UTC+1, so a 09:00
  Lagos shift is entered as 08:00.
- dayOfWeek: 1 = Monday ... 7 = Sunday
- Availability is set one day at a time: PUT with dayOfWeek, startTime, endTime.
- Register always creates a customer. Admins and providers are created by
  changing the role in the database.

## Endpoints
| Method | Path | Who can call it |
|---|---|---|
| POST | /auth/register | Anyone |
| POST | /auth/login | Anyone |
| GET | /services | Logged-in user |
| POST | /services | Admin, provider |
| PATCH | /services/:id | Admin, owning provider |
| DELETE | /services/:id | Admin, owning provider |
| PUT | /providers/:id/availability | Admin, that provider |
| GET | /providers/:id/slots?date=YYYY-MM-DD | Logged-in user |
| POST | /bookings | Customer |
| GET | /bookings | Customer (own), provider (own), admin (all) |
| GET | /bookings/:id | Owner, assigned provider, admin |
| PATCH | /bookings/:id/status | Assigned provider, admin |
| DELETE | /bookings/:id | Owning customer, admin (cancel) |

## Double booking
Creating a booking runs inside one database transaction. It locks the
stylist's row, checks for overlapping bookings, then saves. If two requests
arrive at the same moment, the second waits and then receives 409 Conflict.
A Jest test sends two simultaneous requests and expects one 201 and one 409.

## Postman
The collection is in `postman/collection.json`.

## Live API
[paste your Render URL here after deploying]