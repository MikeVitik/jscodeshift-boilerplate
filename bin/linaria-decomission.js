#!/usr/bin/env node

/**
 * Linaria Decomission CLI
 *
 * Command-line interface for running Linaria to CSS Modules codemods
 * Based on react-codemod structure
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const transformsDir = path.join(__dirname, '..', 'transforms');
const availableTransforms = ['linaria-decomission'];

function showHelp() {
  console.log(`
Linaria Decomission - Transform Linaria CSS-in-JS to CSS Modules

Usage:
  npx linaria-decomission <transform> <path> [options]

Available transforms:
  ${availableTransforms.join('\n  ')}

Options:
  --dry              Dry run (no changes, just show what would be changed)
  --print            Print transformed files to stdout
  --parser <parser>  Parser to use (babel|babylon|flow|ts|tsx) [default: tsx]
  --extensions       File extensions to transform [default: .ts,.tsx]
  --ignore-pattern   Ignore files that match this pattern
  --help             Show this help message

Examples:
  linaria-decomission linaria-decomission src/
  linaria-decomission linaria-decomission src/ --dry
  linaria-decomission linaria-decomission src/ --parser tsx

For more information, visit: https://github.com/your-repo/linaria-decomission
`);
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }

  const [transformName, targetPath, ...options] = args;

  if (!transformName) {
    console.error('Error: Transform name is required');
    showHelp();
    process.exit(1);
  }

  if (!targetPath) {
    console.error('Error: Target path is required');
    showHelp();
    process.exit(1);
  }

  if (!availableTransforms.includes(transformName)) {
    console.error(`Error: Unknown transform "${transformName}"`);
    console.error(`Available transforms: ${availableTransforms.join(', ')}`);
    process.exit(1);
  }

  const transformPath = path.join(transformsDir, `${transformName}.js`);

  if (!fs.existsSync(transformPath)) {
    console.error(`Error: Transform file not found: ${transformPath}`);
    process.exit(1);
  }

  // Default options
  const parser = options.includes('--parser')
    ? options[options.indexOf('--parser') + 1] || 'tsx'
    : 'tsx';

  const extensions = options.includes('--extensions')
    ? options[options.indexOf('--extensions') + 1] || '.ts,.tsx'
    : '.ts,.tsx';

  // Build jscodeshift command
  const jscodeshiftCmd = [
    'npx jscodeshift',
    `--transform=${transformPath}`,
    `--parser=${parser}`,
    `--extensions=${extensions}`,
    targetPath,
  ];

  // Add additional options
  if (options.includes('--dry')) {
    jscodeshiftCmd.push('--dry');
  }

  if (options.includes('--print')) {
    jscodeshiftCmd.push('--print');
  }

  if (options.includes('--ignore-pattern')) {
    const pattern = options[options.indexOf('--ignore-pattern') + 1];
    if (pattern) {
      jscodeshiftCmd.push(`--ignore-pattern=${pattern}`);
    }
  }

  console.log(`Running transform: ${transformName}`);
  console.log(`Target path: ${targetPath}`);
  console.log(`Command: ${jscodeshiftCmd.join(' ')}`);
  console.log('');

  try {
    execSync(jscodeshiftCmd.join(' '), {
      stdio: 'inherit',
      cwd: process.cwd(),
    });
  } catch (error) {
    console.error('Transform failed:', error.message);
    process.exit(1);
  }
}

main();
