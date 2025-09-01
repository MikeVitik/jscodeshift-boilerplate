/**
 * Linaria Decomission Transformer
 *
 * Transforms Linaria CSS-in-JS code to use native CSS Modules
 *
 * This is a stub implementation that will be expanded with actual transformation logic
 */

import { API, FileInfo, Options } from 'jscodeshift';

interface TransformOptions extends Options {
  // Future options for the transformer
  cssOutputDir?: string;
  useScssModules?: boolean;
  preserveClassNames?: boolean;
}

/**
 * Main transformer function
 * Currently a stub that performs no transformations
 */
export default function transformer(
  fileInfo: FileInfo,
  api: API,
  options: TransformOptions = {}
): string | undefined {
  const j = api.jscodeshift;
  const root = j(fileInfo.source);

  // TODO: Implement transformation logic
  // This will include:
  // 1. Finding Linaria imports (styled, css, cx from @linaria/core, @linaria/react)
  // 2. Extracting CSS styles from styled components and css`` template literals
  // 3. Generating CSS Module files
  // 4. Replacing Linaria code with CSS Module imports and className usage

  console.log(`Processing file: ${fileInfo.path}`);
  console.log('Options:', options);

  // For now, return source unchanged as this is just a stub
  return root.toSource({
    quote: 'single',
  });
}

// Export the module transform for jscodeshift compatibility
module.exports = transformer;
module.exports.default = transformer;
