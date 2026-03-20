# Care Task Board (FrontEnd)

## overview

This project is a healthcare ask management system designed for dialysis center staff.

It allows users to:
Add patient related tasks
Assign tasks with sate and name
Mark task as completed

## Tech stack:

React.js
Javascript
Bootstrap
Css

## Setup Instructions

1. Clone the repository:
   git clone https://github.com/riyakapoor-tech/care-task-board.git

2. Navigate to project:
   cd care-task-board

3. Install dependencies:
   npm install

4. Run the app:
   npm start

---

## Architecture Overview

The application follows a component-based architecture:

- App.jsx → Handles state management
- Input.jsx → Handles user input
- Tasks stored using React useState
- Tasks are filtered into Pending and Completed

Data Flow:
User Input → State Update → UI Render

---

## Assumptions & Trade-offs

- This is a frontend-only application
- No backend or database is used
- Data is stored temporarily in state
- Focus is on simplicity and usability

---

## Known Limitations

- No data persistence (data resets on refresh)
- No authentication system
- No backend integration

---

## Future Improvements

- Add backend (Node.js + MongoDB)
- Add authentication for staff
- Add drag-and-drop functionality
- Add priority levels for tasks

---

## Demo

### Add task view

![Add task ](./src/assets/Screenshots/add%20task.png)

### Empty state

![empty state](./src/assets/Screenshots/empty-task.png)
