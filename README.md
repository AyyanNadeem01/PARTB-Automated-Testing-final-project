# Part B – Cypress End-to-End Testing

## Overview
This project implements End-to-End (E2E) testing using Cypress on the SauceDemo web application.

Website: https://www.saucedemo.com/

## Technology Used
- Cypress
- JavaScript
- Node.js
- npm

## Project Structure
- `cypress/e2e/login.cy.js` – Login test cases
- `cypress/e2e/navigation.cy.js` – Navigation test cases
- `cypress/e2e/form.cy.js` – Checkout form test
- `cypress/e2e/assertions.cy.js` – Assertions, negative assertions, aliases and beforeEach hook
- `cypress/e2e/custom-commands.cy.js` – Custom command testing
- `cypress/support/commands.js` – Reusable custom commands

## How to Run

Install dependencies:

```bash
npm install
```

Open Cypress:

```bash
npx cypress open
```

Run all tests in headless mode:

```bash
npx cypress run
```

## Task 1 – UI Test Suite
Implemented valid login, invalid login, navigation and checkout form test cases.

## Task 2 – Assertions, Aliases and Custom Commands
Implemented three assertion types, a negative assertion, alias practice, a reusable login custom command and a beforeEach hook.

## Reflection
One challenge was understanding the difference between text assertions and attribute assertions. The login button on SauceDemo is an input element, so its displayed label is stored in its value attribute rather than as text. I resolved this by using the have.attr assertion. I also learned how aliases can reuse elements and how custom commands reduce repeated code. The beforeEach hook helped make test execution more organised.
