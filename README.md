# Login Form Project

A React (Vite) login form with client-side validation, built with Reactstrap/Bootstrap, plus Cypress end-to-end tests.

## Features

- `Login.jsx` — email, password, and "I agree to terms" checkbox
  - Email format validation (regex)
  - Strong password validation (min 8 chars, upper + lower + digit + special char)
  - Terms checkbox required
  - Sign In button disabled until the whole form is valid
  - Inline error messages via Reactstrap `FormFeedback`
- `Success.jsx` — placeholder page shown after a valid submit
- Cypress e2e tests covering:
  - (a) successful submit → navigates to `/success`
  - (b) invalid email → 1 error shown, button disabled
  - (b) invalid email + invalid password → 2 errors shown
  - (b) valid email/password but terms unchecked → button disabled

## Getting started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

## Running the Cypress tests

Cypress's binary needs to be downloaded once (this sandbox couldn't reach
`download.cypress.io`, so run this locally):

```bash
npm install       # if not already run
npx cypress install   # downloads the Cypress binary if needed
```

Then, with the dev server running in one terminal (`npm run dev`), open a second
terminal and run:

```bash
npm run cypress:open   # interactive runner
# or
npm run cypress:run    # headless run
```

## Project structure

```
src/
  components/
    Login.jsx
    Success.jsx
  App.jsx
  main.jsx
cypress/
  e2e/
    login.cy.js
  support/
cypress.config.js
index.js   # <- put your GitHub repo URL here before submitting
```

## Before submitting

1. Push this project to a **public** GitHub repository.
2. Update `index.js` at the project root with your repo's URL.
3. Make sure your commit history includes (at least):
   - project setup
   - Login + Success pages
   - form validations
   - Cypress tests
