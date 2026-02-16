cat > README.md << 'EOF'
# NeuroKnowAI – Frontend Developer Problem Set

This project is a frontend demo built with Next.js and TypeScript.  
It simulates a smart document viewer and an analytics dashboard using mock APIs (no real backend).

The goal was to design a small but clean B2B-style interface that handles document upload, processing flow, privacy modes, and analytics visualization.

---

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Recharts

I chose this stack to keep development fast, typed, and component-oriented, while keeping the bundle relatively light.

---

## Main Features

### Document Viewer

- Multi-file upload flow
- File validation (type + size + count)
- Mock processing with progress bar
- Retry logic on upload failures
- Sector selection (healthcare / legal / finance)
- Sample demo documents included
- Entity highlighting (mock NER results)
- Clickable entities with detail panel
- Entity type filtering
- Privacy modes:
  - Full
  - Redacted
  - Summary
- Privacy mode saved in localStorage

### Dashboard

- Multi-tab analytics dashboard
- Processing statistics cards
- Sector distribution pie chart
- Status donut chart
- Processing time line chart
- Model performance table:
  - sorting
  - filtering
  - color-coded scores
  - CSV export
- Real-time activity feed (mock, auto-refresh every 5s)

### UX / Robustness

- Loading states
- Error states
- Retry handling
- Toast notifications
- Responsive layout (desktop + tablet)
- Mock API delays and random failures for realism

---

## How To Run

Install dependencies:

npm install

Run dev server:

npm run dev

Open in browser:

http://localhost:3000

Dashboard page:

/dashboard

Production build test:

npm run build

---

## Project Structure

app/
  page.tsx
  dashboard/page.tsx

components/
  DocumentViewer.tsx
  upload/UploadFlow.tsx
  dashboard/
    StatsTab.tsx
    PerformanceTab.tsx
    ActivityTab.tsx
  ui/
    Toast.tsx

lib/
  mockApi.ts
  sampleDocs.ts

I tried to keep responsibilities separated: upload logic, viewer logic, and dashboard logic are not mixed together.

---

## Notes About Data

- All documents are mock samples
- No proprietary or commercial data is used
- Entity extraction is simulated
- Backend is simulated with delayed mock API functions

---

## Motivation

I’m interested in NeuroKnowAI because it sits at the intersection of AI, documents, and privacy — which I find very relevant and practical. I like working on interfaces where data processing is complex behind the scenes but the UI must stay simple and understandable for users.

This project was a good opportunity to design something that looks like a real B2B workflow instead of a basic demo app.

---

## My B2B Design Philosophy

When building B2B SaaS interfaces, I focus first on clarity and task flow. The user should always understand what is happening and what they can do next.

I try to keep layouts clean and structured, but not empty — visual feedback (status, progress, badges, highlights) is important. I balance functionality and aesthetics by making primary actions obvious and secondary actions discoverable, instead of putting everything at the same visual level.

I also think good UX in B2B means good error handling and transparency, not only visual polish.

EOF
