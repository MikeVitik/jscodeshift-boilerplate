/**
 * Tests for linaria-decomission transformer
 *
 * This is a basic smoke test to verify the testing infrastructure works
 * More comprehensive tests will be added as the transformer logic is implemented
 */

const { defineTest } = require('jscodeshift/dist/testUtils');

describe('linaria-decomission transformer', () => {
  // Basic smoke test using jscodeshift test utilities
  defineTest(__dirname, 'linaria-decomission', null, 'basic', {
    parser: 'tsx',
  });

  // Additional manual test to ensure transformer can be imported
  it('should export a function', () => {
    const transformer = require('../linaria-decomission');
    expect(typeof transformer).toBe('function');
    expect(typeof transformer.default).toBe('function');
  });

  // Test transformer with minimal input
  it('should handle empty source code', () => {
    const transformer = require('../linaria-decomission');
    const mockFileInfo = {
      path: 'test.tsx',
      source: '',
    };
    const mockAPI = {
      jscodeshift: require('jscodeshift').withParser('tsx'),
    };

    const result = transformer.default(mockFileInfo, mockAPI, {});
    expect(typeof result).toBe('string');
  });

  // Test transformer preserves source when no Linaria code is present
  it('should preserve source when no Linaria imports found', () => {
    const transformer = require('../linaria-decomission');
    const sourceCode = `
import React from 'react';

const Component = () => {
  return <div className="test">Hello World</div>;
};

export default Component;
`;

    const mockFileInfo = {
      path: 'test.tsx',
      source: sourceCode,
    };
    const mockAPI = {
      jscodeshift: require('jscodeshift').withParser('tsx'),
    };

    const result = transformer.default(mockFileInfo, mockAPI, {});
    expect(result).toContain('Hello World');
    expect(result).toContain('className="test"');
  });
});
