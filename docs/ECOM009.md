ECOM-009 — Shopping Cart & User-Owned Nested Data

Type: Backend Feature
Difficulty: Intermediate
Status: To Do
Concept: User-Owned Resources, Nested Documents, Array Operations
Dependency: ECOM-008

Background

Authenticated customers can browse products, but the application does not currently provide a shopping cart.

Each authenticated user should have a cart where products can be added and quantities managed.

User Story

As a customer, I want to add products to my cart and manage their quantities before creating an order.

Cart Model

Each cart belongs to one user.

Conceptual structure:

Cart
├── user
├── items[]
│   ├── product
│   ├── quantity
│   └── price
├── totalPrice
├── createdAt
└── updatedAt

user should reference the authenticated User.

product should reference an existing Product.

A user should have only one active cart.

Required Endpoints
GET    /cart
POST   /cart/items
PATCH  /cart/items/:productId
DELETE /cart/items/:productId
DELETE /cart
Add Product
POST /cart/items

Example request:

{
  "productId": "PRODUCT_ID",
  "quantity": 2
}

The backend must:

Identify authenticated user
        ↓
Validate product exists
        ↓
Find user's cart
        ↓
Create cart if none exists
        ↓
Add product

If the product already exists in the cart, increase its quantity instead of creating a duplicate item.

Example:

Cart before:
Product A × 2


Request:
Product A × 3


Cart after:
Product A × 5
Update Quantity
PATCH /cart/items/:productId

Example:

{
  "quantity": 4
}

This operation should set the cart item's quantity to the requested value.

Quantity must be greater than zero.

Remove Item
DELETE /cart/items/:productId

Remove only the selected product from the authenticated user's cart.

Get Cart
GET /cart

Return the authenticated user's cart and its items.

Product information may be populated where useful.

Clear Cart
DELETE /cart

Remove all items from the authenticated user's cart.

Price

When adding a product, use the product's price from the database.

Do not trust a price supplied by the client.

Conceptually:

Client:
productId + quantity


Database:
product.price


Backend:
price = trusted product price

Calculate:

item subtotal = price × quantity


totalPrice = sum of item subtotals
Authentication & Ownership

All cart endpoints require authentication.

A user must only access and modify their own cart.

The user ID must come from the authenticated request, not from request body data.

JWT
 ↓
request.user.userId
 ↓
Cart.user
Validation

Handle at minimum:

Invalid Product ID     → 400
Product not found      → 404
Invalid quantity       → 400
Unauthenticated request → 401
Acceptance Criteria
Authenticated user can retrieve their cart.
Cart belongs to the authenticated user.
User ID is not accepted from the client.
Product can be added to cart.
Missing cart is created automatically when adding the first item.
Duplicate product increases existing quantity.
Item quantity can be updated.
Individual item can be removed.
Cart can be cleared.
Product price comes from the database.
totalPrice is calculated correctly.
Users cannot access another user's cart.
Existing authentication and authorization continue to work.
Out of Scope

Do not implement:

Checkout
Orders
Stock deduction
Discounts
Coupons
Tax
Shipping
Payment
Guest carts
Cart expiration
Redis carts
Learning Goal

The goal is not another CRUD exercise.

The important concepts are:

Authenticated User
       ↓
User-Owned Resource
       ↓
Cart Document
       ↓
Nested items[]
       ↓
Find / Add / Update / Remove
inside an array

And especially understanding the difference between:

Product collection
→ independent documents


Cart.items[]
→ nested data inside another document

Status after implementation: Ready for Review.