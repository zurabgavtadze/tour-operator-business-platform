# Architecture Notes

This public repository is a frontend-only showcase.

## Goals

- Present a realistic tour operator product surface.
- Demonstrate reusable UI components.
- Show capacity-aware departure presentation.
- Keep proprietary production systems private.

## Public Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  TourCard.tsx
  DepartureTable.tsx
lib/
  demo-data.ts
docs/
  ARCHITECTURE.md
  SECURITY.md
```

## Data Model

The public data model has only enough shape to demonstrate UI behavior:

- `Tour`
- `Departure`
- `workflowSteps`

It does not contain production reservation records, lead management, customer data,
payment data, or internal workflow rules.

## Production Concepts Represented Safely

The demo models these product concepts:

- tour catalogue browsing
- departure capacity visibility
- reserved vs available seats
- high-level reservation state thinking

The detailed production implementation is intentionally excluded.
