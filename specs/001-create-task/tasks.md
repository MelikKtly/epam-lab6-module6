---
description: "Task list for Create Task Form (STORY-02.01)"
---

# Tasks: Create Task Form

**Input**: Design documents from `specs/001-create-task/`
**Prerequisites**: spec.md ✅ | plan.md ⚠ not yet generated (tech stack derived from constitution: React + TypeScript + Vitest + Playwright)
**Tests**: Tests are REQUIRED for every user story. Test tasks appear before implementation tasks.
**Organization**: Single user story — all story tasks carry [US1].

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no shared dependencies)
- **[US1]**: Create Task Form — STORY-02.01

## Path Conventions

- Source: `src/` at repository root
- Tests: `tests/unit/**/*.test.tsx`, `tests/integration/**/*.test.tsx`, `tests/e2e/**/*.spec.ts`
- Mirrors constitution §III (Test Types and Organization)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, tooling, and test runner configuration

- [ ] T001 Initialize React + TypeScript project (Vite or CRA) with strict tsconfig in tsconfig.json
- [ ] T002 [P] Install and configure Vitest with jsdom environment for unit and integration tests
- [ ] T003 [P] Install and configure Playwright for E2E tests under tests/e2e/
- [ ] T004 [P] Configure ESLint with TypeScript and React rules in eslint.config.js
- [ ] T005 [P] Configure Istanbul/c8 coverage reporting with 80% line threshold in vitest.config.ts
- [ ] T006 [P] Configure Stryker Mutator for TypeScript in stryker.config.json (75% mutation score threshold)
- [ ] T007 Configure pre-commit hook to run typecheck + lint + unit tests before every commit

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, state hook, and Board skeleton that all stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T008 Define Task type and TaskStatus enum in src/types/task.ts
- [ ] T009 [P] Implement useTaskBoard state management hook (add/edit/delete) in src/hooks/useTaskBoard.ts
- [ ] T010 [P] Create Board component skeleton with column layout in src/components/Board.tsx
- [ ] T011 [P] Create TaskCard component skeleton in src/components/TaskCard.tsx

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Create Task Form (Priority: P1) 🎯 MVP

**Story**: As a Solo Freelancer, I want to click a button to open a task creation form so that I can easily add new tasks to my "To Do" list. (STORY-02.01)

**Goal**: User can open a modal form from a column, fill in Title (required) and Description (optional), submit to create a task, cancel to discard, and see a validation error if Title is empty.

**Independent Test**: Run `npx playwright test tests/e2e/create-task.spec.ts` against a blank board — all five acceptance criteria (AC-1 through AC-5) must pass without any other story being implemented.

### Tests for User Story 1 (REQUIRED) ✅

> **Write these tests FIRST — verify they FAIL before writing any implementation**

**UNIT TESTS (70%):**
- [ ] T012 [P] [US1] Unit test: TaskForm render, field binding, and Title validation in tests/unit/components/TaskForm.test.tsx
- [ ] T013 [P] [US1] Unit test: useTaskBoard addTask action and state transitions in tests/unit/hooks/useTaskBoard.test.ts

**INTEGRATION TESTS (20%):**
- [ ] T014 [P] [US1] Integration test: create-task slice — Board opens form, fills fields, dispatches task in tests/integration/create-task/CreateTask.test.tsx

**E2E TESTS (10%):**
- [ ] T015 [P] [US1] E2E test: create-task user journey (AC-1 through AC-5) in tests/e2e/create-task.spec.ts

### Implementation for User Story 1

- [ ] T016 [P] [US1] Create TaskForm component with Title input and Description textarea in src/components/TaskForm.tsx
- [ ] T017 [US1] Implement modal open/close visibility logic in TaskForm.tsx (Escape key + outside-click close)
- [ ] T018 [US1] Implement client-side validation: block Save when Title is empty, display error message in TaskForm.tsx
- [ ] T019 [US1] Implement Cancel handler that closes form without creating a task in TaskForm.tsx
- [ ] T020 [US1] Implement Save handler that calls onSave(title, description) and closes form in TaskForm.tsx
- [ ] T021 [US1] Add auto-focus to Title input on form open in TaskForm.tsx
- [ ] T022 [US1] Wire "+ Add Task" button in Board column to open TaskForm modal in src/components/Board.tsx
- [ ] T023 [US1] Dispatch addTask in useTaskBoard when TaskForm onSave fires; append task to column in src/hooks/useTaskBoard.ts

**Checkpoint**: At this point, all five acceptance criteria for STORY-02.01 should pass independently

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T024 [P] Run coverage report and add gap-filling unit tests to reach 80% line / 75% branch in tests/
- [ ] T025 [P] Run Stryker mutation analysis on TaskForm and useTaskBoard; reach 75% mutation score
- [ ] T026 [P] Run `npx tsc --noEmit` and `npx eslint src` — resolve all errors
- [ ] T027 Code cleanup and accessibility pass (focus management, ARIA labels) in src/components/TaskForm.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all story work
- **User Story 1 (Phase 3)**: Depends on Foundational — tests first, then implementation
- **Polish (Phase N)**: Depends on Phase 3 completion

### Within User Story 1

- Tests (T012–T015) MUST be written and FAIL before implementation starts
- T016 (TaskForm skeleton) before T017–T021
- T022 (Board wiring) and T023 (hook dispatch) after T016–T021
- Rerun all tests after each implementation task

### Parallel Opportunities

- T002–T007 (all setup tasks) run in parallel
- T009–T011 (foundational components) run in parallel
- T012–T015 (all story tests) run in parallel
- T016 (TaskForm) runs in parallel with T009 (useTaskBoard)

---

## Parallel Example: User Story 1

```bash
# Run all tests for User Story 1 together (must all FAIL first):
Task: "Unit test for TaskForm in tests/unit/components/TaskForm.test.tsx"
Task: "Unit test for useTaskBoard in tests/unit/hooks/useTaskBoard.test.ts"
Task: "Integration test in tests/integration/create-task/CreateTask.test.tsx"
Task: "E2E test in tests/e2e/create-task.spec.ts"

# Run all foundation work in parallel:
Task: "Implement useTaskBoard in src/hooks/useTaskBoard.ts"
Task: "Create Board skeleton in src/components/Board.tsx"
Task: "Create TaskCard skeleton in src/components/TaskCard.tsx"
```

---

## Implementation Strategy

### MVP (This Story Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Write tests T012–T015 → confirm they FAIL
4. Implement T016–T023 incrementally, rerunning tests after each task
5. **STOP and VALIDATE**: all tests pass, coverage ≥ 80%, mutation score ≥ 75%

---

## Notes

- [P] tasks = different files, no blocking dependencies
- [US1] = STORY-02.01 Create Task Form
- Constitution §I: TDD — tests MUST be written and FAIL before implementation
- Constitution §II: 70/20/10 pyramid — T012/T013 are unit (70%), T014 is integration (20%), T015 is E2E (10%)
- Constitution §IV: `describe('TaskForm', ...)` / `it('should show validation error when Title is empty', ...)`
- Constitution §V: Each test uses AAA; `beforeEach` for setup; no shared global state
- Constitution §VI: Do NOT mock useTaskBoard or TaskForm — exercise them directly; stub Date.now() if used
- Constitution §VII: No tautological assertions; all oracle values human-validated before commit
