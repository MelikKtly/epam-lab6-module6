<!--
Sync Impact Report
Version change: 2.1.0 -> 2.2.0
Modified principles: III. Test Organization Mirrors Product Slices -> III. Test Types and Organization; IV. Naming Conventions Are Executable Documentation -> IV. Naming Conventions; V. Arrange-Act-Assert and Test Independence -> V. Test Anatomy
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

### VI. Controlled Mocking and Test Data
Teams MUST mock or stub only true external dependencies, nondeterministic time sources, and expensive infrastructure boundaries. Code owned by this repository, simple utilities, and core business rules MUST be exercised directly. Complex fixtures MUST be created through explicit factory helpers so test data remains readable and reusable. Rationale: over-mocking hides behavioral regressions, while disciplined factories keep task examples realistic.

### VII. Behavioral Quality Gates
Every automated test MUST validate observable behavior with meaningful assertions and MUST avoid tautologies, implementation-detail assertions, and private-state coupling. Unit tests SHOULD complete in under 1 second each, integration tests in under 5 seconds each, and any flaky or nondeterministic test MUST block completion until stabilized or removed. Mutation testing or equivalent assertion-strength review MUST achieve at least a 75% score for core business logic whenever a mutation tool is part of the selected stack. Rationale: high coverage without strong assertions creates false confidence.

### VIII. Tooling and Automation Enforcement
The default frontend stack for this repository is React with TypeScript, and plans MUST retain strict TypeScript checking unless an approved exception is documented. Feature plans MUST declare the concrete test runner, browser automation tool, linting tool, coverage tool, and mutation-analysis approach before implementation starts; pull requests MUST include the commands or CI jobs used to verify them. Rationale: this lab is intended to teach repeatable testing discipline, which requires explicit tooling and executable verification steps.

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

**Version**: 2.2.0 | **Ratified**: 2026-05-10 | **Last Amended**: 2026-05-12
