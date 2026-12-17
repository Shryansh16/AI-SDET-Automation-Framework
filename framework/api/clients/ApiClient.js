/**
 * Thin APIRequestContext wrapper providing optional bearer auth and uniform
 * request options while always returning the raw Playwright APIResponse.
 */
class ApiClient {
  constructor(request, defaultHeaders = {}) {
    this.request = request;
    this.defaultHeaders = { ...defaultHeaders };
  }

  setBearerToken(token) {
    if (!token) {
      delete this.defaultHeaders.Authorization;
      return;
    }
    this.defaultHeaders.Authorization = `Bearer ${token}`;
  }

  mergeOptions(options = {}) {
    return {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...(options.headers || {}),
      },
    };
  }

  async get(endpoint, options = {}) {
    return await this.request.get(endpoint, this.mergeOptions(options));
  }

  async post(endpoint, options = {}) {
    return await this.request.post(endpoint, this.mergeOptions(options));
  }

  async put(endpoint, options = {}) {
    return await this.request.put(endpoint, this.mergeOptions(options));
  }

  async patch(endpoint, options = {}) {
    return await this.request.patch(endpoint, this.mergeOptions(options));
  }

  async delete(endpoint, options = {}) {
    return await this.request.delete(endpoint, this.mergeOptions(options));
  }
}

module.exports = { ApiClient };
