# Feature: Returns (first draft)

## Business rules

- **BR-1** Returns are allowed for a reasonable time.
- **BR-2** Some products can't be returned.

## User stories

### US-1 Returns

The system should support returns.

### US-2 Refunds

As a customer I want refunds.

## Use case

### UC-1 Return

| | |
|---|---|
| Actor | Customer |

**Main flow**

1. The customer returns the item.

## Acceptance criteria

### RET-01 Returns work (US-1)

- **Then** the return works correctly

### RET-02 Refund is fast (US-3)

- **Given** a return
- **When** it's approved
- **Then** the refund is processed quickly
