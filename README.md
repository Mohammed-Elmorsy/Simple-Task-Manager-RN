# Task Manager

A simple React Native task management app built with Expo and TypeScript.

## Features

- **Add Task**: Create new tasks with a multi-line text input
- **Mark Complete**: Toggle tasks as complete with visual feedback (strikethrough, checkbox)
- **Delete Task**: Remove tasks from the list
- **Task Counter**: See progress with "X of Y completed" display
- **Modern Card UI**: Tasks displayed in beautiful shadow cards
- **Empty State**: Friendly message when no tasks exist
- **Keyboard Handling**: Tap outside to dismiss, Enter to submit

## Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Mohammed-Elmorsy/Simple-Task-Manager-RN.git
   cd Simple-Task-Manager-RN
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on your preferred platform:
   ```bash
   npm run android   # Android emulator/device
   npm run ios       # iOS simulator (macOS only)
   npm run web       # Web browser
   ```

## Project Structure

```
Simple-Task-Manager-RN/
├── App.tsx                 # Main app with state management
├── types/
│   └── Task.ts             # Task interface
├── components/
│   ├── AddTask.tsx         # Multi-line input + add button
│   ├── TaskItem.tsx        # Task card with checkbox & delete
│   ├── TaskList.tsx        # FlatList of task cards
│   └── Logo.tsx            # App logo component
├── assets/                 # App icons and images
├── app.json                # Expo configuration
└── package.json
```

## Technical Decisions

### State Management
Uses React's built-in `useState` hook for local component state. This keeps the app simple and demonstrates understanding of React fundamentals without over-engineering.

### TypeScript
Provides type safety and better developer experience with autocomplete and error catching at compile time.

### Component Architecture
- **Separation of concerns**: Each component has a single responsibility
- **Props-based communication**: Parent (App.tsx) manages state, children receive data via props
- **Reusable components**: TaskItem and TaskList can be easily extended

### UI/UX Decisions
- **Card-based design**: Modern shadow cards for each task
- **Visual feedback**: Completed tasks show strikethrough, opacity change, and filled checkbox
- **Keyboard UX**: Tap outside to dismiss, Enter key submits task
- **Responsive layout**: Works on all screen sizes

## Third-Party Libraries

| Library | Purpose |
|---------|---------|
| `expo` | React Native development framework |
| `react-native-safe-area-context` | Safe area handling for notches and status bars |
| `expo-status-bar` | Status bar configuration |

## Usage

1. **Add a task**: Type a description and tap "Add Task" (or press Enter)
2. **Complete a task**: Tap the circular checkbox on the left
3. **Delete a task**: Tap the red "✕" button on the right
4. **Dismiss keyboard**: Tap anywhere outside the input field

## License

MIT
