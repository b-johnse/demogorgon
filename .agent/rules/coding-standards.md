---
description: Coding standards and best practices for the workspace.
---

# Workspace Coding Standards

These rules apply to all code generated or modified in this workspace.

## Core Principles

1.  **Single Responsibility Principle (SRP)**: Each component, function, or hook should do exactly one thing.
2.  **DRY (Don't Repeat Yourself)**: Extract common logic into custom hooks or utility functions.
3.  **KISS (Keep It Simple, Stupid)**: Avoid over-engineering. Write code that is easy to read and understand.
4.  **Behavior Driven Development (BDD)**: Write tests that describe the behavior of the application from the user's perspective.

## Technology Stack & Best Practices

### TypeScript

- **Strict Typing**: Always use strict typing. Avoid `any` at all costs.
- **Interfaces**: Use `interface` for object definitions and `type` for unions/intersections.
- **Explicit Returns**: Define explicit return types for functions, especially API calls and hooks.

### React Native

- **Functional Components**: Use functional components with Hooks.
- **Hooks**:
  - Use `useMemo` and `useCallback` for expensive calculations or function props passed to children.
  - Create custom hooks for logic separation.
- **Styling**: Use `nativewind` (Tailwind CSS) for styling components.
- **Platform Specifics**: Handle Android/iOS differences gracefully using `Platform` API or `.ios.js`/`.android.js` extensions.

### Tailwind CSS (NativeWind)

- **Utility-First**: Use utility classes for styling.
- **Sorting**: Group related utility classes (e.g., layout, spacing, typography).
- **Consistency**: Use the design system's color palette and spacing scale.

### Jest (Testing)

- **BDD Style**: Use `describe`, `it`, and `expect` to structure tests.
- **Components**: Test component rendering and user interactions using `@testing-library/react-native`.
- **Mocking**: Mock external dependencies and API calls. Keep mocks close to the tests or in a `__mocks__` directory.
- **Coverage**: Aim for high test coverage on core business logic.

## Code Structure

- **Shared UI**: Place reusable UI components in `libs/ui`.
- **Features**: Group feature-specific code in `libs/features`.
- **Data Access**: API calls and state management should reside in `libs/data-access`.
