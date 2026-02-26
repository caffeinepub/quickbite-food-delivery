# Specification

## Summary
**Goal:** Add a real-time search bar to the QuickBite menu page so users can filter food items by name.

**Planned changes:**
- Add a search input field to `MenuPage.tsx`, positioned above or below the category filter tabs
- Implement client-side real-time filtering that shows only food items whose names contain the typed text (case-insensitive)
- Clearing the search input restores all items for the currently active category
- Search and category tab filters work together (search scoped to active category)
- Style the search bar consistently with the existing yellow brand theme (rounded input, brand-primary colors, responsive layout)

**User-visible outcome:** Users can type in a search bar on the menu page to instantly filter food cards by name, both on mobile and desktop, while the category tab selection remains active.
