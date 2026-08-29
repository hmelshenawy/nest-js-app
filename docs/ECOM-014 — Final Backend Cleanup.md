# ECOM-014 — Final Backend Cleanup

## Status
TODO

## Goal

Finalize the ecommerce backend by applying basic production-ready practices.

This ticket does not add a new business feature.

The goal is to review and improve:

- Configuration
- Security
- Testing
- Project structure
- Final cleanup

---

## Learning Objectives

By completing this ticket, you should understand:

- How to manage application configuration using environment variables
- Why secrets should not be hardcoded
- Basic backend security practices
- The difference between unit tests and e2e tests
- How to organize a NestJS project before considering it complete
- What production-ready means at a basic backend level

---

# Part 1 — Configuration

Review application configuration and move important values to environment variables.

Examples:

- PORT
- DB_URI
- JWT_SECRET
- Redis host
- Redis port

Use NestJS:

- ConfigModule
- ConfigService

Example:

```ts
const port = configService.get<number>('PORT') ?? 3000;