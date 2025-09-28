# TODO for Fixing Service Requests Page to Match Figma

Previous tasks completed:
- [x] Create src/data/requests.js
- [x] Create src/components/dashboard/RequestsPage.jsx
- [x] Edit src/components/dashboard/DashboardHeader.jsx (initial)
- [x] Edit src/components/dashboard/Dashboard.jsx

Current fixes for exact Figma match and functionality:
- [x] Update src/components/dashboard/DashboardHeader.jsx: Add search icon (magnifying glass SVG) to the search input; add red notification dot to the bell icon; style profile avatar as a round gray circle (w-8 h-8 rounded-full bg-gray-300).
- [x] Update src/components/dashboard/RequestsPage.jsx: 
  - [x] Update companies stats card icon to building SVG (replace lock icon).
  - [x] Adjust filters layout: Remove block labels, use horizontal flex-row with placeholders (e.g., select options start with "All", input placeholder "Type", date inputs with calendar icon if possible); ensure compact row matching screenshot.
  - [x] Add basic filtering: Use useState for status, type (search), priority, fromDate, toDate; on "Apply Filters" click, filter requestsData array (match status exact, type contains, priority exact, date in range); update table to display filtered data; dynamically update pagination showing "Showing 1 to {filtered.length} of {filtered.length} results" (or total if no filter).
  - [x] Ensure status colors: New (green), In Progress (yellow), Received (blue), Closed (red); priority: High (red), Medium (orange), Low (green).
- [ ] Run `pnpm dev` to start development server and check for errors.
- [ ] Test with browser: Launch http://localhost:5173, navigate to Service Requests, verify layout (compact filters, table with 5 rows, icons, notification dot, search bar), apply sample filter (e.g., Status: New) to confirm functionality.
- [ ] Update TODO.md: Mark completed steps.

After completion: Use attempt_completion to finalize.
