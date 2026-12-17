/**
 * Target-agnostic app configuration template.
 * Copy `projects/_template/` to `projects/<app-name>/` and replace with
 * your application's non-secret route paths and environment variable keys.
 */
module.exports = {
  appName: process.env.APP_NAME || 'example-app',
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  routes: {
    login: '/login',
    logout: '/logout',
  },
  apiEndpoints: {
    health: '/api/health',
  },
};
