# Lab 04: OpenAPI 3.0 (YAML) Contract Design & Swagger UI

**Student:** Aung Thu (b671103017)
**Course:** 66-131217 Back-End Software Development

## Overview
- Designed the OpenAPI 3.0 specification in `openapi.yaml`.
- Implemented modular Express.js + TypeScript routes for Customers, Products, and Orders with domain types (`src/types/domain.types.ts`).
- Integrated Swagger UI using `swagger-ui-express` and `yamljs`.

## Running Locally
    npm install
    npx tsx watch src/index.ts

- **API Base URL:** http://localhost:3000
- **Swagger UI:** http://localhost:3000/api-docs

## Test Cases & Screenshots
Screenshots for `TC-01` through `TC-08` are available in the `screenshots/` directory, covering Swagger UI rendering, CRUD operations, query filtering, validation errors (400), and not-found handling (404).
