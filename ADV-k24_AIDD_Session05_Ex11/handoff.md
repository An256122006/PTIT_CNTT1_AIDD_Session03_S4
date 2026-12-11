# Handoff

## #14 — Verify overlapping reschedules

The reschedule route and UI save handler already exist in the starter source, so #8 (“not saved”) is stale. Before closing this handoff, use two bookings for the same room and date, change one into an overlapping interval, and confirm that the API returns 409, the UI shows the conflict, and the original schedule remains active.
