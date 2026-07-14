# Jones Automation Exercise

This repository contains my solution for the Jones Automation Engineer home assignment.

## Project Structure

- `tests/contact-form.spec.ts` – Playwright automation test
- `screenshots/` – Screenshot captured before submitting the form
- `ANSWERS.md` – Written answers to the exercise questions

## Requirements

- Node.js
- Playwright

## Installation

```bash
npm install
```

## Run the Test

```bash
npx playwright test tests/contact-form.spec.ts --project=chromium
```

## Technologies

- TypeScript
- Playwright
- Node.js


## Notes

The automation follows the required flow:

- Fill in the form
- Select the number of employees
- Capture a screenshot before submission
- Submit the form
- Verify the thank-you page
- Log a success message to the console