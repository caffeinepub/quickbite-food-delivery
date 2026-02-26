# Specification

## Summary
**Goal:** Enhance the QuickBite app with star ratings, INR pricing, additional Indian payment options (PhonePe & Google Pay), and a yellow color theme.

**Planned changes:**
- Add a 5-star interactive rating system to each food card; store average ratings and counts in localStorage and display them on the card
- Convert all prices from USD to INR (₹), update delivery fee to ₹49, free delivery threshold to ₹499, and replace all `$` symbols with `₹` across the UI
- Add PhonePe and Google Pay as selectable (UI-only) payment options in the checkout flow, with icons; show selected method on order confirmation screen
- Retheme the entire app to a yellow color palette (#FFC300/#FFD700), updating the header, buttons, badges, active tabs, and accent elements; ensure dark text on yellow backgrounds; update Tailwind config and CSS custom properties

**User-visible outcome:** Users see a yellow-themed QuickBite app with INR prices, can rate food items with stars, and can select PhonePe or Google Pay as payment methods at checkout.
