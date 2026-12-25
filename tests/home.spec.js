const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Freightliner Vehicle Booking System landing page', () => {
  test('displays the page title, heading, and primary actions', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    expect(await homePage.getPageTitle()).toBe('Freightliner Port Manager');
    await expect(homePage.pageHeading).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.registerLink).toBeVisible();
  });

  test('provides the expected destinations for primary links and user guides', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await expect(homePage.loginLink).toHaveAttribute(
      'href',
      /^https:\/\/freightliner\.uatemodal\.com(?:\/|\?)/,
    );
    await expect(homePage.registerLink).toHaveAttribute(
      'href',
      /^https:\/\/pe1account\.uatemodal\.com\/Registration\/Registration\/Index(?:\?|$)/,
    );
    await expect(homePage.faqLink).toHaveAttribute('href', 'docs/VBS-FAQ.pdf');
    await expect(homePage.feePaymentLink).toHaveAttribute('href', 'docs/VBS-Fees.pdf');
    await expect(homePage.terminalPerformanceLink).toHaveAttribute(
      'href',
      'https://www.gwportal.co.uk/',
    );
    await expect(homePage.registrationGuideLink).toHaveAttribute(
      'href',
      'docs/Freightliner VBS Registration Guide  11-02-26.pdf',
    );
    await expect(homePage.userGuideLink).toHaveAttribute(
      'href',
      'docs/Freightliner VBS User Guide 11-02-26.pdf',
    );
  });
});
