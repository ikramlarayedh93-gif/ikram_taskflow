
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
