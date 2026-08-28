# ECOM-011 — Events & Decoupling

**Status:** To Do  
**Type:** Backend Feature / Learning Ticket  
**Difficulty:** Intermediate  
**Main Concepts:** Events, EventEmitter, Listeners, Decoupling  
**Dependency:** ECOM-010 Orders

---

## 1. Goal

Introduce event-driven communication between application modules.

When an Order is successfully created, the OrderService should emit an event.

Another module should listen to that event and react to it without the OrderService directly calling that module.

The main goal is to understand:

Coupling → Events → Listeners → Decoupling

---

## 2. Learning Objectives

By completing this ticket, we should understand:

- What an Event is
- What an EventEmitter does
- What an Event Listener does
- How modules communicate through events
- How events reduce direct dependencies between services
- Why OrderService should not know about EmailService or NotificationService
- The difference between emitting an event and directly calling another service
- Basic event payload design

---

## 3. Scenario

After an Order is successfully created, we want to react to:

order.created

For this training ticket, create a Notification module that listens for the event.

The Notification module does NOT need to send a real notification.

For now, it can log that it received the event.

Example:

Order created
      ↓
Emit "order.created"
      ↓
EventEmitter
      ↓
Notification Listener
      ↓
Log notification information

---

## 4. Install EventEmitter

Install:

npm install @nestjs/event-emitter

---

## 5. Application Setup

Configure EventEmitter once at the application level.

Use:

EventEmitterModule.forRoot()

The EventEmitter infrastructure should be initialized in the root application module.

Conceptually:

AppModule
   ↓
EventEmitterModule.forRoot()
   ↓
Event system available
   ↓
Application modules can emit/listen to events

Do NOT initialize EventEmitterModule separately for every feature module.

---

## 6. Event Name

Use the following event:

order.created

Keep event names descriptive and based on something that already happened.

Examples:

order.created
user.registered
payment.completed

For this ticket, only implement:

order.created

---

## 7. Event Payload

When an Order is successfully created, emit useful information about the created order.

Example conceptual payload:

{
  orderId,
  userId,
  totalPrice
}

The listener should receive this payload.

Do NOT send the entire HTTP request object.

The event should contain only the information required by its consumers.

---

## 8. OrderService Responsibility

OrderService is responsible for:

1. Creating the Order
2. Completing the Order transaction
3. Emitting order.created after successful completion

Conceptual flow:

Create Order
      ↓
Clear Cart
      ↓
Commit Transaction
      ↓
Emit "order.created"

IMPORTANT:

Do NOT emit order.created before the transaction successfully commits.

Incorrect:

Create Order
      ↓
Emit order.created
      ↓
Clear Cart fails
      ↓
Rollback

The listener could react to an Order that does not actually exist.

Correct:

Create Order
      ↓
Clear Cart
      ↓
Commit
      ↓
Emit order.created

The event represents something that has successfully happened.

---

## 9. OrderService Must Be Decoupled

OrderService must NOT directly call NotificationService.

Do NOT implement:

OrderService
   ↓
notificationService.sendNotification()

Instead:

OrderService
   ↓
emit("order.created")
   ↓
EventEmitter
   ↓
Notification Listener

OrderService should know that an Order was created.

OrderService should NOT know who reacts to that event.

---

## 10. Notification Module

Create a new feature module:

NotificationModule

Suggested structure:

src/
├── order/
│   ├── order.module.ts
│   ├── order.controller.ts
│   └── order.service.ts
│
└── notification/
    ├── notification.module.ts
    └── notification.listener.ts

The listener should be registered as a provider inside NotificationModule.

Do NOT import NotificationService/Listener into OrderModule.

The EventEmitter acts as the communication mechanism between them.

---

## 11. Event Listener

Create a listener for:

order.created

Conceptually:

@OnEvent('order.created')
handleOrderCreated(event) {
   // react to event
}

For this ticket, the listener can log:

- orderId
- userId
- totalPrice

Example expected behavior:

Order Created Event Received

Order ID: ...
User ID: ...
Total Price: ...

No real email, SMS, push notification, or external API is required.

---

## 12. Expected Architecture

Before Events:

OrderService
     ↓
NotificationService

Direct dependency.

OrderService knows NotificationService.

After Events:

OrderService
     ↓
order.created
     ↓
EventEmitter
     ↓
NotificationListener

No direct dependency between OrderService and NotificationListener.

---

## 13. Multiple Listeners Concept

The same event can have multiple independent listeners.

Conceptually:

                    order.created
                         ↓
                    EventEmitter
                         ↓
             ┌───────────┼───────────┐
             ↓           ↓           ↓
       Notification    Logging    Analytics
         Listener      Listener     Listener

OrderService does not need to change when a new listener is added.

For this ticket:

Implement only the Notification listener.

Multiple listeners are shown only to understand the architecture.

---

## 14. Event Payload Type

Create a simple type/interface for the event payload.

Suggested structure:

src/order/events/order-created.event.ts

Conceptually:

OrderCreatedEvent
├── orderId
├── userId
└── totalPrice

Use this type when emitting and receiving the event.

The goal is to avoid passing an unstructured `any` payload between modules.

---

## 15. Error Behavior

The Order creation transaction must remain the main business operation.

The event should only be emitted after the transaction commits successfully.

If Order creation fails:

Order Transaction
      ↓
Rollback
      ↓
NO order.created event

If Order creation succeeds:

Order Transaction
      ↓
Commit
      ↓
order.created emitted

---

## 16. Security

Do not include sensitive information in event payloads unless required.

For this ticket, the payload should contain only:

- orderId
- userId
- totalPrice

Do NOT include:

- JWT
- Password
- Request headers
- Entire request object

---

## 17. Out of Scope

Do NOT implement:

- Real email sending
- SMS
- Push notifications
- WebSockets
- Message queues
- Redis
- BullMQ
- Workers
- Background jobs
- Kafka
- RabbitMQ
- Event persistence
- Retry logic
- Dead-letter queues
- Distributed events
- Microservices

These belong to later concepts.

---

## 18. Acceptance Criteria

- @nestjs/event-emitter is installed
- EventEmitterModule is initialized once
- NotificationModule exists
- Notification listener exists
- Notification listener is registered as a provider
- OrderCreatedEvent payload type exists
- OrderService injects EventEmitter2
- Successful Order creation emits `order.created`
- Event is emitted only after transaction commit
- Event contains orderId
- Event contains userId
- Event contains totalPrice
- Notification listener receives `order.created`
- Listener can access the event payload
- Listener logs the received event
- OrderModule does NOT depend directly on NotificationService
- Failed Order transaction does NOT emit `order.created`

---

## 19. Expected Final Flow

HTTP Request
      ↓
POST /order
      ↓
JwtGuard
      ↓
OrderService
      ↓
Start Transaction
      ↓
Create Order
      ↓
Clear Cart
      ↓
Commit Transaction
      ↓
Emit "order.created"
      ↓
Return Order

Meanwhile:

"order.created"
      ↓
EventEmitter
      ↓
NotificationListener
      ↓
Handle Event

---

## 20. Definition of Done

ECOM-011 is complete when:

1. An Order can still be created normally.
2. The Order transaction commits successfully.
3. `order.created` is emitted after commit.
4. NotificationListener receives the event.
5. The event payload contains the expected data.
6. OrderService does not directly call NotificationService.
7. Failed Orders do not emit the event.
8. The implementation demonstrates understanding of:
   - Event
   - EventEmitter
   - Listener
   - Event Payload
   - Coupling
   - Decoupling

---

## Learning Rule

The purpose of this ticket is NOT to build a production notification system.

The purpose is to understand:

Business Action
      ↓
Emit Event
      ↓
Event Bus
      ↓
Independent Listener

Focus on the communication pattern and decoupling.

Do not add queues, workers, Redis, email providers, or external services.