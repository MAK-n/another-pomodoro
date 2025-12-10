# Pomodoro Timer Application

A beautiful, playful Pomodoro Timer application built with React and Vite. Stay focused, track your productivity, and manage your tasks all in one place!

## Features

### 🍅 Pomodoro Timer (Home Page)
- **Timer Functionality**: Switch between Pomodoro (25 min), Short Break (5 min), and Long Break (15 min)
- **Customizable Durations**: Adjust timer lengths to fit your workflow
- **Visual Progress**: Circular progress indicator with vibrant colors
- **Timer Controls**: Start, Pause, Reset, and Skip buttons
- **Notes Window**: Pop-out window for taking notes during sessions
- **Sound Notifications**: Audio alert when sessions complete

### ✅ Todo List
- **Task Management**: Add, edit, and delete tasks
- **Categories**: Organize tasks as Pending or Completed
- **Mark Complete**: Soft green button to mark tasks as done
- **Persistent Storage**: Tasks saved in browser localStorage

### 📊 Stats Page
- **Session Tracking**: View total Pomodoros, Short Breaks, and Long Breaks completed
- **Daily Summary**: See today's Pomodoro count
- **Weekly Chart**: Visual bar chart showing Pomodoros per day for the last 7 days
- **Break Summary**: Track time spent on breaks

### 🏆 Achievements Page
- **Progress Tracking**: Unlock achievements based on your productivity
- **Achievements Include**:
  - Complete 5 Pomodoros in one day
  - Finish all tasks in your To-Do list
  - Complete 10 Pomodoros in a week
  - Track your work for 30 days straight
- **Visual Progress Bars**: See your progress toward each achievement

## Design

The app features a playful, modern design with:
- **Vibrant Color Palette**: Coral, Yellow, Sky Blue, Mint Green accents
- **Rounded Corners**: Soft, inviting UI elements
- **Smooth Animations**: Interactive hover effects and transitions
- **Responsive Layout**: Works beautifully on desktop and mobile devices

## Getting Started

### Prerequisites

- **Node.js**: Version 16.x or higher
- **npm**: Version 7.x or higher (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd pomodoro
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the Application

#### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is busy).

Open your browser and navigate to the URL shown in the terminal.

#### Production Build

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

#### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
pomodoro/
├── src/
│   ├── components/
│   │   ├── Timer.jsx          # Pomodoro timer component
│   │   ├── TodoList.jsx       # Todo list management
│   │   ├── Stats.jsx          # Statistics and charts
│   │   └── Achievements.jsx   # Achievement tracking
│   ├── App.jsx                # Main app component with routing
│   ├── App.css                # Application styles
│   ├── index.css              # Global styles
│   └── main.jsx               # Entry point
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                  # This file
```

## Usage

1. **Start a Pomodoro Session**:
   - Select Pomodoro, Short Break, or Long Break mode
   - Click "Start" to begin the timer
   - Use "Pause" to pause, "Reset" to restart, or "Skip" to move to the next session

2. **Manage Tasks**:
   - Navigate to "Todo List" from the navigation bar
   - Add new tasks using the input field
   - Click "Mark Complete" to move tasks to Completed
   - Edit or delete tasks as needed

3. **View Statistics**:
   - Go to "Stats" to see your productivity metrics
   - View daily and weekly Pomodoro counts
   - Check break summaries

4. **Track Achievements**:
   - Visit "Achievements" to see your progress
   - Complete sessions and tasks to unlock achievements

## Technologies Used

- **React 19**: UI library
- **React Router DOM**: Client-side routing
- **Vite**: Build tool and dev server
- **CSS3**: Styling with custom properties and animations
- **localStorage**: Browser storage for persistence

## Browser Support

Works best in modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and for educational purposes.

## Notes

- All data (tasks and stats) are stored locally in your browser using localStorage
- Clearing browser data will reset your progress
- The app works offline once loaded

---

**Happy Focusing! 🍅✨**
# another-pomodoro
