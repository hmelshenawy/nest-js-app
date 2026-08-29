# ECOM-012 — Background Jobs, Queues & Workers

**Status:** To Do  
**Type:** Backend Feature / Learning Ticket  
**Difficulty:** Intermediate  
**Main Concepts:** Queue, Job, Worker, Background Processing, Async Work  
**Dependencies:** ECOM-010 Orders, ECOM-011 Events

---

## 1. Goal

Introduce background job processing into the ecommerce backend.

When an Order is successfully created, the application should add a notification job to a queue.

A separate Worker should receive and process that job.

The main goal is to understand:

Request → Event → Queue → Job → Worker

This ticket is NOT about building a production notification system.

---

## 2. Learning Objectives

By completing this ticket, we should understand:

- What a Queue is
- What a Job is
- What a Worker is
- Why background processing is useful
- Producer vs Consumer
- How to add a Job to a Queue
- How a Worker receives a Job
- Why slow work should sometimes run outside the request flow
- The basic difference between EventEmitter and a Queue
- Basic retry concepts

---

## 3. Scenario

We already have:

Order Created
      ↓
Emit "order-created"
      ↓
Notification Listener

Currently, the listener handles the notification directly.

Change the flow to:

Order Created
      ↓
Emit "order-created"
      ↓
Notification Listener
      ↓
Add Notification Job
      ↓
Queue
      ↓
Worker
      ↓
Process Notification

The notification can still be simulated using console.log().

No real email/SMS provider is required.

---

## 4. Technology

Use:

- BullMQ
- Redis
- NestJS BullMQ integration

Install:

npm install @nestjs/bullmq bullmq ioredis

Redis must be running for the queue to work.

---

## 5. Architecture

Expected architecture:

HTTP Request
      ↓
OrderController
      ↓
OrderService
      ↓
Create Order
      ↓
Commit Transaction
      ↓
Emit "order-created"
      ↓
Notification Listener
      ↓
Add Job
      ↓
Notification Queue
      ↓
Notification Worker
      ↓
Process Job

---

## 6. Important Roles

### Producer

A Producer creates a Job and adds it to the Queue.

Conceptually:

Producer
   ↓
queue.add(...)
   ↓
Queue

In this ticket, the Notification Listener acts as the producer.

---

### Queue

The Queue stores Jobs waiting to be processed.

Conceptually:

Queue

Job 1
Job 2
Job 3
Job 4

Workers consume these Jobs.

---

### Job

A Job represents a unit of work.

Example:

{
  "name": "send-order-notification",
  "data": {
    "orderId": "...",
    "userId": "...",
    "totalPrice": 500
  }
}

The Job should contain the data required by the Worker.

---

### Worker

The Worker receives Jobs from the Queue and performs the work.

Conceptually:

Queue
  ↓
Job
  ↓
Worker
  ↓
Execute Work

For this ticket, the Worker should simulate sending a notification.

Example:

Processing notification job...

Notification sent for order: ORDER_ID

---

## 7. Redis

BullMQ uses Redis to manage the Queue and its Jobs.

Conceptually:

NestJS Application
      ↓
BullMQ
      ↓
Redis
      ↓
Queue Data

Redis stores information about:

- Waiting jobs
- Active jobs
- Completed jobs
- Failed jobs

For this ticket, Redis is infrastructure for the Queue.

Do NOT build Redis functionality manually.

---

## 8. BullMQ Root Configuration

Configure BullMQ at application level.

Conceptually:

BullModule.forRoot({
  connection: {
    host: ...,
    port: ...
  }
})

Use environment/config values for Redis connection information.

Do NOT hardcode production credentials.

---

## 9. Notification Queue

Create a queue named:

notification

The Notification module should register this Queue.

Conceptually:

BullModule.registerQueue({
  name: 'notification'
})

The Queue belongs to the Notification feature.

---

## 10. Notification Listener

The existing:

order-created

listener should NOT perform the notification directly anymore.

Old:

@OnEvent("order-created")
handleOrderCreated(event) {

    console.log("Notification sent")

}

New conceptual behavior:

@OnEvent("order-created")
handleOrderCreated(event) {

    add Job to Notification Queue

}

The listener now acts as a bridge:

Event
  ↓
Listener
  ↓
Queue

---

## 11. Adding a Job

Inject the Notification Queue into the producer/listener.

Conceptually:

@InjectQueue('notification')
notificationQueue

Then add a Job:

notificationQueue.add(
  'send-order-notification',
  eventData
)

The first value represents the Job type/name.

The second value represents the Job data.

---

## 12. Job Payload

Use the existing OrderCreatedEvent data.

The Job should contain:

- orderId
- userId
- totalPrice

Example:

{
  "orderId": "...",
  "userId": "...",
  "totalPrice": 2559
}

Do NOT include:

- JWT
- HTTP Request
- Headers
- Mongoose documents
- Session
- Sensitive information

Keep Job payloads small and explicit.

---

## 13. Notification Worker

Create a Worker/Processor for the Notification Queue.

Suggested structure:

src/
└── notification/
    ├── notification.module.ts
    ├── notification.listener.ts
    └── notification.processor.ts

The Processor listens to the Notification Queue.

Conceptually:

@Processor('notification')

NotificationProcessor

The processor receives Jobs and performs the work.

---

## 14. Processing Jobs

The Worker should inspect the Job.

Conceptually:

process(job)

Job contains:

job.name
job.data

For:

send-order-notification

simulate the work using console.log().

Expected output:

Processing Job: send-order-notification

Order: ...
User: ...
Total: ...

Notification sent successfully.

---

## 15. Request vs Background Work

Without Queue:

POST /order
     ↓
Create Order
     ↓
Notification Work
     ↓
Response

The request may depend on notification work.

With Queue:

POST /order
     ↓
Create Order
     ↓
Add Job
     ↓
Response

Meanwhile:

Queue
 ↓
Worker
 ↓
Notification Work

The business request does not need to perform the slow secondary work directly.

---

## 16. Event vs Queue

Understand the conceptual difference.

### EventEmitter

Used to announce:

"Something happened."

Example:

order-created

Listeners can react to it.

EventEmitter is useful for application decoupling.

---

### Queue

Used to say:

"This work needs to be processed."

Example:

send-order-notification

The Job waits in the Queue until a Worker processes it.

Queue systems are useful for:

- Background processing
- Retry
- Failure handling
- Work distribution
- Slow tasks

---

## 17. Combined Flow

In this ticket we intentionally use both:

OrderService
      ↓
"order-created"
      ↓
EventEmitter
      ↓
NotificationListener
      ↓
"send-order-notification"
      ↓
Queue
      ↓
Worker

Meaning:

Event:

"An Order was created."

Job:

"Send the notification for that Order."

---

## 18. Failure Concept

If the Worker fails while processing the Job:

Order creation should NOT be rolled back.

Why?

The Order transaction has already successfully completed.

Conceptually:

Order Created ✅
      ↓
Job Added
      ↓
Worker ❌

The Order remains valid.

The notification Job can fail independently.

This separation is one of the reasons background jobs are useful.

---

## 19. Basic Retry

Configure a small retry policy for the notification Job.

Example concept:

attempts: 3

Meaning:

Attempt 1 ❌
      ↓
Attempt 2 ❌
      ↓
Attempt 3 ✅

Do not build advanced retry strategies.

The purpose is only to understand that Queue Jobs can be retried after failure.

---

## 20. Suggested Structure

src/
├── order/
│   ├── events/
│   │   └── order-created.event.ts
│   └── ...
│
└── notification/
    ├── notification.module.ts
    ├── notification.listener.ts
    └── notification.processor.ts

Responsibilities:

OrderService
    → emits business event

NotificationListener
    → receives event
    → creates Job

Notification Queue
    → stores Job

NotificationProcessor
    → processes Job

---

## 21. Out of Scope

Do NOT implement:

- Real email sending
- SMS
- Push notifications
- Kafka
- RabbitMQ
- Microservices
- Multiple queues
- Queue dashboards
- Complex scheduling
- Cron jobs
- Dead-letter queues
- Advanced retry strategies
- Job priorities
- Rate limiting
- Distributed workers

These are not required to understand the core concept.

---

## 22. Acceptance Criteria

- Redis is running
- BullMQ dependencies are installed
- BullMQ connects to Redis
- Notification Queue exists
- Notification Listener receives `order-created`
- Listener adds a Job to Notification Queue
- Job name is `send-order-notification`
- Job contains orderId
- Job contains userId
- Job contains totalPrice
- Notification Processor exists
- Processor listens to Notification Queue
- Worker receives the Job
- Worker logs the Job data
- Notification processing happens outside OrderService
- OrderService does not know about Notification Queue
- OrderService does not know about Notification Worker
- Failed notification processing does not rollback the Order
- Basic retry is configured
- Successful Jobs can complete

---

## 23. Expected Final Flow

User
 ↓
POST /order
 ↓
OrderService
 ↓
Transaction
 ↓
Create Order
 ↓
Clear Cart
 ↓
Commit
 ↓
Emit "order-created"
 ↓
Return Order


Background Flow:

order-created
 ↓
NotificationListener
 ↓
Create Job
 ↓
Notification Queue
 ↓
Redis
 ↓
Notification Worker
 ↓
Process Job
 ↓
Notification Completed

---

## 24. Definition of Done

ECOM-012 is complete when:

1. Order creation still works normally.
2. Successful Order creation emits `order-created`.
3. NotificationListener receives the event.
4. Listener creates a background Job.
5. Job is stored in the Notification Queue.
6. NotificationProcessor receives the Job.
7. Worker processes the Job successfully.
8. Job data is available inside the Worker.
9. Failed Worker execution does not affect the created Order.
10. Basic retry behavior is understood.
11. The implementation demonstrates understanding of:
    - Producer
    - Queue
    - Job
    - Worker
    - Redis
    - Background Processing
    - Retry
    - Event vs Queue

---

## Learning Rule

The purpose of this ticket is NOT to build a production notification platform.

The purpose is to understand:

Event
  ↓
Producer
  ↓
Queue
  ↓
Job
  ↓
Worker
  ↓
Background Work

Do not add unrelated infrastructure or ecommerce features.