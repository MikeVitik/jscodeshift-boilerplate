/**
 * Tests for linaria-decomission transformer
 *
 * This is a basic smoke test to verify the testing infrastructure works
 * More comprehensive tests will be added as the transformer logic is implemented
 */

const { defineTest } = require('jscodeshift/dist/testUtils');

describe('jscodeshift-boilerplate transformer', () => {
  // Basic smoke test using jscodeshift test utilities
  defineTest(__dirname, 'transformer', null, 'basic', {
    parser: 'tsx',
  });
});
