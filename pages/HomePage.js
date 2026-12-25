class HomePage {
  constructor(page) {
    this.page = page;

    this.pageHeading = page.getByRole('heading', {
      name: 'FREIGHTLINER VEHICLE BOOKING SYSTEM',
      exact: true,
    });
    this.loginLink = page.getByRole('link', {
      name: 'LOGIN TO MY VBS',
      exact: true,
    });
    this.registerLink = page.getByRole('link', {
      name: 'REGISTER FOR VBS',
      exact: true,
    });
    this.faqLink = page.getByRole('link', { name: 'VBS FAQ', exact: true });
    this.terminalPerformanceLink = page.getByRole('link', {
      name: 'TERMINAL PERFORMANCE',
      exact: true,
    });
    this.feePaymentLink = page.getByRole('link', {
      name: 'FEE PAYMENT OVERVIEW',
      exact: true,
    });
    this.registrationGuideLink = page.getByRole('link', {
      name: 'How To Register User Guide',
      exact: true,
    });
    this.userGuideLink = page.getByRole('link', {
      name: 'VBS User Guide',
      exact: true,
    });
  }

  async goto() {
    await this.page.goto('/');
  }

  async getPageTitle() {
    return this.page.title();
  }
}

module.exports = { HomePage };
