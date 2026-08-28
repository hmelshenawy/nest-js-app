# ECOM-010 — Orders & Database Transactions

**Status:** To Do  
**Type:** Backend Feature / Learning Ticket  
**Difficulty:** Intermediate  
**Main Concepts:** Order Snapshot, Multi-Step Business Logic, MongoDB Transactions  
**Dependency:** ECOM-009 Cart

---

## 1. Goal

Implement order creation from the authenticated user's cart.

This ticket is not focused on CRUD.

The main goal is to learn how multiple database operations can be executed safely as one business operation using a MongoDB transaction.

---

## 2. Learning Objectives

By completing this ticket, we should understand:

- Multi-step business logic
- Order snapshots
- MongoDB transactions
- Mongoose sessions
- Commit
- Rollback
- Why related database operations sometimes need to succeed or fail together

---

## 3. User Story

As an authenticated user,

I want to create an order from my current cart,

so that the cart contents are stored permanently as an order and my cart becomes empty.

---

## 4. Order Structure

Create an Order model with the following conceptual structure:

Order
├── user
├── items[]
│   ├── product
│   ├── quantity
│   └── price
├── totalPrice
├── status
├── createdAt
└── updatedAt

Each order belongs to one user.

Each item represents a snapshot of the cart item at the moment the order was created.

---

## 5. Order Status

For this ticket, use:

- PENDING
- CONFIRMED
- SHIPPED
- DELIVERED
- CANCELLED

A newly created order should start with:

PENDING

Do not implement the complete order status lifecycle in this ticket.

---

## 6. Required Endpoint

### Create Order

POST /orders

Authentication:

JwtGuard is required.

No userId should be accepted from the request body.

The authenticated user must be identified using:

request.user.userId

---

## 7. Create Order Flow

The expected business flow is:

HTTP Request
      ↓
JwtGuard
      ↓
JWT Strategy
      ↓
request.user.userId
      ↓
OrdersController
      ↓
OrdersService
      ↓
Find user's cart
      ↓
Validate cart exists
      ↓
Validate cart contains items
      ↓
Start MongoDB session
      ↓
Start transaction
      ↓
Create Order Snapshot
      ↓
Clear Cart
      ↓
Commit Transaction
      ↓
Return created order

If any database operation inside the transaction fails:

Error
 ↓
Abort / Rollback Transaction
 ↓
No partial operation should remain

---

## 8. Order Snapshot

The Order must store its own copy of the important cart data.

Example cart:

{
  "items": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2,
      "price": 100
    }
  ],
  "totalPrice": 200
}

When the order is created, copy these values into the Order.

The Order should NOT depend on the Cart after creation.

Example:

Cart price at checkout:

100

Product price changes later:

150

Existing Order price must remain:

100

The Order represents historical purchase data.

---

## 9. Transaction Requirement

Creating an order requires multiple database operations:

1. Create Order
2. Clear Cart

These operations belong to one business operation.

Without a transaction:

Create Order      SUCCESS
Clear Cart        FAILED

Result:

Order exists
Cart still contains items

This creates inconsistent application state.

The expected transaction behavior is:

START TRANSACTION

Create Order
Clear Cart

If everything succeeds:

COMMIT

If anything fails:

ROLLBACK

The final result must be:

ALL operations succeed

OR

NONE of the operations are persisted.

---

## 10. Mongoose Session

Use a Mongoose session for the transaction.

Conceptually:

Start Session
      ↓
Start Transaction
      ↓
Database Operation 1
      ↓
Database Operation 2
      ↓
Commit

If error:

Abort Transaction

Finally:

End Session

The same session must be used by the database operations participating in the transaction.

---

## 11. Cart Behavior

After successful order creation:

cart.items = []

cart.totalPrice = 0

The Cart document itself should NOT be deleted.

The user continues to have the same reusable Cart.

---

## 12. Validation

Handle at minimum:

### Cart Not Found

Return:

404 Not Found

### Empty Cart

An order cannot be created from an empty cart.

Return:

400 Bad Request

### Unauthenticated Request

Return:

401 Unauthorized

---

## 13. Security Rules

The client must NOT provide:

- userId
- totalPrice
- item prices
- order status

These values must come from trusted backend data.

userId:
JWT

items:
Cart

prices:
Cart snapshot

totalPrice:
Cart

status:
Backend default

---

## 14. Out of Scope

Do NOT implement:

- Stock
- Inventory
- Stock deduction
- Concurrency
- Payments
- Payment gateway
- Shipping
- Tax
- Coupons
- Discounts
- Email
- Queue
- Background jobs
- Order status workflow
- Admin order management

These concepts belong to other learning exercises/tickets.

---

## 15. Acceptance Criteria

- Order schema exists
- Order contains user reference
- Order contains nested items
- Order contains product, quantity, and price snapshot
- Order contains totalPrice
- Order contains status
- Default order status is PENDING
- POST /orders exists
- Endpoint requires JwtGuard
- userId comes from JWT
- User cart is loaded
- Missing cart returns 404
- Empty cart returns 400
- Order is created from cart data
- Cart items are cleared after successful order creation
- Cart totalPrice becomes 0
- Cart document remains available
- Order creation and cart clearing run inside one transaction
- Successful operation commits the transaction
- Failed operation rolls back the transaction
- Session is properly ended
- Created Order remains independent from future Cart/Product changes

---

## 16. Expected Final Flow

User
 ↓
JWT
 ↓
POST /orders
 ↓
Find Cart
 ↓
Validate Cart
 ↓
Start Session
 ↓
Start Transaction
 ↓
Create Order Snapshot
 ↓
Clear Cart
 ↓
Commit
 ↓
End Session
 ↓
Return Order

Failure:

Start Transaction
 ↓
Create Order
 ↓
Clear Cart ❌
 ↓
Abort Transaction
 ↓
End Session
 ↓
Error Response

---

## 17. Definition of Done

ECOM-010 is complete when:

1. An authenticated user can create an Order from their Cart.
2. The Order stores a snapshot of the Cart.
3. The Cart is cleared after successful Order creation.
4. Order creation and Cart clearing are atomic.
5. Failure during the transaction does not leave partial database changes.
6. The implementation demonstrates understanding of:
   - Snapshot
   - Session
   - Transaction
   - Commit
   - Rollback
   - Multi-step business logic

---

## Learning Rule

The purpose of this ticket is NOT to build a production-complete ecommerce order system.

The purpose is to understand:

Cart → Order Snapshot → Transaction → Commit / Rollback

Do not add unrelated ecommerce features.