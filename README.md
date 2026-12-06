
# TaskFlow - Interactive To-Do List

## Project Description

TaskFlow is a responsive and interactive task management web application developed using HTML, CSS, and JavaScript.

It helps users organize their daily activities by adding, completing, deleting, filtering, and sorting tasks.

## Main Features

- Add new tasks with different priority levels.
- Mark tasks as completed.
- Delete tasks with an animation.
- Filter tasks by status: All, Active, Completed.
- Sort tasks by priority and status.
- Display task statistics.
- Save tasks automatically using LocalStorage.
- Responsive design for desktop, tablet, and mobile.
- CSS animations and interactive effects.
- Set task deadlines and display creation dates.
- Highlight overdue tasks and tasks due today.
- Delete all completed tasks with one click.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Events
- LocalStorage

## Live Demo

https://ikramlarayedh93-gif.github.io/ikram_taskflow/

## What I Learned

- Structuring a web application using HTML.
- Styling responsive interfaces with CSS.
- Using JavaScript to manipulate the DOM.
- Handling user interactions and events.
- Managing arrays and objects.
- Saving data with LocalStorage.
- Creating CSS animations.
- Publishing a website using GitHub Pages.
- Tracking project changes with GitHub.

## Difficulties and Solutions

### 1. Adding tasks
**Difficulty:** The task form refreshed the page instead of adding a task.

**Solution:** Used `event.preventDefault()` and corrected a JavaScript error involving the `visibleTasks` variable.

### 2. Saving tasks
**Difficulty:** Tasks disappeared after refreshing the page.

**Solution:** Used LocalStorage with `JSON.stringify()` and `JSON.parse()`.

### 3. Responsive design
**Difficulty:** The interface needed to adapt to different screen sizes.

**Solution:** Used CSS media queries for tablets and mobile devices.

## Author

Developed as an individual Front-End university project.
## How to Use

1. Enter a task title in the input field.
2. Select a priority level.
3. Optionally, choose a deadline.
4. Click "Add Task" to create your task.
5. Check the checkbox when a task is completed.
6. Use the filters to display tasks by status.
7. Use the sorting option to organize your tasks.
8. Delete a task when it is no longer needed.

## Data Storage

TaskFlow uses the browser's Local Storage to save tasks.
Your tasks remain available after refreshing the page
on the same browser.

## Project Structure

- index.html: Application structure.
- style.css: Design, layout, and animations.
- script.js: Application logic and interactions.
- README.md: Project documentation.
