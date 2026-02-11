# House View 360 - Project Context

This document provides essential context and instructions for the Gemini AI agent to assist in developing the **House View 360** project.

## Project Overview
**House View 360** is a modern, static web application designed for showcasing real estate interior designs using 360-degree panoramic images. It provides an immersive experience with full-screen capabilities and informative metadata for each showcased space.

### Main Technologies
- **Framework**: React 19 (TypeScript)
- **Build Tool**: Vite 8 (Beta)
- **Runtime & Package Manager**: Bun
- **360 Engine**: [Pannellum](https://pannellum.org/) (UMD integrated via window global)
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` plugin)
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Building and Running
The project uses **Bun** exclusively for all operations.

- **Development Server**: `bun dev` (runs at `http://localhost:5173`)
- **Production Build**: `bun run build` (outputs to `dist/`)
- **Linting**: `bun run lint` (ESLint)
- **Formatting**: `bun x prettier --write .`
- **Preview Build**: `bun run preview`

## Project Structure
- `src/components/`: Reusable React components.
  - `PanoramaViewer.tsx`: The core wrapper for the Pannellum 360 engine.
- `src/pages/`: Page-level components.
- `src/hooks/`: Custom React hooks.
- `src/utils/`: Helper functions.
- `src/types/`: TypeScript type definitions.
- `@/`: Path alias configured to point to `src/`.

## Development Conventions
- **Tooling**: Adhere to ESLint and Prettier configurations.
- **Styling**: Use Tailwind CSS v4 classes.
- **State Management**: Prefer React's built-in `useState` and `useRef` for component-level logic.
- **Pannellum Integration**:
  - Pannellum is loaded as a global via `import 'pannellum'`.
  - Use `window.pannellum` to access the viewer API inside `useEffect`.
  - Always clean up the viewer instance using `viewer.destroy()` in the `useEffect` cleanup function.
- **Path Aliases**: Always use `@/` for imports within the `src` directory.

## Debugging
- Pre-configured VSCode debugging is available. Use the **"Launch Chrome against localhost"** configuration.
- Ensure the dev server (`bun dev`) is running before starting the debugger.

## TODOs / Next Steps
- [ ] Implement multi-scene navigation (Virtual Tour).
- [ ] Add Hotspots support for interactive elements.
- [ ] Implement a gallery/selector for different rooms.
- [ ] Optimize mobile responsiveness for the custom UI overlays.
