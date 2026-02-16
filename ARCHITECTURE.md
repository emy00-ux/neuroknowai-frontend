cat > architecture.md << "EOF"
# Frontend Architecture – NeuroKnowAI Demo

This document explains how I structured the frontend for this demo and how I would evolve it for a production-level system. The goal was to keep the architecture simple, readable, and modular, without over-engineering, since this is a frontend assignment with mock APIs.

## Global Structure

I built the project using Next.js with the App Router. I chose this structure because it gives a clean separation between pages and components and makes routing straightforward.

Main folders used in the project:

- app/ → contains pages and routes (/ viewer and /dashboard)
- components/ → reusable UI components
- components/upload/ → upload and processing flow
- components/dashboard/ → dashboard tabs and charts
- components/ui/ → small UI helpers (toast, badges)
- lib/ → mock APIs and sample documents

I separated the viewer, upload flow, and dashboard into different component groups to avoid mixing responsibilities.

## Page-Level Architecture

There are two main pages.

Viewer Page (app/page.tsx):
Responsible for upload, sample documents, viewer rendering, privacy modes and entity highlighting.
Main components used:
- UploadFlow
- DocumentViewer
- Sample document buttons

Dashboard Page (app/dashboard/page.tsx):
Tab-based dashboard with independent tabs:
- StatsTab
- PerformanceTab
- ActivityTab

Each tab manages its own state and UI.

## Component Strategy

I kept components small and focused instead of building large generic components.

Examples:
- UploadFlow → handles file selection, validation, retries, progress and results
- DocumentViewer → handles rendering, privacy modes and entity highlighting
- StatsTab / PerformanceTab / ActivityTab → separated dashboard concerns
- Toast → small feedback component

I avoided building a complex shared framework to keep the code readable and easy to review.

## State Management Approach

I mainly used local React state with useState and useMemo.

I did not use Redux or other global state libraries because:
- data is page-scoped
- flows are simple
- global state would add unnecessary complexity

State is owned close to where it is used:
- UploadFlow manages upload state
- Page manages extracted text and results
- Dashboard tabs manage their own filters and sorting

For a larger production system, I would use React Query or SWR.

## Data Flow

The data flow is simple and explicit.

UploadFlow calls the mock API and when processing finishes it sends results to the page using callbacks.

Flow:

UploadFlow → mock API → results → Page state → DocumentViewer → rendered document

Dashboard tabs read from mock datasets directly.

## Data Flow Diagram

User selects files
      |
      v
UploadFlow
      |
      +-- validate files
      +-- retry upload
      +-- poll status
      |
      v
Mock API (lib/mockApi.ts)
      |
      +-- simulate delay
      +-- simulate failures
      +-- return entities
      |
      v
Page State
      |
      +-- extracted text
      +-- result metadata
      |
      v
DocumentViewer
      |
      +-- privacy transform
      +-- entity highlight
      +-- render

## Privacy Architecture

Privacy is handled at the rendering layer, not by modifying original text.

Three modes:
- Full
- Redacted
- Summary

The raw extracted text stays unchanged. Only the displayed version changes depending on the mode.

Privacy preference is stored in localStorage.

## Entity Highlighting Design

Entity highlighting uses mock entities returned by the mock API.

The viewer:
- scans text
- wraps entities with colored spans
- shows tooltip on hover
- opens detail panel on click
- supports type filters

This logic is kept inside the viewer for simplicity.

## Technology Choices

Main stack:
- Next.js for routing and structure
- React for components
- TypeScript for type safety
- Tailwind CSS for styling
- Recharts for dashboard charts

Tailwind was chosen for fast UI iteration.
Recharts is enough for dashboard-level visualization.

## Tradeoffs

I preferred readability over abstraction.

Choices made:
- mock APIs instead of backend
- local state instead of global store
- simple entity matching
- no heavy document virtualization

This keeps the project understandable.

## Scalability Considerations

For a production version with more users:

- add React Query for server data
- virtualize long document rendering
- move heavy parsing to web workers
- split bundles by route
- lazy load charts
- add role-based privacy controls
- add authentication

## Performance Considerations

Current demo uses small mock data and client-side processing.

Production improvements:
- chunked rendering
- streaming content
- worker-based parsing
- server-side preprocessing

## Testing Strategy

For production I would add:

- unit tests for UploadFlow validation
- viewer rendering tests
- privacy mode tests
- dashboard sorting tests
- CSV export tests

## Component Diagram

Viewer Page (app/page.tsx)
 ├── UploadFlow
 │     ├── UploadBox
 │     ├── Progress UI
 │     └── Toast
 ├── Sample Documents Buttons
 ├── ResultsPanel
 └── DocumentViewer
       ├── Privacy Mode Layer
       ├── Entity Highlight Layer
       └── Entity Filter Bar

Dashboard Page (/dashboard)
 ├── StatsTab
 ├── PerformanceTab
 └── ActivityTab
