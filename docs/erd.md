## Data model

```mermaid
erDiagram
    AREA ||--o{ CUSTOMER : "has"
    AREA ||--o{ SHIPMENT : "is destination of"
    CUSTOMER ||--o{ SHIPMENT : "sends"
    SHIPMENT ||--|{ STATUS_HISTORY : "logs"
    SHIPMENT ||--o{ PAYMENT : "receives"

    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        datetime createdAt
    }

    AREA {
        int id PK
        string name UK
        string city
        decimal deliveryFee "10,2 EGP"
        boolean isActive "default true"
        datetime createdAt
    }

    CUSTOMER {
        int id PK
        string name
        string phone UK "Egyptian mobile"
        string email "optional"
        string address
        int areaId FK
        datetime createdAt
        datetime updatedAt
    }

    SHIPMENT {
        int id PK
        int number UK "autoincrement, shown as SL-000228"
        int customerId FK
        int areaId FK "snapshot of destination"
        string description
        decimal weightKg "6,2"
        decimal price "10,2 EGP, snapshot"
        ShipmentStatus status "default PENDING"
        datetime createdAt
        datetime updatedAt
    }

    STATUS_HISTORY {
        int id PK
        int shipmentId FK
        ShipmentStatus status
        string reason "optional, for cancel"
        datetime changedAt
    }

    PAYMENT {
        int id PK
        int shipmentId FK
        decimal amount "10,2 EGP"
        PaymentMethod method
        datetime paidAt "when the money was paid"
        string note "optional"
        datetime createdAt "when it was recorded"
    }
```

### Enums

| Enum | Values |
| --- | --- |
| `ShipmentStatus` | `PENDING`, `PICKED_UP`, `IN_TRANSIT`, `DELIVERED`, `CANCELLED` |
| `PaymentMethod` | `CASH`, `CARD`, `TRANSFER` |

### Delete rules

| Relation | On delete | Meaning |
| --- | --- | --- |
| Area → Customer | Restrict | An area with customers can't be deleted |
| Area → Shipment | Restrict | An area used by shipments can't be deleted |
| Customer → Shipment | Restrict | A customer with shipments can't be deleted |
| Shipment → Payment | Restrict | A shipment with payments can't be deleted |
| Shipment → StatusHistory | Cascade | Deleting a shipment deletes its history |

### Derived values (calculated, never stored)

- Tracking number: `SL-` + `number` padded to 6 digits
- Total paid: sum of the shipment's payments
- Remaining: price minus total paid
- Payment status: Unpaid (paid = 0), Partial (paid < price), Paid (paid >= price)
- Customers per area, shipments per customer, all report numbers

### Indexes

- `Shipment(status)`, `Shipment(createdAt)`, `Shipment(customerId)`, `Shipment(areaId)`
- `Payment(shipmentId)`, `Payment(paidAt)`
- `Customer(areaId)`
