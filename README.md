# 🐶 Dog Gallery

A simple interactive web application that displays a gallery of dog images. Users can add new dogs to the gallery or remove the first or last dog using on-screen buttons. This project demonstrates DOM manipulation, event handling, and dynamic content creation using JavaScript.

---

## 🚀 Features

- **Add Dog** — Inserts a new dog image at the end of the gallery.
- **Remove First** — Removes the first image currently in the gallery.
- **Remove Last** — Removes the most recently added dog image.
- Clean layout and consistent styling using CSS.
- Uses real dog image URLs from a placeholder API.

---

## 📂 Project Structure

dog-gallery/
│
├── index.html
├── styles.css
└── create-remove.js

---

### `index.html`
Contains the structure of the webpage including:
- Interactive buttons
- A container (`<div>`) where dog images are displayed

### `styles.css`
Defines layout, spacing, and image styling to keep the gallery visually consistent.

### `create-remove.js`
Handles all interactivity:
- Selects buttons and the gallery container
- Adds event listeners
- Dynamically creates and removes `<img>` elements

---

## 🧠 How It Works

When a button is clicked, JavaScript updates the gallery without reloading the page:

### Add Dog
- Creates a new `<img>` element
- Adds the `dog` CSS class for styling
- Assigns a dog image URL
- Appends it to the gallery container

### Remove First
- Selects the first image currently in the gallery
- Removes it if one exists

### Remove Last
- Selects the last image in the gallery
- Removes it if one exists

All image elements are created with consistent styling to maintain a uniform layout.

---

## 📚 Technologies Used

- **HTML** — Page structure
- **CSS** — Visual styling and layout
- **JavaScript** — DOM manipulation and event handling

---

## 🎯 Learning Objectives

This project demonstrates:
- Selecting and modifying DOM elements
- Listening for and responding to user events
- Adding and removing elements dynamically
- Managing page state visually through user interaction

