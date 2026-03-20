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

1. Use git clone to create a clone of the repository: https://github.com/riyakapoor-tech/care-task-board.git

2. Go to the project by typing cd care-task-board.

3. Use npm install to install dependencies.

4. Launch the application: npm start


## Overview of Architecture

The application's architecture is component-based:

State management is handled via App.jsx.
User input is handled via Input.jsx.
React useState is used to store tasks.
Pending and Completed tasks are separated out.

Data Flow: UI Render → State Update → User Input


## Trade-offs & Assumptions

This application is solely frontend.
There is no database or backend utilised.
Data is momentarily kept in state
The emphasis is on use and simplicity.

 ## Known Restrictions

 No data permanence; upon reload, the data is reset.
Absence of an authentication system
Absence of backend integration

 ## Upcoming Enhancements

Include a backend (Node.js + MongoDB).
Include staff authentication
Include a drag-and-drop feature.
Include task priority levels.

---

## Demo

### Add task view

![Add task ](./src/assets/Screenshots/add%20task.png)

### Empty state

![empty state](./src/assets/Screenshots/empty-task.png)
