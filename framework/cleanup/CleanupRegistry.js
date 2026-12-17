/**
 * Tracks created test resources and tears them down in reverse creation order
 * (LIFO) inside fixture teardown so dependent child records are deleted first.
 */
class CleanupRegistry {
  constructor() {
    this.tasks = [];
  }

  register(label, teardownFn) {
    if (typeof teardownFn !== 'function') {
      throw new TypeError(`Cleanup task "${label}" must provide a teardown function`);
    }
    this.tasks.push({ label, teardownFn });
  }

  async cleanupAll() {
    const errors = [];
    while (this.tasks.length > 0) {
      const { label, teardownFn } = this.tasks.pop();
      try {
        await teardownFn();
      } catch (error) {
        errors.push(`[${label}] ${error.message}`);
      }
    }
    if (errors.length > 0) {
      throw new Error(`Cleanup failures:\n${errors.join('\n')}`);
    }
  }
}

module.exports = { CleanupRegistry };
