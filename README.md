# Random Number Generator

A simple React application that generates a random number between 1 and 100 using the `useState` Hook. This project demonstrates state management, event handling, and conditional rendering in React.

## Features

* Generate a random number between 1 and 100
* Display the generated number dynamically
* Show a placeholder message before generating a number
* Clean and responsive UI using Tailwind CSS
* Instant UI updates using React state

## Technologies Used

* React
* Vite
* Tailwind CSS
* JavaScript (ES6)

## Installation

### Clone the repository

```bash
git clone https://github.com/akashnoyal/random-number-generator.git
```

### Navigate to the project folder

```bash
cd random-number-generator
```

### Install dependencies

```bash
npm install
```

### Run the application

```bash
npm run dev
```

## Project Structure

```text
random-number-generator/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Functionality

### Generate Random Number

* Click the **Generate Number** button.
* A random number between **1 and 100** is generated.
* The generated number is displayed instantly on the screen.

### Conditional Rendering

Before clicking the button, the application displays:

```text
No number generated yet
```

After generating a number, the placeholder message is replaced with the generated random number.

## Example

```text
Random Number: 57
```

## Learning Concepts

* React Functional Components
* useState Hook
* Event Handling
* Conditional Rendering
* Dynamic UI Updates

## Author

Akash Noyal
