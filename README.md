# Rock, Paper, Scissors Game

A responsive and interactive Rock-Paper-Scissors game built with React and Tailwind CSS. Players can challenge the computer, view game results, and keep track of their scores through a clean and engaging interface.

## Live Demo

[View Live Project](https://rock-paper-scissors-master-ten.vercel.app/)

## Project Overview

This project is based on the Frontend Mentor Rock, Paper, Scissors challenge. The goal was to recreate the provided design while implementing the game logic and interactive features using React.

Players select one of three options — Rock, Paper, or Scissors — and the computer randomly selects its own option. The game then determines the winner and updates the score accordingly.

## Features

- **Interactive Gameplay:** Select Rock, Paper, or Scissors to play against the computer.
- **Random Computer Selection:** The computer automatically generates a random choice.
- **Game Logic:** Determines whether the player wins, loses, or draws.
- **Score Tracking:** Displays and updates the player's score.
- **Game Results:** Shows both the player's selection and the computer's selection alongside the result.
- **Play Again:** Allows players to start another round.
- **Rules Modal:** Displays the game instructions in a modal.
- **Responsive Design:** Adapts to different screen sizes.
- **Visual Effects:** Includes animations and ripple effects to highlight the winning or losing selection.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Vite
- HTML5
- CSS3
- Lucide React (if used in the final implementation)

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/esther-kentomahun/rock-paper-scissors-master.git
   ```

2. Navigate into the project directory:

   ```bash
   cd rock-paper-scissors-master
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal to view the application.

## How to Play

1. Select Rock, Paper, or Scissors.
2. Wait for the computer to make its selection.
3. The game displays both selections.
4. The winner of the round is determined using the following rules:

   - Rock beats Scissors.
   - Scissors beats Paper.
   - Paper beats Rock.
   - Matching selections result in a draw.

5. Select **Play Again** to start another round.

## Project Structure

```text
rock-paper-scissors-master/
├── public/
│   └── Images/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── GameBoard.jsx
│   │   └── RulesModal.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```


## Challenges Faced

During development, I encountered a few challenges that helped me improve my React and CSS skills:

- **Managing Game State:** Handling player choices, computer choices, game results, and score updates required a clear understanding of React state.
- **Implementing Game Logic:** Writing the conditional logic to determine the winner of each round helped strengthen my JavaScript problem solving skills.
- **Styling with Tailwind CSS:** Combining multiple shadow effects and creating the desired visual appearance required experimenting with Tailwind's arbitrary values.
- **Creating Responsive Layouts:** Adjusting the game board and result display for different screen sizes required careful use of responsive grid and positioning utilities.
- **Adding Visual Effects:** Implementing ripple effects around the winning and losing selections helped me understand positioning and layering with CSS.

## What I Learned

Working on this project improved my understanding of:

- React functional components and props.
- Managing state with the `useState` hook.
- Handling user interactions and events.
- Using JavaScript conditional statements and random selection.
- Building responsive interfaces with Tailwind CSS.
- Working with CSS positioning, shadows, and visual effects.
- Organizing a React application into reusable components.
- Using Git and GitHub for version control and collaboration.

---

Built as week3 project of the TechWithChinaza Build Camp.