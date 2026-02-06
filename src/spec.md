# Specification

## Summary
**Goal:** Build a simple, mobile-friendly forest-learning single-page app that fetches educational content from a Motoko backend and presents it with a coherent nature-themed design.

**Planned changes:**
- Create a single-page UI with four sections: Hero, Forest Facts, Threats to Forests, and How You Can Help, using clear headings and card-based layout.
- Implement a single Motoko actor that serves structured lists of facts, threats, and actions, including a query that returns all content in one response.
- Connect frontend to backend using the existing actor pattern and React Query, including loading and error states.
- Apply a consistent forest/nature-inspired visual theme (greens/earth tones) across typography, spacing, and components (not blue/purple-dominant).
- Add and render generated static assets (hero banner illustration and app icon) from `frontend/public/assets/generated`.

**User-visible outcome:** Users can open the app to a single page that shows a themed hero area and three educational sections populated from the backend, with a visible loading state during fetch and a readable error message if loading fails, plus a displayed hero banner and app icon.
