# SauceDemo Playwright Automation

**Name:** Muhammad Ali Zahid
**Student ID:** SE-231092

Automated UI tests for [saucedemo.com](https://www.saucedemo.com) written with [Playwright](https://playwright.dev), covering basic login/cart/checkout/sort flows (Part A) and a Page Object Model refactor of the login flow (Part B).

## How to run the tests

```
npm install
npx playwright install
npx playwright test
```

To view the HTML report after a run:

```
npx playwright show-report
```

## Project structure

```
.
├── pages/
│   └── LoginPage.js        # Page Object Model class for the login page
├── tests/
│   ├── part-a-basics.spec.js     # Part A: 6 core automation tests
│   └── part-b-pom-login.spec.js  # Part B: login tests using LoginPage
├── playwright.config.js
├── package.json
└── README.md
```
