# Specification

## Summary
**Goal:** Add a congratulations animation and a "Track My Order" feature to the Order Confirmation page in QuickBite.

**Planned changes:**
- Display a full-screen overlay congratulations animation (e.g., confetti burst, animated checkmark, or emoji shower) immediately when the OrderConfirmationPage mounts after a successful order; it auto-dismisses within 2–3 seconds, revealing the order details beneath.
- Add a "Track My Order" button on the OrderConfirmationPage that opens a tracking view (inline section, modal, or new page) with a visual stepper/timeline showing four stages: Order Placed → Preparing → Out for Delivery → Delivered.
- The tracking status is UI-only and simulated — the current stage either starts at "Order Placed" by default or auto-advances every few seconds.
- Provide a way to navigate back to the menu or order history from the tracking view.

**User-visible outcome:** After placing an order, customers see a celebratory animation, then can tap "Track My Order" to view a visual progress timeline of their order's journey from placement to delivery.
