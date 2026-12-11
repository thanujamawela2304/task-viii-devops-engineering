# Lahti Experience Hub – Unit Testing

[![Coverage Status](https://coveralls.io/repos/github/thanujamawela2304/task-viii-devops-engineering/badge.svg?branch=main)](https://coveralls.io/github/thanujamawela2304/task-viii-devops-engineering?branch=main)

## About the Project

This project is part of Exercise VIII – Deployment in the DevOps Engineering course.

The selected application concept is **Lahti Experience Hub**, a multi-purpose entertainment, events and wellness platform in Lahti, Finland.

The project focuses on testing JavaScript utility functions that could be useful for customer details, bookings, service categories and pricing.

## Testing Tools

- JavaScript
- Node.js
- Vitest
- GitHub Actions
- Coveralls

## Selected Functions

Unit tests were written for 10 selected functions:

1. `isEmail()`
2. `isEmptyString()`
3. `isInteger()`
4. `inRange()`
5. `isBefore()`
6. `isAfter()`
7. `isSameDay()`
8. `groupBy()`
9. `partition()`
10. `multiply()`

## Running the Tests

Install the dependencies:

```bash
npm install
```

Run the unit tests:

```bash
npm test
```

Run the tests with coverage:

```bash
npm run coverage
```

## GitHub Actions

GitHub Actions is configured to run the unit tests automatically when code is pushed to the main branch or when a pull request is created.

## Test Coverage

Test coverage is reported through Coveralls.

[View Coveralls Report](https://coveralls.io/github/thanujamawela2304/task-viii-devops-engineering)

## Issues Found

During testing, several issues were found and documented in the GitHub Issues section. The affected functions were corrected and tested again.

## Project Status

The selected functions have been tested successfully. The GitHub Actions workflow runs successfully, and the coverage report is available through Coveralls.
