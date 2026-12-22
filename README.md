## Welcome To ( সহজ সরল সিম্পল ) Assignment - 4 


---
# 📅 No Deadline For 60 marks <span style="color: #22c55e;">( যেকোনো সময়ে সাবমিট করলেই ৬০ মার্কে কাউন্ট হবে এবং এর জন্য কোনো লাইফ ব্যবহার করতে হবে না)</span>


# Main Requirements

## Design Part

## Dashboard
- Website name and Create a dashboard like figma 
- The section should be responsive for mobile devices. It is totally up to you. 

## Available Jobs Section
- A title on the left side, jobs count on the right side 
- 3 different tab  below the section title 
- Minimum 8 cards with:
	- companyName
	- position
	- location
	- type
	- salary
	- description
	- 2 buttons: Interview, Rejected
- By default all the jobs data will show on All tab, and the Interview, Rejected tab will show “No jobs Available” message with a subtitle below and an icon/image on the above

- The section should be responsive for mobile devices. It is totally up to you.

--- 

## Functionalities Part
- Clicking on Interview button on the card 
    - will add the data on Interview tab 
    - add the status as Interview.
    - Will increase the the count of interview in Dashboard 

- Clicking on Rejected button on the card 
    - will add the data on Rejected tab 
    - add the status as Rejected.
    - Will increase the the count of Rejected in Dashboard

- Enable toggle between Interview and rejected button(you can select Rejected button after clicking on Interview, and Interview button after clicking on Rejected button). It will change the tab and dashboard count also. It will show tab wise jobs count on the right.

---

# Challenges Requirements
- Clicking on the delete button will remove that card from the UI, and the count will be deducted from the dashboard card and the main section.
- No lorem ipsum text on your website. At least 8 meaningful commits in your project.  

- Create a readme file and answer this question on your own. Don’t copy-paste from Google or any AI chatbot. 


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


**Technology Stack:**
- HTML
- CSS (Vanilla/Tailwind/DaisyUI)
- JavaScript (Vanilla)


--- 

## What to submit: 

1. GitHub Repository Link: 
2. Live Site Link: 
