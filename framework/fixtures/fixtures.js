const { test: baseTest, expect } = require('@playwright/test');
const { ApiClient } = require('../api/clients/ApiClient');
const { UserApi } = require('../api/services/userApi');
const { BasePage } = require('../ui/pages/BasePage');
const { LoginPage } = require('../ui/pages/login_Page');
const { CleanupRegistry } = require('../cleanup/CleanupRegistry');
const { analyzeAxe } = require('../accessibility/a11yScanner');

const test = baseTest.extend({
  cleanupRegistry: async ({}, use) => {
    const registry = new CleanupRegistry();
    try {
      await use(registry);
    } finally {
      await registry.cleanupAll();
    }
  },

  axe: async ({ page }, use, testInfo) => {
    await use(async (opts = {}) => await analyzeAxe(page, testInfo, opts));
  },

  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  userApi: async ({ apiClient }, use) => {
    await use(new UserApi(apiClient));
  },
});

module.exports = { test, expect };
