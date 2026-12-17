const path = require('path');

/**
 * Shared BasePage providing common navigation and browser utilities.
 * Subclasses define all page-specific locators on `this.*` inside constructor(page).
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(relativePath = '/') {
    await this.page.goto(relativePath);
  }

  async saveDownload(triggerLocator, downloadDir = path.join(process.cwd(), 'test-results', 'downloads')) {
    const downloadPromise = this.page.waitForEvent('download');
    await triggerLocator.click();
    const download = await downloadPromise;
    const filePath = path.join(downloadDir, download.suggestedFilename());
    await download.saveAs(filePath);
    return filePath;
  }
}

module.exports = { BasePage };
