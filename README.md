# Student Permission Checker Template

Website-first mini project for teaching AI-assisted software development with GitHub Codespaces.

## What You Will Build

1. A simple web page for checking student permission
2. An API endpoint: GET /students/:id/permission
3. Unit and API tests
4. A PR-based submission workflow

## Repository Structure

- frontend/: static web page (UI)
- backend/: API server and business rules
- tests/: unit and API test files
- .devcontainer/: Codespaces setup
- .github/workflows/: CI test workflow

## Prerequisites

1. Node.js 20+
2. npm
3. GitHub account (for Codespaces and Pull Requests)

## Quick Start (Codespaces)

1. Open this repository in GitHub Codespaces.
2. Install dependencies:

```bash
npm install
```

3. Start the app:

```bash
npm start
```

4. Open forwarded port 3000.
5. Open the page in browser and test sample IDs.

## Quick Start (Local)

```bash
npm install
npm start
```

Open: http://localhost:3000

## Run Tests

```bash
npm test
```

Expected result:
- 2 test suites passed
- 9 tests passed

## API Contract

Endpoint:
- GET /students/:id/permission

Response states:
- active -> can_access: true
- suspended -> can_access: false
- not_found -> can_access: false
- invalid_id -> HTTP 400

## Sample IDs

- 65010001 -> active
- 65010002 -> suspended
- 65019999 -> not_found
- abc -> invalid_id

## Suggested Branch and PR Workflow

1. Create a branch from main.
2. Commit in small steps.
3. Push branch and open Pull Request.
4. Include test evidence in PR description.

Suggested commit labels:
- feat(ui)
- feat(api)
- test(api)
- fix(debug)

## Student Submission Checklist

Before opening a Pull Request, confirm all items below:

- [ ] UI page loads and works on port 3000
- [ ] Student ID input and Check Permission button are implemented
- [ ] API endpoint GET /students/:id/permission returns expected states
- [ ] Invalid ID case returns HTTP 400
- [ ] Tests pass with npm test
- [ ] Commit history is clear and split into small steps
- [ ] PR description includes summary, test evidence, and known risks

test taweesak-sam