# Linaria Decomission

A codemod tool to migrate from [Linaria](https://github.com/callstack/linaria) CSS-in-JS to native CSS Modules.

## Installation

```bash
npm install -g linaria-decomission
```

## Usage

```bash
linaria-decomission linaria-decomission <path> [options]
```

### Options

- `--dry` - Dry run (shows what would be changed without making changes)
- `--print` - Print transformed files to stdout
- `--parser <parser>` - Parser to use (babel|babylon|flow|ts|tsx) [default: tsx]
- `--extensions` - File extensions to transform [default: .ts,.tsx]
- `--ignore-pattern` - Ignore files that match this pattern

### Examples

```bash
# Transform all files in src/ directory
linaria-decomission linaria-decomission src/

# Dry run to see what would be changed
linaria-decomission linaria-decomission src/ --dry

# Transform specific file types
linaria-decomission linaria-decomission src/ --extensions .ts,.tsx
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

## Transformer Status

🚧 **Currently in development** - The transformer is a stub implementation and needs to be completed with actual transformation logic.

### Planned Features

- Transform `styled` components from `@linaria/react` to CSS Modules
- Transform `css` template literals from `@linaria/core` to CSS Modules
- Transform `cx` utility function usage
- Generate corresponding `.module.css` files
- Update import statements and className usage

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
