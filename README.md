# My Todo App (To-Do Planner)

I created a  lightweight, responsive web-based To-Do Planner built with  HTML, CSS, and JavaScript. The application makes it possible for users to create tasks, assign due dates of their choice and also mark tasks as completed, remove the tasks, and their list  stays saved across the browser by making use of the `localStorage`.

---

## Features

- **Add Tasks with Optional Due Dates:** User can enter a task description and optionally select a  date that the task will be completed before adding it to their list. Input validation also displays  if the user tries to submit an empty task.
- **Mark Tasks as Completed:** Clicking a task row (or its due date label) toggles the `.checked` state also, updating the status icon and applying a line-through style through it.
- **Delete Tasks:** Each task also has a remove button (`×`) on the right side so that individual items can be deleted  from the list.
- **Persistent Storage (`localStorage`):** Whenever a task is added, toggled, or deleted, the list state is saved automatically to the browser's `localStorage` (`saveTasks()`) and restored on page reload (`loadTasks()`).
- **Responsive Layout:** i Styled it using  Flexbox and centered containers (`max-width: 460px`) over a warm `bisque` and burnt-orange (`#d03b0a`) color palette so the layout adapts well across desktop and mobile screens.

---

## Project Structure

```text
todoApp/
├── index.html       # Semantic HTML structure (header, input row, task list container)
├── style.css        # Custom Flexbox styling, pseudo-element icons, and responsive layout
├── app.js           # DOM manipulation, event delegation, and localStorage persistence
├── checked.png      # Icon for completed tasks
├── unchecked.png    # Icon for active tasks
├── list-icon.png    # Header logo icon
└── README.md        # Project documentation

 
## AI Declaration
This project was rebuilt manually from scratch with incremental Git commits documenting each stage of development (initial layout, styling, core CRUD operations, due date support, and localStorage persistence). UI layout inspiration was drawn from standard web development tutorials on Youtube, while all HTML, CSS, and JavaScript files were written and structured by hand. An AI assistant (Google Gemini) was used strictly as a learning and debugging sounding board to troubleshoot CSS Flexbox alignment, verify localStorage persistence behavior, and review documentation clarity.
