# Kids Clock Learning

An interactive web application designed to help children learn to tell time using analog clocks.

## Description

This project provides a fun and engaging way for kids to practice reading analog clocks. It features two main modes: setting the clock hands to a given time and identifying the time displayed on a clock. Different difficulty levels are available to cater to various learning stages.

## Features

*   **Interactive Analog Clocks**: Drag-and-drop functionality for hour and minute hands.
*   **Multiple Difficulty Levels**: Easy, Medium, and Hard modes for setting the clock.
*   **Clock to Time Challenge**: Identify the time shown on a clock by inputting the hour and minute.
*   **Instant Feedback**: Visual cues to indicate correct or incorrect answers.
*   **Responsive Design**: Built with Bootstrap for a consistent experience across devices.

## Technologies Used

*   **HTML5**: For structuring the web content.
*   **CSS3**: For styling, including custom styles and Bootstrap framework.
*   **JavaScript**: For all interactive functionalities, game logic, and clock manipulation.

## Setup

To run this project locally, follow these simple steps:

1.  **Clone the repository** (if applicable, otherwise download the files):
    ```bash
    git clone <repository-url>
    cd clockTime
    ```
2.  **Open `index.html`**: Simply open the `index.html` file in your web browser. No server-side setup is required.

## How to Play

### Difficulty Selection

Choose a difficulty level from the buttons at the top:

*   **Easy**: Practice with times at 15-minute intervals (e.g., 3:00, 9:15).
*   **Medium**: Practice with random times.
*   **Hard**: Practice with random times, including 24-hour format questions.
*   **Clock to Time**: A clock will display a time, and you need to input the correct hour and minute.

### Setting the Clock (Easy, Medium, Hard Modes)

1.  A target time will be displayed (e.g., "Set the clock to: 3:00").
2.  Click and drag the hour (orange) and minute (black) hands on the clock to match the target time.
3.  Click the "Check Answers" button to see if your settings are correct.
4.  Click "Next" to generate a new set of questions.

### Clock to Time Challenge

1.  An analog clock will display a random time.
2.  Enter the hour and minute into the provided input fields.
3.  Click the "Check Answers" button to verify your input.
4.  Click "Next" to get a new clock time.

## File Structure

*   `index.html`: The main HTML file containing the structure of the application.
*   `style.css`: Contains custom CSS rules for styling the clocks and other elements.
*   `script.js`: Contains the JavaScript logic for clock functionality, game modes, and user interaction.
