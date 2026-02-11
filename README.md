# House View

A modern React + TypeScript project scaffolded with Vite and Bun.

## Features

- **React 19**: Using the latest features of React.
- **Vite**: Ultra-fast frontend build tool.
- **TypeScript**: Type safety for your codebase.
- **Bun**: Fast JavaScript all-in-one toolchain.
- **ESLint & Prettier**: Code linting and formatting.
- **VSCode Ready**: Pre-configured debugging and settings.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.

### Installation

```bash
bun install
```

### Development

Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:5173`.

### Build

Build the project for production:

```bash
bun run build
```

The output will be in the `dist/` directory.

### Linting & Formatting

```bash
# Linting
bun run lint

# Formatting
bun x prettier --write .
```

## Debugging in VSCode

1.  Open the project in VSCode.
2.  Press `F5` or go to the "Run and Debug" view.
3.  Select "Launch Chrome against localhost".
4.  Make sure the dev server is running (`bun dev`).

## Project Structure

- `src/`: Source code.
- `public/`: Static assets.
- `.vscode/`: VSCode configuration for debugging and settings.
- `eslint.config.js`: ESLint configuration.
- `.prettierrc`: Prettier configuration.
- `vite.config.ts`: Vite configuration.
- `tsconfig.json`: TypeScript configuration.
