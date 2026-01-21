---
description: High-level overview and context of the project.
---

# Project Context: Demogorgon (Fitness App)

## Overview

This is a monorepo workspace for a fitness tracking application. It is built using React Native (Expo) and Nx.

## Architecture

- **Monorepo**: Managed by Nx.
- **Frontend**: React Native with Expo (Managed Workflow).
- **State Management**: Zustand (implied from package.json).
- **Navigation**: Expo Router (implied from package.json).

## Directory Structure

- `apps/`: Contains the main application entry points.
  - `fitness-app/`: The primary mobile application.
- `libs/`: Shared libraries.
  - `ui/`: Reusable UI components.
  - `features/`: Feature-specific logic and views.
  - `data-access/`: API clients, types, and state management stores.

## Key Decisions

- **Mobile-First**: The primary target is mobile (iOS/Android). Web support is secondary.
- **Offline-First**: The app should support offline functionality where possible (future requirement).
