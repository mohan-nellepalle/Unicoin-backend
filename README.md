# Unicoin Backend

Production-style backend for Unicoin loyalty flows derived from provided UI screens.

## Stack

- Node.js + Express + TypeScript
- MongoDB + Mongoose
- Zod validation
- JWT auth + RBAC
- Winston logging
- Helmet + CORS + rate-limit + HPP

## Project Structure

- `src/config` - env/db/logger
- `src/common` - utilities, errors, shared types
- `src/middlewares` - auth, validation, error handling
- `src/modules/*` - feature modules (auth, stores, payments, points, customers, offers, settings)
- `src/routes` - API route registration

## Setup

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:
   - `npm install`
3. Run in dev:
   - `npm run dev`
4. Build and run:
   - `npm run build`
   - `npm start`

## API Base

- Base URL: `/api/v1`
- Health: `GET /api/v1/health`

## Key Endpoints

### Auth

- `POST /auth/otp/request`
- `POST /auth/otp/verify`
- `POST /auth/refresh`
- `GET /auth/me`
- `POST /auth/profile/complete`
- `POST /auth/logout`

### Merchant

- `POST /stores/onboard/step1`
- `POST /stores/onboard/step2`
- `GET /stores/me`
- `PATCH /stores/me`
- `GET /merchant/dashboard`
- `POST /sales`
- `POST /payments/request`
- `POST /payments/scan/initiate`
- `POST /payments/:id/confirm`
- `GET /payments/:id/receipt`
- `GET /customers`
- `GET /customers/:customerId`
- `GET /customers/:customerId/history`
- `POST /customers/:customerId/message`
- `GET /settings`
- `PATCH /settings/notifications`
- `PATCH /settings/payment/upi`
- `PATCH /settings/payment/gateway`
- `POST /settings/payment/qr`

### Customer

- `GET /customer/home`
- `GET /customer/points/summary`
- `GET /customer/activity`
- `GET /customer/stores/:storeId`
- `GET /stores/nearby?lat=..&lng=..&radiusMeters=..`
- `GET /offers`
- `GET /notifications`

### Campaign

- `GET /campaigns` (coming-soon placeholder)

## Response Contract

Success:

```json
{ "success": true, "data": {}, "meta": {} }
```

Error:

```json
{ "success": false, "error": { "code": "ERROR_CODE", "message": "Readable message", "details": {} } }
```
