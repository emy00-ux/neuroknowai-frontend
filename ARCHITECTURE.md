# Frontend Architecture – NeuroKnowAI Demo

This document explains how I structured the frontend of this demo platform and how I would scale it for a production system.

## Global Structure

I used Next.js with the App Router because it gives a clean page structure and good performance by default.

Main folders:

- app/ → pages and routes
- components/ → reusable UI components
- components/upload → upload and processing flow
- components/dashboard → dashboard tabs
- lib/ → mock APIs and sample data

I separated viewer, upload, and dashboard logic to avoid mixing responsibilities.

## Component Strategy

I tried to keep components small and focused:

- UploadFlow → handles file selection and processing
- DocumentViewer → displays processed text and privacy modes
- Dashboard tabs → each tab is its own component
- Charts are isolated inside dashboard tabs

State is mostly local with useState. I did not introduce heavy state libraries because the app is small and it would be over-engineering.

## Data Flow

UploadFlow → returns extracted text  
Page → stores text in state  
DocumentViewer → receives text as prop

Mock API simulates backend using async functions and delays.

Dashboard uses mock datasets instead of real API calls.

## Privacy Design

Privacy mode is handled in the viewer layer. The raw text is not modified — only the rendered version changes based on selected mode.

Modes:
- Full
- Redacted
- Summary

Preference is stored in localStorage.

## Technology Choices

- Next.js → routing + structure
- React → component model
- TypeScript → safer props & state
- Tailwind → fast UI building
- Recharts → charts for dashboard

I chose simple tools to keep bundle size reasonable.

## Tradeoffs

I preferred simplicity over abstraction.  
Some logic could be more generic but I kept it readable.

Mock APIs instead of real backend allowed me to focus on UX and flow handling.

## Scaling to Production

For 100k users I would:

- Add React Query or SWR for server data
- Add global state only where needed
- Split viewer into virtualized rendering for long docs
- Move entity detection to worker threads
- Add proper auth & role-based privacy controls

## Testing

For production I would add:
- Unit tests on upload flow
- Viewer rendering tests
- Dashboard data tests
