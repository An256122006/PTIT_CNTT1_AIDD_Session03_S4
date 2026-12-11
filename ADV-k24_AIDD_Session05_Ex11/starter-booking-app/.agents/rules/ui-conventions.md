---
trigger: glob
globs: "src/**/*.jsx, src/**/*.css"
description: "Booking UI colors, date formatting, and cancellation interaction."
---

# Booking UI conventions

- Use `#b3121b` as the primary color. The old `#1d4ed8` mockup color is obsolete.
- Display booking dates as a Vietnamese weekday and `DD/MM`, for example `Thứ Hai, 14/12`.
- Do not use `window.confirm()` for cancellation. Keep the confirmation in the booking card.
