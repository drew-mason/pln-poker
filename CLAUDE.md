# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Deploy Commands

```bash
npm run build       # Build the application using now-sdk
npm run deploy      # Deploy to ServiceNow instance
npm run transform   # Transform fluent configs
npm run types       # Generate type dependencies
```

## Architecture Overview

This is a **ServiceNow SDK application** (scope: `x_902080_plan_pokr`) for agile planning poker/estimation sessions. It uses the `@servicenow/sdk` toolchain with React for the client.

### Client Layer (`src/client/`)
- **React 18** single-page application with hash-based routing
- `app.jsx` - Main app with two routes: join/create session and session view
- `services/PokerService.js` - API client for all REST endpoints (uses `window.g_ck` for ServiceNow auth tokens)
- Components: `JoinCreateSession`, `SessionView`, `VotingCards`, `StoryQueue`, `DealerControls`, `CurrentStory`, `StoryEditor`, `ImportStoriesModal`

### Server Layer (`src/server/`)
- `rest/poker-handlers.js` - REST endpoint handlers using GlideRecord for database operations
- `script-includes/poker-amb.js` - AMB (Ambient Message Bus) integration for real-time updates

### Fluent Configuration (`src/fluent/`)
- `index.now.ts` - Main entry point, exports all fluent components
- `scripted-rest-apis/poker-api.now.ts` - REST API definition with routes
- `ui-pages/plan-poker.now.ts` - UI page registration
- `generated/` - Auto-generated ServiceNow record definitions (do not edit)

### ServiceNow Tables (prefixed `x_902080_plan_pokr_`)
- `session` - Poker sessions with join codes, dealer, deck type, vote reveal state
- `participant` - Session participants with roles (dealer/voter)
- `story` - Stories to estimate, with ordering and status
- `vote` - Individual votes from participants on stories

### REST API Base Path
`/api/x_902080_plan_pokr/poker/`

Key endpoints:
- `POST /session` - Create session
- `GET /session/{code}` - Join by 6-char code
- `GET /session/{id}/data` - Full session state
- `POST /vote` - Submit vote
- `POST /reveal` - Reveal votes
- `POST /estimate` - Set final estimate

## Linting

Uses ESLint with `@servicenow/eslint-plugin-sdk-app-plugin` for ServiceNow SDK conventions.
