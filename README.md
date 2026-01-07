TaskFlow - Modern Kanban Board
TaskFlow is a sleek, responsive, and functional Kanban-style task management application. Built with Vanilla JavaScript, it allows users to create, categorize, and manage tasks with a persistent storage system.

Features
Task Creation: Quickly add tasks using a stylish modal interface.

Priority Categorization: Assign one of four priority levels to tasks:

High (Light Pink)
Medium (Light Green)
Low (Light Blue)
Critical (Black)

Persistent Storage: Tasks are saved to localStorage, ensuring your data remains even after refreshing the page.

Dynamic Filtering: Filter tasks by priority color with a single click; double-click a filter to reset the view.

Content Editing: Toggle the "Lock" icon on any ticket to edit task descriptions on the fly.

Responsive Design: Optimized for desktop, tablet, and mobile devices.

Bulk Delete: Clear your entire board with the dedicated delete button.

Getting Started
Prerequisites
You only need a modern web browser (Chrome, Firefox, Edge, or Safari).

Installation
Clone or Download the repository to your local machine.

Ensure the file structure remains intact:

├── index.html
├── style.css
└── script.js

Open index.html in your browser.

🛠️ Built With
HTML5: Semantic structure.

CSS3: Custom properties (variables), Flexbox, Grid, and CSS Animations.

JavaScript (ES6+): DOM manipulation, event handling, and LocalStorage API.

FontAwesome: For intuitive iconography.

Google Fonts: "Inter" for a modern, readable typeface.

How to Use
1. Adding a Task
Click the "+ Add Task" button in the top right.

Type your task description in the text area.

Select a priority color from the grid.

Press the Shift key to save and create the ticket.

2. Managing Tickets
Editing: Click the Lock icon on a ticket to unlock it. Once unlocked, you can click directly on the text to edit it. Click the lock again to save.

Changing Priority: Click the Color Band at the top of an existing ticket to cycle through different priority colors.

3. Filtering
Click any color in the "Filter by Priority" section of the navbar to show only tasks of that color.

Double-click the same color to show all tasks again.

4. Deleting
Click the "Delete" (trash icon) button in the navbar to clear all tasks from the board and local storage.

License
This project is open-source and available for educational purposes.

Project Status: Core functionality complete.

Would you like me to help you implement a specific delete feature so you can remove individual tickets instead of clearing the whole board?
