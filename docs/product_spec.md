# Fitness App Product Specification

## Vision

A professional-grade fitness planning and tracking platform designed for serious lifters and trainers. It bridges the gap between detailed workout planning (Trainer/Web) and focused execution (Client/Mobile), improving on existing solutions by offering more granular control over supersets, variable rep targets, and progress analytics.

## Core Personas

1.  **The Trainer / Self-Coached Lifter**: Needs a desktop-class interface to plan complex mesocycles, duplicate weeks, and adjust programming based on data.
2.  **The Trainee**: Needs a friction-free mobile experience to log weights, see what's next, and visualize progress without navigating cluttered menus during a workout.

## Platforms

- **Web App**: Optimized for planning.
  - Drag-and-drop workout builder.
  - Calendar view for scheduling.
  - Analytics dashboard.
- **Mobile App (iOS/Android)**: Optimized for execution.
  - "Workout Mode" (large buttons, timer, next set indicators).
  - Quick logging.
  - Wearable integration.

## Key Features

### 1. Workout Planning (Web Primary)

- **Flexible Routines**: Support for Arnold Splits, PPL (Push/Pull/Legs), Full Body, and HIIT sessions.
- **Advanced Set Types**:
  - Supersets (linking exercises).
  - Drop sets.
  - Pyramid sets (variable reps vs weight).
- **Targeting**:
  - Set target duration (e.g., 60 mins).
  - Auto-calculate rest times to fit target duration.

### 2. Workout Execution (Mobile)

- **Session View**:
  - Current exercise focus.
  - Previous stats for this exercise (weight/reps) for quick reference.
  - Rest timer (auto-start option).
- **RPE/RIR Logging**: Log Rating of Perceived Exertion or Reps In Reserve.

### 3. Progress Tracking

- **Plateau Detection**: Alert when lifting the same weight for X sessions.
- **Volume Load**: Track total tonnage lifted per muscle group.
- **Body Metrics**: Weight, measurements (sync with HealthKit/Google Fit).

### 4. Integrations

- **Google Calendar**: Push scheduled workouts to user's calendar.
- **Health Aggregators**:
  - Google Fit (Android).
  - Apple Health (iOS).
  - Fitbit API.

## Design Philosophy (User Preferences)

- **Clean & Focused**: Avoid the clutter of "Gamification" if it distracts from the work.
- **Data-First**: Show the numbers that matter (last weight, goal reps).
- **Distraction Free**: No ads, no social feed unless opted in.

## Future Scope / Nice-to-Haves

- Video library for exercises.
- Client billing/management for trainers.
