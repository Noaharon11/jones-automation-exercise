import { expect, test } from '@playwright/test';

const formData = {
  name: 'Noa Aharon',
  email: 'noa.aharon@example.com',
  phone: '0526384448',
  company: 'Automation Exercise',
  website: 'https://www.google.com',
  numberOfEmployees: '51-500',
};

test('submits a callback request successfully', async ({ page }) => {
  await page.goto('https://test.netlify.app/');

  await page.getByRole('textbox', { name: 'Name *' }).fill(formData.name);
  await page.getByRole('textbox', { name: 'Email *' }).fill(formData.email);
  await page.getByRole('textbox', { name: 'Phone *' }).fill(formData.phone);
  await page.getByRole('textbox', { name: 'Company' }).fill(formData.company);
  await page.getByRole('textbox', { name: 'Website' }).fill(formData.website);

  await page
    .getByLabel('Number of Employees')
    .selectOption(formData.numberOfEmployees);

  const submitButton = page.getByRole('button', {
    name: 'Request a call back',
  });

  await expect(submitButton).toBeVisible();
  await expect(submitButton).toBeEnabled();

  await page.screenshot({
    path: 'screenshots/before-submission.png',
    fullPage: true,
  });

  await submitButton.click();

  await expect(page.getByText(/thank you/i)).toBeVisible();

  console.log('Successfully reached the thank-you page.');
});