ECOM-008 — Role-Based Authorization

Type: Backend Feature
Difficulty: Intermediate
Status: To Do
Concept: Authorization, Roles, Route Metadata
Dependency: ECOM-007 — JWT Authentication

Background

The application can authenticate users using JWT and identify them through request.user.

The system now needs to control what authenticated users are allowed to do based on their role.

Roles

Support three roles:

CUSTOMER
MERCHANT
ADMIN

Every user must have a role.

New registered users should default to:

CUSTOMER
Access Rules
Action	CUSTOMER	MERCHANT	ADMIN
View products	✅	✅	✅
View categories	✅	✅	✅
Create product	❌	✅	✅
Update product	❌	Own only	✅
Delete product	❌	Own only	✅
Create category	❌	❌	✅
Create subcategory	❌	❌	✅
Create brand	❌	❌	✅
JWT

After successful login, the JWT should contain the user's role in addition to their identity.

Conceptual payload:

sub
email
role

After JWT authentication, the authenticated user information available to the application should also contain the role.

Role Authorization

Protected operations must verify both:

User is authenticated
        ↓
User has an allowed role

Examples:

POST /products
→ MERCHANT ✅
→ ADMIN ✅
→ CUSTOMER ❌
POST /categories
→ ADMIN ✅
→ MERCHANT ❌
→ CUSTOMER ❌

Authenticated users without the required role should receive:

403 Forbidden

Unauthenticated users should continue to receive:

401 Unauthorized
Merchant Product Ownership

Products created by a Merchant must be associated with that Merchant.

A Merchant may update or delete their own products only.

Example:

Merchant A → Product A


Merchant A → update Product A ✅
Merchant B → update Product A ❌
Admin      → update Product A ✅

An ownership violation should return an appropriate authorization error.

Technical Requirement

Implement reusable role-based authorization rather than manually checking roles separately inside every controller method.

The authorization mechanism should support routes that allow one or multiple roles.

Example conceptually:

Route
→ allowed roles: MERCHANT, ADMIN
Acceptance Criteria
Users have a role.
New users default to CUSTOMER.
Role is available after JWT authentication.
Role-protected routes require authentication.
Customer cannot create products.
Merchant can create products.
Admin can create products.
Only Admin can create categories, subcategories, and brands.
Merchant-created products store ownership information.
Merchant cannot update another Merchant's product.
Merchant cannot delete another Merchant's product.
Admin can manage Merchant products.
Unauthorized authentication → 401.
Insufficient role/ownership → 403.
Existing authentication continues to work.
Out of Scope

Do not implement:

Permissions system
Dynamic roles
Database role management
Multiple roles per user
Seller approval workflow
Merchant stores
Refresh tokens
Admin dashboard
Learning Goal
Authentication
"Who are you?"
      ↓
JWT Guard
      ↓
Authorization
"What are you allowed to do?"
      ↓
Roles Guard
      ↓
Resource Ownership
"Does this resource belong to you?"

Status after implementation: Ready for Review.