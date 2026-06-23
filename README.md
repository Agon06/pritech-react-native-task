# PRITECH Task Management App

A simple task management app built with Expo, React Native, TypeScript, Zustand, React Navigation, AsyncStorage, Axios, and NativeWind.

## What I built

This project includes the full task flow requested in the assignment:

- task list screen
- add task screen
- task details screen
- create a new task
- mark task as `completed` or `pending`
- delete a task
- search tasks by title
- filter tasks by status
- empty state when no tasks match
- starter tasks loaded from API
- local persistence with AsyncStorage

## Work completed

During implementation I finished these parts:

1. Set up navigation between Home, Add Task, and Task Detail screens.
2. Created reusable UI components for buttons, inputs, badges, and task cards.
3. Added Zustand store logic for create, delete, toggle status, filtering, and search.
4. Loaded 5 starter tasks from JSONPlaceholder on first app launch.
5. Saved tasks locally with AsyncStorage so they remain after refresh/restart.
6. Styled the app for a cleaner modern layout on both mobile and web.
7. Improved the web task list scrolling and task card layout for better usability.

## Tech stack

- Expo
- React Native
- TypeScript
- Zustand
- React Navigation
- AsyncStorage
- Axios
- NativeWind

## Task model

Each task contains:

- `id: string`
- `title: string`
- `description: string`
- `status: "completed" | "pending"`
- `createdAt: string`

## Project structure

```text
src/
  components/
  navigation/
  screens/
  store/
  types/
  utils/
```

## How to start the project

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm start
```

3. Run the web version:

```bash
npm run web
```

4. Optional type check:

```bash
npm run typecheck
```

## Useful scripts

- `npm start` - starts Expo
- `npm run web` - opens the web build through Expo
- `npm run android` - starts Android target
- `npm run ios` - starts iOS target
- `npm run typecheck` - runs TypeScript checks

## Technical notes

- Global state is managed with Zustand.
- Initial tasks are fetched from `https://jsonplaceholder.typicode.com/todos?_limit=5`.
- Starter tasks are fetched only if there are no saved local tasks.
- Local persistence is handled with AsyncStorage.
- NativeWind is configured for Expo web and native styling.

## Notes

- Tasks stay saved locally after restart.
- The app works for both web preview and native Expo flow.
