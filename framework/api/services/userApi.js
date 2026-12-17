/**
 * Starter API Service Object following the Service Object Model convention:
 * receives APIRequestContext (or ApiClient) and returns raw APIResponse.
 */
class UserApi {
  constructor(request) {
    this.request = request;
    this.createEndpoint = '/api/createAccount';
    this.updateEndpoint = '/api/updateAccount';
    this.deleteEndpoint = '/api/deleteAccount';
  }

  async createUser(user) {
    return await this.request.post(this.createEndpoint, { form: user });
  }

  async updateUser(user) {
    return await this.request.put(this.updateEndpoint, { form: user });
  }

  async deleteUser({ email, password }) {
    return await this.request.delete(this.deleteEndpoint, { form: { email, password } });
  }
}

module.exports = { UserApi };
