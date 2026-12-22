# Job Application Tracker

A simple web app to track job applications, filter them by status, and update counts dynamically.

## Features
- View Total, Interview, and Rejected counts
- Filter jobs using All, Interview, and Rejected tabs
- Mark a job as Interview or Rejected
- Shows an empty state when no jobs match the current filter

## Files
- `index.html` — Page structure and layout containers
- `style.css` — Plain CSS styling and responsive breakpoints
- `script.js` — Job data, rendering, filtering, counter updates, and event handling
- `assets/jobs.png` — Empty state image

## How to Run
1. Open the project folder.
2. Double-click `index.html` to open it in a browser (or run it with Live Server in VS Code).


## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
 - getElementById('id') : Select element by its ID and returns element directly.
   getElementsByClassName('class'): Select elements by class and updates automatically if the DOM change.
   querySelector('selector') : It used for any CSS selector ( #id, .class, div p ) and returns the first matching element.
   querySelectorAll('selector') : It use for any CSS selector and return static of all matches.

### 2. How do you create and insert a new element into the DOM?
- Create the element with document.createElement(), set its attribute then attach with append().

### 3. What is Event Bubbling? And how does it work?
- Event bubbling is when an event triggered on child element travels upward through its ancestors.

### 4. What is Event Delegation in JavaScript? Why is it useful?
- Event delegation means attaching listener to a common parent instead of separate listener to every child.
  It is useful for saves memory or setup and automatically works for new element added later.

### 5. What is the difference between preventDefault() and stopPropagation() methods?
- preventDefault() : It stops browser's default behavior as like a form refreshing the page on submit or a link opening a new URL.
  stopPropagation() : It stops the event from bubbling up to parent elements, so parent listeners would not run.

---

