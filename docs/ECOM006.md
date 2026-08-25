# ECOM-007 — JWT Authentication Guard & Protected Profile

**Type:** Backend Feature
**Priority:** High
**Difficulty:** Intermediate
**Status:** To Do
**Related Epic:** Authentication & Security
**Dependency:** ECOM-006 — User Authentication

## Background

The application can currently register users, validate login credentials, and issue JWT access tokens.

The API does not yet use those tokens to protect endpoints or identify the authenticated user.

This ticket introduces JWT-based request authentication.

## User Story

As an authenticated user, I want to access protected endpoints using my access token so that the backend can identify me and reject unauthenticated requests.

## Protected Endpoint

Add a protected endpoint:

```http
GET /auth/profile
```

This endpoint must only be accessible when the request contains a valid JWT access token.

## Authentication Header

Clients should send the access token using the standard Authorization header:

```http
Authorization: Bearer ACCESS_TOKEN
```

The backend must extract and verify the token before allowing access to the protected endpoint.

## Expected Behaviour

### Valid Token

A request containing a valid, non-expired JWT should be allowed.

Example:

```http
GET /auth/profile
Authorization: Bearer eyJhbGciOi...
```

The endpoint should return information identifying the authenticated user.

Example response:

```json
{
  "userId": "USER_ID",
  "email": "haitham@example.com"
}
```

Do not return sensitive information such as:

```text
password
passwordHash
JWT secret
```

### Missing Token

A request without an Authorization token must be rejected.

Expected result:

```text
401 Unauthorized
```

### Invalid Token

A malformed, modified, or incorrectly signed token must be rejected.

Expected result:

```text
401 Unauthorized
```

### Expired Token

An expired JWT must not be accepted.

Expected result:

```text
401 Unauthorized
```

## JWT Payload

Use the payload already produced by ECOM-006.

The access token should contain enough information to identify the user.

Current payload:

```text
sub   → User ID
email → User email
```

The protected request flow should make the authenticated identity available to the request handler.

## Technical Requirement

Implement JWT authentication using the standard NestJS Passport authentication pattern.

The solution should include responsibilities equivalent to:

```text
JWT Strategy
Authentication Guard
Protected Route
Authenticated Request User
```

The exact file structure and implementation details are left to the backend developer.

## Authentication Flow

Conceptually:

```text
Client Request
      ↓
Authorization: Bearer JWT
      ↓
Authentication Layer
      ↓
Verify Token
      ↓
Extract Authenticated Identity
      ↓
Protected Controller Handler
```

The protected controller handler should not manually decode or verify the JWT.

## Existing JWT Configuration

Continue using the JWT secret and expiration configuration introduced in ECOM-006.

The JWT secret must remain sourced from application configuration/environment variables.

Do not introduce a second hard-coded JWT secret.

## Acceptance Criteria

* `/auth/profile` is protected.
* A valid access token allows access.
* A missing access token returns `401 Unauthorized`.
* An invalid access token returns `401 Unauthorized`.
* An expired access token returns `401 Unauthorized`.
* The authenticated user's identity is available inside the protected request.
* The profile response includes the authenticated user ID.
* Sensitive authentication data is not returned.
* The controller does not manually verify JWT signatures.
* Existing register and login functionality continues to work.

## Out of Scope

Do not implement the following as part of this ticket:

* Roles
* Permissions
* Admin authorization
* Refresh tokens
* Cookies
* Logout
* Token revocation
* Session storage
* Email verification
* Password reset
* OAuth
* Google login
* Global authentication for all routes

These will be handled in later work items.

## Learning Goal

This ticket introduces the request authentication pipeline:

```text
JWT
 ↓
Strategy
 ↓
Guard
 ↓
request.user
 ↓
Controller
```

The goal is to understand how NestJS authenticates a request after a JWT has already been issued.

## Delivery

Implement the protected endpoint and manually verify all authentication scenarios.

Submit the implementation for code review when complete.

**Status after implementation:** Ready for Review
