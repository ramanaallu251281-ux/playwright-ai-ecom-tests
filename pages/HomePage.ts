import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly heading: Locator;
  readonly status: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Playwright Test Application' });
    this.status = page.getByText('Ready for tests');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
