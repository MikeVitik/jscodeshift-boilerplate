// Jest setup file for jscodeshift testing
// This file sets up the test environment for codemod transformations

// Import test utilities
const { defineTest } = require('jscodeshift/dist/testUtils');

// Global test configuration
beforeEach(() => {
  // Reset any global state between tests
});

// Helper function to create test scenarios for multiple cases
export function defineTestsForTransform(
  transformName: string,
  testCases: string[]
) {
  const fixturesDir = `transforms/__testfixtures__/${transformName}`;

  testCases.forEach(testCase => {
    defineTest(__dirname, `../${fixturesDir}`, transformName, null, testCase, {
      parser: 'tsx',
    });
  });
}
