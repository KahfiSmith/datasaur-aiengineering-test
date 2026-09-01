# Feature: <Feature Name>

**Feature ID:** <kebab-case-id>  
**Status:** planned | in-progress | implemented  
**Owner:** <name or team>  
**Risk:** low | medium | high  
**Routes:** <path, e.g. /dashboard/profile>  
**Related docs:** <link to API doc, ADR, or N/A>  
**Date:** YYYY-MM-DD  

## Objective

Describe the concrete outcome and capability this feature delivers to the end user.

## Overview

A concise summary (1-3 sentences) explaining what the user experiences and why the feature exists.

## Constraints

- **Architecture constraints:**
- **Product/runtime constraints:**
- **Out of scope:**

## Impact Areas

- API/endpoints: yes | no
- Auth/session: yes | no
- State/store: yes | no
- Env/config/secrets: yes | no
- Observability/logging: yes | no
- CI/build/tooling: yes | no

## Core Flow

```text
User Interaction
       │
       ▼
Feature Component (src/components/features/<feature>/...)
       │
       ▼
Custom Hook (src/hooks/...)
       │
       ▼
API Client / Transport (src/lib/api/...)
       │
       ▼
Server / Remote Endpoint
```

## Implementation Map

| Concern | File Location |
|---|---|
| Route / Page | `src/pages/...` |
| Feature Components | `src/components/features/<feature>/...` |
| UI Primitives | `src/components/ui/...` |
| Custom Hooks | `src/hooks/...` |
| Validation Schema | `src/components/features/<feature>/<feature>.schema.ts` |
| API Helpers & Endpoints | `src/lib/api/...` |
| TypeScript Types | `src/types/...` |

## Endpoints Used

| Method | Endpoint Constant | Path | Description |
|---|---|---|---|
| `GET` | `apiEndpoints.<name>` | `/api/...` | Description of operation |

## Acceptance Criteria

1. User can perform <action> and see <expected result>.
2. Loading state is displayed while request is in flight.
3. Validation errors are rendered inline when input is invalid.
4. Error state is displayed when the server responds with non-2xx status.

## Verification

List commands executed and results:

```bash
pnpm lint
pnpm type-check
pnpm build
```

### Manual Verification Evidence
- Happy path tested:
- Error or edge case tested:
- Responsive layout checked across mobile and desktop:

## Risks & Mitigations

- **Risk:** <potential failure or complication>
- **Mitigation:** <preventative strategy>
