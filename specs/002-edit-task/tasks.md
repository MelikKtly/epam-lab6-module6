---
description: "Task list for Edit Existing Task (STORY-02.03)"
---

# Tasks: Edit Existing Task

**Input**: Design documents from `specs/002-edit-task/`
**Prerequisites**: spec.md ✅ | plan.md ⚠ not yet generated (tech stack derived from constitution: React + TypeScript + Vitest + Playwright)
**Tests**: Tests are REQUIRED for every user story. Test tasks appear before implementation tasks.
**Organization**: Single user story — all story tasks carry [US1].
**Dependency note**: This feature reuses `TaskForm` and `useTaskBoard` from `001-create-task`. Foundational phase confirms those exist before adding edit-mode capability.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no shared dependencies)
- **[US1]**: Edit Existing Task — STORY-02.03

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

**Purpose**: Confirm shared components from create-task story are available; add TaskDetail skeleton

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Verify Task type, useTaskBoard hook, and TaskForm component from 001-create-task are present in src/
- [ ] T005 [P] Create TaskDetail component skeleton (read-only task view with Edit button) in src/components/TaskDetail.tsx

**Checkpoint**: Foundation ready — edit story implementation can now begin

---

## Phase 3: User Story 1 — Edit Existing Task (Priority: P1)

**Story**: As a Solo Freelancer, I want to edit the title and description of an existing task so that I can update information as the task evolves. (STORY-02.03)

**Goal**: Clicking Edit on a task switches to a pre-filled TaskForm; Save updates the task on the board; Cancel discards changes and returns to read-only view.

**Independent Test**: Run `npx playwright test tests/e2e/edit-task.spec.ts` against a board that already has one task — AC-1 through AC-4 must all pass.

### Tests for User Story 1 (REQUIRED) ✅

> **Write these tests FIRST — verify they FAIL before writing any implementation**

**UNIT TESTS (70%):**
- [ ] T006 [P] [US1] Unit test: TaskForm edit mode — pre-filled values, save with changes, cancel in tests/unit/components/TaskForm.edit.test.tsx
- [ ] T007 [P] [US1] Unit test: useTaskBoard updateTask action and state transitions in tests/unit/hooks/useTaskBoard.edit.test.ts
- [ ] T008 [P] [US1] Unit test: TaskDetail renders Edit button and switches to edit mode in tests/unit/components/TaskDetail.test.tsx

**INTEGRATION TESTS (20%):**
- [ ] T009 [P] [US1] Integration test: edit-task slice — select task, open pre-filled form, save, confirm update on board in tests/integration/edit-task/EditTask.test.tsx

**E2E TESTS (10%):**
- [ ] T010 [P] [US1] E2E test: edit-task user journey (AC-1 through AC-4) in tests/e2e/edit-task.spec.ts

### Implementation for User Story 1

- [ ] T011 [P] [US1] Add initialValues prop to TaskForm for pre-filling title and description in src/components/TaskForm.tsx
- [ ] T012 [US1] Pre-fill TaskForm controlled inputs from initialValues when prop is provided in src/components/TaskForm.tsx
- [ ] T013 [US1] Add "Edit" button to TaskDetail component that switches view to edit mode in src/components/TaskDetail.tsx
- [ ] T014 [US1] Implement updateTask action in useTaskBoard hook (update task by id) in src/hooks/useTaskBoard.ts
- [ ] T015 [US1] Wire TaskDetail → TaskForm(edit mode) → onSave dispatches updateTask in src/components/Board.tsx
- [ ] T016 [US1] Implement Cancel handler in edit mode: discard changes and return to TaskDetail view in src/components/Board.tsx

**Checkpoint**: At this point, all four acceptance criteria for STORY-02.03 should pass independently

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T017 [P] Run coverage report and add gap-filling unit tests to reach 80% line / 75% branch in tests/
- [ ] T018 [P] Run Stryker mutation analysis on TaskForm edit path and useTaskBoard updateTask; reach 75% mutation score
- [ ] T019 [P] Run `npx tsc --noEmit` and `npx eslint src` — resolve all errors
- [ ] T020 Code cleanup: ensure TaskForm handles both create and edit modes cleanly in src/components/TaskForm.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Confirm only — no new tooling needed
- **Foundational (Phase 2)**: Must confirm shared code exists — BLOCKS story work
- **User Story 1 (Phase 3)**: Tests first (T006–T010 FAIL), then implementation (T011–T016)
- **Polish (Phase N)**: After Phase 3 completion

### Within User Story 1

- Tests (T006–T010) MUST be written and FAIL before implementation starts
- T011/T012 (TaskForm edit mode) before T015/T016 (Board wiring)
- T013 (TaskDetail Edit button) and T014 (updateTask hook) run in parallel with T011/T012
- T015/T016 (Board orchestration) last — depends on T011–T014

### Parallel Opportunities

- T006–T010 (all story tests) run in parallel
- T011/T012 run in parallel with T013 and T014

---

## Parallel Example: User Story 1

```bash
# Run all tests for User Story 1 together (must all FAIL first):
Task: "Unit test for TaskForm edit mode in tests/unit/components/TaskForm.edit.test.tsx"
Task: "Unit test for useTaskBoard updateTask in tests/unit/hooks/useTaskBoard.edit.test.ts"
Task: "Unit test for TaskDetail in tests/unit/components/TaskDetail.test.tsx"
Task: "Integration test in tests/integration/edit-task/EditTask.test.tsx"
Task: "E2E test in tests/e2e/edit-task.spec.ts"

# Run implementation in parallel where possible:
Task: "Add initialValues to TaskForm in src/components/TaskForm.tsx"
Task: "Create TaskDetail Edit button in src/components/TaskDetail.tsx"
Task: "Add updateTask to useTaskBoard in src/hooks/useTaskBoard.ts"
```

---

## Notes

- [P] tasks = different files, no blocking dependencies
- [US1] = STORY-02.03 Edit Existing Task
- Constitution §I: TDD — tests MUST be written and FAIL before implementation
- Constitution §II: 70/20/10 pyramid — T006/T007/T008 are unit, T009 is integration, T010 is E2E
- Constitution §IV: `describe('TaskForm edit mode', ...)` / `it('should pre-fill title from initialValues', ...)`
- Constitution §V: AAA pattern; `beforeEach` for test-specific task fixtures; no shared global state
- Constitution §VI: Do NOT mock TaskForm or useTaskBoard — exercise them directly
- Constitution §VII: Assert that the task data on the board changes after save; assert unchanged data after cancel
