# Fitness App Architecture

## 1. Stack Overview

- **Monorepo**: Nx (Existing)
- **Mobile App (Client)**: React Native (Expo SDK 50+) -> `@fitness-planner/mobile`
- **Web Portal (Trainer)**: React (Next.js) -> `@fitness-planner/portal`
- **Shared Logic**: Nx Libraries (`libs/`)
  - `libs/data-access`: Supabase hooks/clients.
- **UI Libraries**:
  - **Web**: `shadcn/ui` + Tailwind CSS.
  - **Mobile**: NativeWind (Tailwind-like) + Custom Components.
- **Backend**: Supabase.

## 2. Platform Strategy

**Decision: Split Apps**
We will separate the "Planner" and "Runner" into distinct applications to maximize platform strengths.

- **Web Portal (Trainer)**:
  - **Tech**: Next.js (App Router).
  - **UI System**: `shadcn/ui` (Radix UI + Tailwind).
  - **Focus**: Large screen, keyboard/mouse optimization.
  - **Capabilities**: Drag-and-drop workout builder, complex analytics dashboards, calendar management.
  - **Advantage**: leveraging `shadcn/ui` provides accessible, high-quality desktop components out of the box.

- **Mobile App (Client)**:
  - **Tech**: Expo (React Native).
  - **Focus**: Touch optimization, offline resilience.
  - **Capabilities**: Workout execution, stopwatch, quick logging, push notifications.
  - **Advantage**: Truly native feel, performance.

## 3. Data Model (Schema)

### Users

- `id` (UUID, PK) -> Auth
- `email`
- `full_name`
- `role` (trainer | client)

### Exercises

- `id` (UUID, PK)
- `name` (e.g., "Bench Press")
- `category` (Barbell, Dumbbell, Machine, Bodyweight)
- `primary_muscle` (Chest, Back, Legs...)
- `video_url` (optional)

### Workout_Templates (The "Plan")

- `id` (UUID)
- `name` (e.g., "Arnold Split - Chest/Back")
- `description`
- `estimated_duration_min` (e.g., 60)
- `created_by` (User ID)

### Template_Exercises

- `id`
- `template_id` (FK)
- `exercise_id` (FK)
- `order_index` (0, 1, 2...)
- `superset_group_id` (Nullable UUID - if distinct valid exercises share this, they are supersetted)
- `target_sets` (int)
- `target_reps` (string, e.g., "8-12", "Failure")
- `target_rpe` (float)

### Workouts (The "Log")

- `id` (UUID)
- `user_id` (Who performed it)
- `template_id` (Nullable, if based on a plan)
- `start_time` (Timestamp)
- `end_time` (Timestamp)
- `status` (in_progress, completed, canceled)

### Workout_Sets (Actual Data)

- `id`
- `workout_id`
- `exercise_id`
- `set_number`
- `weight_kg`
- `reps`
- `rpe`
- `completed_at` (Timestamp)

## 4. Key Technical Challenges & Solutions

### Offline Support / Sync

- **Initial Phase**: "Cloud First". App requires internet to load plans. React Query caches data for resilience during flaky connections.
- **Future**: integrate `expo-sqlite` or WatermelonDB if "Basement Gym" (zero signal) usage becomes a blocker.

### Drag-and-Drop Planning (Web)

- Use `dnd-kit` or `react-beautiful-dnd` (compatible with React Native Web?) or standard HTML5 DnD for Web-only views.

### Integrations

- **Google Fit / HealthKit**: Use `react-native-health` (works on both iOS/Android).
- **Calendar**: Use `expo-calendar` to push events to the device's native calendar.

## 5. Development Phase 1 (MVP)

1.  **Setup Supabase Project** & Auth.
2.  **Schema Migration**: Create tables.
3.  **Exercise Library**: Seed basic data.
4.  **Planner UI (Web)**: Create a workout template.
5.  **Runner UI (Mobile)**: Fetch template, log sets, save history.
