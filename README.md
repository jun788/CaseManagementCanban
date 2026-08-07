# Case Management Kanban Demo

A Phase 1 demo implementation for an AI-powered case status visualisation board for support engineers.

## What this demo includes

- KPI cards for My Cases, Overdue, Due Today and At Risk
- Five Kanban status columns
- Mock case data with realistic support scenarios
- Rule-based AI status detection
- AI rationale and recommended next action
- Overdue, at-risk and SLA indicators
- Search, status filter, owner filter and saved view selector
- Drag and drop cards between columns
- Pending action queue
- Side panel with case timeline
- Low-code style architecture and roadmap sections
- Fully local demo, no backend required

## Run locally

```bash
npm install
npm run dev
```

Open the localhost URL shown by Vite.

## Build

```bash
npm run build
npm run preview
```

## Demo mode notes

This demo intentionally uses mock JSON data and a local rule engine. For production, replace `src/mockCases.js` with data from DfM, Microsoft Graph, CRM or a secured API, then replace `src/aiRules.js` with Azure OpenAI, Copilot Studio or an internal classification service.
