# jscodeshift-boilerplate

A boilerplate project for creating jscodeshift transformers with TypeScript support.

## Features

- TypeScript support with strict type checking
- Jest testing framework with jscodeshift test utilities
- ESLint and Prettier configuration
- Example transformer with test fixtures
- Build system with tsconfig

## Project Structure

```
transforms/
├── transformer.ts          # Main transformer implementation
├── __tests__/             # Test files
│   └── transformer.test.ts
└── __testfixtures__/      # Test input/output fixtures
    ├── basic.input.tsx
    └── basic.output.tsx
```

## Development

### Setup

```bash
npm install
```

### Running Tests

```bash
npm test
```

### Building

```bash
npm run build
```

### Linting

```bash
npm run lint
npm run lint:fix
```

## Example Transformer

The included `transformer.ts` demonstrates basic jscodeshift usage:

- Renames identifiers (e.g., `ComponentBefore` → `ComponentAfter`)
- Uses AST-based transformations
- Includes comprehensive test coverage

## Usage

To use this boilerplate for your own transformer:

1. Copy this repository
2. Update `transformer.ts` with your transformation logic
3. Add test fixtures in `__testfixtures__/`
4. Update tests in `__tests__/`
5. Modify `package.json` with your project details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for your changes
5. Run the test suite
6. Submit a pull request

## License

MIT - See [LICENSE](LICENSE) file for details.

## Inspiration

This project structure is inspired by [react-codemod](https://github.com/reactjs/react-codemod).
