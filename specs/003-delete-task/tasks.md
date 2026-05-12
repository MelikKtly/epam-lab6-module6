---
description: "Task list for Delete Task with Confirmation (STORY-02.04)"
---

# Tasks: Delete Task with Confirmation

**Input**: Design documents from `specs/003-delete-task/`
**Prerequisites**: spec.md ✅ | plan.md ⚠ not yet generated (tech stack derived from constitution: React + TypeScript + Vitest + Playwright)
**Tests**: Tests are REQUIRED for every user story. Test tasks appear before implementation tasks.
**Organization**: Single user story — all story tasks carry [US1].
**Dependency note**: This feature adds a ConfirmDialog component and wires it to the delete action in useTaskBoard from 001-create-task.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no shared dependencies)
- **[US1]**: Delete Task with Confirmation — STORY-02.04

## Path Conventions

- Source: `src/` at repository root
- Tests: `tests/unit/**/*.test.tsx`, `tests/integration/**/*.test.tsx`, `tests/e2e/**/*.spec.ts`
- Mirrors constitution §III (Test Types and Organization)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm tooling from 001-create-task setup is present; no duplication required

- [ ] T001 Verify TypeScript strict mode config (tsconfig.json) and ESLint config (eslint.config.js) are in place
- [ ] T002 [P] Verify Vitest configuration with coverage threshold in vitest.config.ts
- [ ] T003 [P] Verify Playwright configuration in playwright.config.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Confirm shared state hook from create-task story is available; add ConfirmDialog skeleton

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Verify Task type, useTaskBoard hook, TaskCard, and TaskDetail components from prior stories are present in src/
- [ ] T005 [P] Create ConfirmDialog component skeleton (message prop, Confirm/Cancel buttons) in src/components/ConfirmDialog.tsx

**Checkpoint**: Foundation ready — delete story implementation can now begin

---

## Phase 3: User Story 1 — Delete Task with Confirmation (Priority: P1)

**Story**: As a Side-Project Builder, I want to delete tasks I no longer need but be asked for confirmation first so that I can keep my board clean without accidentally losing data. (STORY-02.04)

**Goal**: Clicking Delete shows a confirmation dialog with a visually distinct (red) confirm button; confirming removes the task permanently; cancelling leaves the task intact and closes the dialog.

**Independent Test**: Run `npx playwright test tests/e2e/delete-task.spec.ts` against a board with at least one task — AC-1 through AC-3 must all pass.

### Tests for User Story 1 (REQUIRED) ✅

> **Write these tests FIRST — verify they FAIL before writing any implementation**

**UNIT TESTS (70%):**
- [ ] T006 [P] [US1] Unit test: ConfirmDialog renders message, Confirm and Cancel buttons with correct styles in tests/unit/components/ConfirmDialog.test.tsx
- [ ] T007 [P] [US1] Unit test: useTaskBoard deleteTask action removes task from state by id in tests/unit/hooks/useTaskBoard.delete.test.ts
- [ ] T008 [P] [US1] Unit test: Delete trigger on TaskCard/TaskDetail opens ConfirmDialog in tests/unit/components/TaskCard.delete.test.tsx

**INTEGRATION TESTS (20%):**
- [ ] T009 [P] [US1] Integration test: delete-task slice — confirm removes task; cancel leaves task intact in tests/integration/delete-task/DeleteTask.test.tsx

**E2E TESTS (10%):**
- [ ] T010 [P] [US1] E2E test: delete-task user journey (AC-1 through AC-3) in tests/e2e/delete-task.spec.ts

### Implementation for User Story 1

- [ ] T011 [P] [US1] Implement ConfirmDialog with message, onConfirm, and onCancel props in src/components/ConfirmDialog.tsx
- [ ] T012 [US1] Style ConfirmDialog Confirm button with red/destructive visual treatment in src/components/ConfirmDialog.tsx
- [ ] T013 [US1] Add "Delete" action button to TaskCard (hover) and/or TaskDetail in src/components/TaskCard.tsx and src/components/TaskDetail.tsx
- [ ] T014 [US1] Implement deleteTask action in useTaskBoard hook (remove task by id) in src/hooks/useTaskBoard.ts
- [ ] T015 [US1] Wire Delete trigger → show ConfirmDialog → onConfirm dispatches deleteTask in src/components/Board.tsx
- [ ] T016 [US1] Wire ConfirmDialog onCancel to close dialog and leave task intact in src/components/Board.tsx

**Checkpoint**: At this point, all three acceptance criteria for STORY-02.04 should pass independently

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T017 [P] Run coverage report and add gap-filling unit tests to reach 80% line / 75% branch in tests/
- [ ] T018 [P] Run Stryker mutation analysis on ConfirmDialog and useTaskBoard deleteTask; reach 75% mutation score
- [ ] T019 [P] Run `npx tsc --noEmit` and `npx eslint src` — resolve all errors
- [ ] T020 Accessibility pass: ensure ConfirmDialog is keyboard-navigable and screen-reader friendly in src/components/ConfirmDialog.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Confirm only — no new tooling needed
- **Foundational (Phase 2)**: Must confirm shared code exists — BLOCKS story work
- **User Story 1 (Phase 3)**: Tests first (T006–T010 FAIL), then implementation (T011–T016)
- **Polish (Phase N)**: After Phase 3 completion

### Within User Story 1

- Tests (T006–T010) MUST be written and FAIL before implementation starts
- T011/T012 (ConfirmDialog component) before T015/T016 (Board wiring)
- T013 (Delete trigger UI) and T014 (deleteTask hook) run in parallel with T011/T012
- T015/T016 (Board orchestration) last — depends on T011–T014

### Parallel Opportunities

- T006–T010 (all story tests) run in parallel
- T011/T012 run in parallel with T013 and T014

---

## Parallel Example: User Story 1

```bash
# Run all tests for User Story 1 together (must all FAIL first):
Task: "Unit test for ConfirmDialog in tests/unit/components/ConfirmDialog.test.tsx"
Task: "Unit test for useTaskBoard deleteTask in tests/unit/hooks/useTaskBoard.delete.test.ts"
Task: "Unit test for Delete trigger in tests/unit/components/TaskCard.delete.test.tsx"
Task: "Integration test in tests/integration/delete-task/DeleteTask.test.tsx"
Task: "E2E test in tests/e2e/delete-task.spec.ts"

# Run implementation in parallel where possible:
Task: "Implement ConfirmDialog in src/components/ConfirmDialog.tsx"
Task: "Add Delete trigger to TaskCard/TaskDetail"
Task: "Add deleteTask to useTaskBoard in src/hooks/useTaskBoard.ts"
```

---

## Notes

- [P] tasks = different files, no blocking dependencies
- [US1] = STORY-02.04 Delete Task with Confirmation
- Constitution §I: TDD — tests MUST be written and FAIL before implementation
- Constitution §II: 70/20/10 pyramid — T006/T007/T008 are unit, T009 is integration, T010 is E2E
- Constitution §IV: `describe('ConfirmDialog', ...)` / `it('should call onConfirm when Confirm button is clicked', ...)`
- Constitution §V: AAA pattern; `beforeEach` for task fixtures; no shared global state
- Constitution §VI: Do NOT mock ConfirmDialog or useTaskBoard — exercise them directly; stub window.confirm if used as fallback
- Constitution §VII: Assert task is absent from state after confirm; assert task is still present after cancel — no tautological assertions
