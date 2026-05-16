# PayFlow

PayFlow is a fake Buy Now Pay Later payments platform simulator. It is intentionally small, local-first, and designed for practising Node.js, TypeScript, NestJS, React, REST APIs, event-driven architecture, AWS-style EventBridge/SQS patterns, Terraform, Docker, Kubernetes, and automated testing.

No real payment providers or AWS credentials are required for the first version.

## Architecture

```txt
payflow/
  apps/
    api/          NestJS REST API and local event handlers
    web/          React dashboard
  packages/
    shared/       Shared TypeScript domain types
  infra/
    terraform/    AWS placeholder resources
    k8s/          Kubernetes manifests
```

The API uses an in-memory repository today, behind a `PaymentsRepository` interface so it can be swapped for Postgres later.

The event flow is local but AWS-shaped:

1. Merchant submits `POST /payments`.
2. Payment is created as `PENDING`.
3. `PaymentRequested` is published to the local event bus.
4. Risk handler evaluates the payment.
5. Risk handler emits `RiskApproved` or `RiskRejected`.
6. Payment status becomes `APPROVED` or `REJECTED`.
7. Approved payments generate an instalment schedule and emit `InstalmentScheduleCreated`.

Future EventBridge/SQS adapters can implement the same `EventBus` contract used by the local bus.

## Run Locally

Install dependencies:

```bash
npm install
```

Use Node.js 20.5+ and npm 10+ so npm workspaces are supported.

Start the API:

```bash
npm run dev:api
```

Start the web app in another terminal:

```bash
npm run dev:web
```

Open the dashboard at `http://localhost:5173`. The API runs on `http://localhost:3000`.

## Run With Docker

```bash
docker compose up --build
```

Then open `http://localhost:5173`.

## Tests

Run every workspace test:

```bash
npm test
```

Backend tests include risk scoring, instalment schedule generation, payment service flow, and API e2e coverage.

Frontend tests cover the create payment form and payment list rendering.

## API Examples

Health:

```bash
curl http://localhost:3000/health
```

Create an approved payment:

```bash
curl -X POST http://localhost:3000/payments \
  -H "Content-Type: application/json" \
  -d '{"customerId":"cust-100","merchantId":"merchant-1","amount":400,"currency":"GBP","instalments":4}'
```

Create a rejected payment:

```bash
curl -X POST http://localhost:3000/payments \
  -H "Content-Type: application/json" \
  -d '{"customerId":"unknown","merchantId":"merchant-1","amount":1800,"currency":"GBP","instalments":8}'
```

List payments:

```bash
curl http://localhost:3000/payments
```

Fetch one payment:

```bash
curl http://localhost:3000/payments/<payment-id>
```

## Infrastructure Placeholders

`infra/terraform` contains minimal AWS resources for an EventBridge bus, SQS queue, and IAM role placeholder. They are examples for the next step and are not required for local development.

`infra/k8s` contains basic deployments and services for the API and web containers.

## Future Improvements

- Replace the in-memory repository with Postgres and migrations.
- Add validation pipes and DTO classes for richer API errors.
- Add an EventBridge publisher and SQS consumer adapter behind the existing event bus interface.
- Split risk evaluation into a separate worker service.
- Add authentication for merchant users.
- Add OpenAPI docs.
- Add CI with lint, test, build, and container checks.
