---
trigger: glob
globs: "server/**/*.js"
description: "Persistence and room-booking invariants for API changes."
---

# Booking data invariants

- Cancel a booking by setting `cancelled_at`; preserve the row as history.
- If a room already has an overlapping active booking for the same date, return HTTP 409.
- Never delete a room that has any booking history.
