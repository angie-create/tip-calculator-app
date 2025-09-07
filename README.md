# Frontend Mentor - Tip calculator app solution

This is a solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Links

- Solution URL: [GitHub Repository](https://github.com/angie-create/tip-calculator-app)
- Live Site URL: [Live Demo](https://angie-create.github.io/tip-calculator-app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Object-oriented programming

### What I learned

This project was an excellent opportunity to focus on **JavaScript best practices and code architecture** while leveraging Claude Code to handle the HTML and CSS implementation efficiently.

#### Using Claude Code for Rapid Development

I used Claude Code to generate the initial HTML structure and complete CSS styling, which allowed me to focus my time and energy on implementing robust JavaScript functionality. This approach enabled me to:

- Quickly establish pixel-perfect responsive design
- Implement a comprehensive design system with CSS custom properties
- Focus on the core business logic and user interaction patterns

#### JavaScript Refactoring Best Practices

The main learning focus was applying clean code principles to create maintainable, testable JavaScript. I implemented several key refactoring patterns:

**1. Pure Functions for Business Logic**
```js
const calculateTip = (bill, tipPercent, people) => {
  if (bill <= 0 || people <= 0 || tipPercent <= 0) {
    return { tipAmount: 0, totalAmount: 0 };
  }
  
  const tipTotal = bill * (tipPercent / 100);
  const tipAmount = tipTotal / people;
  const totalAmount = (bill + tipTotal) / people;
  
  return { tipAmount, totalAmount };
};
```

**2. Object-Based Logic for Validation**
```js
const validationRules = {
  bill: (value) => {
    const num = parseFloat(value);
    return value === '' || (!isNaN(num) && num >= 0);
  },
  people: (value) => {
    const num = parseInt(value);
    return value === '' || (!isNaN(num) && num > 0);
  }
};

const validateField = (fieldName, value, rules = validationRules) => {
  if (!rules[fieldName]) return { isValid: true, message: '' };
  
  const isValid = rules[fieldName](value);
  const message = isValid ? '' : errorMessages[fieldName];
  
  return { isValid, message };
};
```

**3. DRY Principle with Reusable Functions**
```js
// Single event handler for all input changes
const handleInputChange = () => this.handleChange();

// Reusable DOM manipulation helpers
const toggleErrorState = (input, hasError) => {
  input.classList.toggle('error', hasError);
};
```

**4. Function Decomposition**
Instead of large monolithic methods, I broke functionality into small, focused functions:
- `calculateTip()` - Pure calculation logic
- `validateField()` - Reusable validation
- `updateDisplay()` - DOM updates
- `hasFormValues()` - State checking

This approach resulted in:
- **More testable code** - Each function can be unit tested independently
- **Better readability** - Function names clearly express intent  
- **Easier debugging** - Smaller functions with single responsibilities
- **Enhanced reusability** - Pure functions can be used across different contexts

### Continued development

Areas I want to continue focusing on in future projects:

- **Advanced testing patterns** - Implementing comprehensive unit tests for pure functions
- **State management** - Exploring more sophisticated state management patterns for complex applications
- **Performance optimization** - Learning advanced techniques for optimizing JavaScript performance
- **Accessibility** - Deepening knowledge of ARIA patterns and screen reader optimization

### Useful resources

- [Claude Code](https://claude.ai/code) - AI-powered coding assistant that accelerated the HTML/CSS development process
- [MDN Web Docs](https://developer.mozilla.org/) - Essential reference for JavaScript best practices and Web APIs
- [Frontend Mentor](https://www.frontendmentor.io/) - Platform providing realistic design challenges for skill development

## Author

- Website - [Angie P](https://surf-spray-98102403.figma.site/)
- Frontend Mentor - [@angie-create](https://www.frontendmentor.io/profile/angie-create)
- GitHub - [@angie-create](https://github.com/angie-create)
