<!--
Sync Impact Report
Version change: 2.3.0 -> 2.4.0
Modified principles: VIII. Tooling and Automation Enforcement -> VIII. Tools and Frameworks
Added sections: none
Removed sections: none
Templates requiring updates: .specify/templates/plan-template.md ✅ no changes required; .specify/templates/spec-template.md ✅ no changes required; .specify/templates/tasks-template.md ✅ no changes required; .specify/templates/commands/*.md ⚠ no command templates present to validate
Follow-up TODOs: none
-->

# EPAM Lab 6 Module 6 Constitution

## Core Principles

### I. Test-Driven Development from Specification
Every feature MUST use a Test-Driven Development (TDD) approach derived from approved specifications and story acceptance criteria, not from current implementation behavior. The required cycle is Red-Green-Refactor: write the failing test first, verify the failure is correct, implement the minimum change to pass, and refactor while preserving passing tests. Rationale: specification-driven TDD keeps delivery aligned with user outcomes and prevents implementation-first drift.

### II. Coverage Requirements and Static Analysis Gates
The default automated testing distribution MUST target approximately 70% unit coverage, 20% integration coverage, and 10% end-to-end coverage, unless a plan documents an explicit risk-based exception. Unit tests MUST prioritize services, utilities, and business logic; integration tests MUST cover API endpoints and database operations; end-to-end tests MUST focus on critical user workflows only. Static analysis MUST run with strict type-checking and an enforced linter configuration before merge. Coverage targets for affected feature scope MUST meet or exceed 80% line coverage, 75% branch coverage, and 75% mutation score. Rationale: this profile maximizes fast feedback while maintaining strong regression and assertion quality.

### III. Test Types and Organization
Test files MUST be organized by test level with directory paths that mirror the source they cover. Unit test files MUST follow the path pattern `tests/unit/**/*.test.[ext]` and mirror the `src/` directory structure one-to-one, with exactly one test file per source file. Integration test files MUST follow `tests/integration/**/*.test.[ext]` and be grouped by feature slice. End-to-end test files MUST follow `tests/e2e/**/*.spec.[ext]` and be grouped by user journey. Rationale: mirrored structure keeps traceability from specification to implementation to test evidence clear at a glance.

### IV. Naming Conventions
Test file names, suite names, and case names MUST communicate behavior in domain language. Unit and integration test files MUST be named `ComponentName.test.[ext]`; end-to-end test files MUST be named `user-journey-name.spec.[ext]`. Test suites MUST use `describe('ComponentName', ...)` identifying the subject under test. Individual test cases MUST use `it('should do X when Y', ...)` phrasing that describes observable behavior. Rationale: readable test names are the quickest way to verify whether the task-management stories are fully covered.

### V. Test Anatomy
Each test MUST follow the Arrange-Act-Assert (AAA) pattern as its primary structure. Setup that is specific to a single test context MUST use `beforeEach`; using `beforeAll` for test-specific state is prohibited. Each test MUST be fully independent and runnable in isolation without relying on execution order or the side-effects of other tests. Shared global state between tests is prohibited. Rationale: independent, well-structured tests produce reliable failures and simplify AI-assisted iteration.

### VI. Mocking and Test Data
Test doubles MUST be applied at the correct level of fidelity: **Mock** external services such as email providers, payment processors, and third-party APIs; **Stub** nondeterministic time sources such as `Date.now()` and timers; **Fake** infrastructure with in-memory implementations such as an in-memory database for unit tests. Complex test data MUST use test fixtures; shared setup logic MUST be extracted into explicit helper functions such as `createTestUser()` or `setupMockAPI()` rather than duplicated inline. Code owned by this repository and simple utilities MUST NOT be mocked — exercise them directly. Rationale: disciplined double strategy prevents behavioral regressions from over-mocking while keeping test data readable and maintainable.

### VII. Quality Criteria
A good test MUST satisfy all of the following: it tests observable behavior rather than implementation details; it has meaningful assertions that cannot be tautologically true (e.g., `expect(x).toBe(x)` is prohibited); it tests exactly one thing (single responsibility); it completes in under 1 second for unit tests or under 5 seconds for integration tests; and it is fully deterministic, producing the same result on every run.

Quality gates MUST be enforced before merge: mutation score MUST reach 75% minimum using a tool such as Stryker, mutmut, or Pitest; always-true or tautological assertions are prohibited; all expected oracle values MUST be validated by a human reviewer before they are committed; coverage for affected scope MUST meet 80% line and 75% branch thresholds.

The following anti-patterns are prohibited: testing private methods or internal state; interdependent tests whose results depend on execution order; brittle tests that break on valid refactoring unrelated to behavior; flaky tests with intermittent failures; tests that contain no assertions; and copy-pasted test logic that should instead be extracted into shared helpers. Rationale: high coverage without strong, independent assertions creates false confidence and conceals real regressions.

### VIII. Tools and Frameworks

**Static analysis**
- Type checker: TypeScript in strict mode (`strict: true`, `noImplicitAny`, `strictNullChecks`)
- Linter: ESLint with the project ESLint config (e.g., `eslint.config.js` or `.eslintrc`)

**Unit and integration testing**
- Framework: Vitest (latest) or Jest 29.x — declare the chosen runner in the plan
- Assertion: built-in `expect` from the chosen framework
- Mocking: `vi.mock` / `jest.mock` for modules; MSW for HTTP boundaries

**End-to-end testing**
- Framework: Playwright (latest) — grouped by user journey under `tests/e2e/`
- Optional: Stagehand for AI-native browser automation

**Coverage and quality**
- Coverage tool: Istanbul / c8 via the test runner (80% line minimum)
- Mutation testing: Stryker Mutator for TypeScript/JavaScript (75% score minimum)

**Execution commands** *(fill in with actual project scripts before implementation starts)*
- Type check: `npx tsc --noEmit`
- Lint: `npx eslint src`
- Run all tests: `[NEEDS CLARIFICATION: e.g., npm test]`
- Run unit tests: `[NEEDS CLARIFICATION: e.g., npx vitest run tests/unit]`
- Run integration tests: `[NEEDS CLARIFICATION: e.g., npx vitest run tests/integration]`
- Run E2E tests: `npx playwright test`
- Generate coverage: `[NEEDS CLARIFICATION: e.g., npx vitest run --coverage]`
- Run mutation testing: `npx stryker run`

**Pre-commit hook**: typecheck + lint + unit tests must all pass before commit is allowed.

**CI/CD pipeline** (main branch): all static analysis checks + unit + integration + E2E tests + coverage report + mutation score check MUST pass before merge. Rationale: automated enforcement removes human error from quality gates and keeps the feedback loop reliable.

## Project Testing Standards

- Specifications for create-task, edit-task, and delete-task flows MUST identify at least one independently testable user journey per story.
- React component behavior such as modal opening, field validation, prefilling, cancellation, and destructive confirmation MUST be covered at the lowest effective test level before browser-level coverage is added.
- Any implementation plan choosing a different language, framework, or directory structure MUST document an equivalent mapping for unit, integration, and end-to-end tests before work begins.
- Strict TypeScript settings, including noImplicitAny and strictNullChecks, MUST remain enabled for application code unless a constitution exception is recorded in the plan and PR.

## Delivery Workflow and Review Gates

- The Constitution Check in every plan MUST confirm the test-first strategy, target test distribution, file organization, naming conventions, mocking boundaries, and validation commands.
- Task lists MUST include test tasks before implementation tasks for each user story and MUST keep stories independently verifiable.
- Code review MUST reject changes that add behavior without corresponding test evidence or that weaken existing quality gates without a documented exception.
- Pull requests MUST report executed typecheck, lint, unit, integration, end-to-end, coverage, and mutation-quality checks, or explicitly state why a check is not yet applicable.

## Governance

This constitution is the authoritative standard for planning, implementing, and reviewing work in this repository. Amendments require a documented rationale, approval from at least one reviewer or instructor, and synchronized updates to affected Spec Kit templates before the amendment is considered complete.

- MAJOR version bumps are required for backward-incompatible principle removals, replacements, or redefinitions.
- MINOR version bumps are required for adding new principles, mandatory sections, or stronger delivery gates.
- PATCH version bumps are required for clarifications, wording refinements, and non-semantic edits.
- Compliance reviews MUST happen during plan creation, task generation, implementation review, and any retroactive constitution amendment.

**Version**: 2.4.0 | **Ratified**: 2026-05-10 | **Last Amended**: 2026-05-12
