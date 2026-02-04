# Quiz App – React Interactive Quiz Application

This is a simple interactive quiz application built with React.js.  
The project focuses on understanding React fundamentals such as state management, side effects, and basic data persistence using `localStorage`.

> This project was created as part of an internship application requirement.  
> I used this project to practice building a complete front-end flow, from login to quiz session and result summary.

---

## Features

### Main Features
- *User Login*  
  Simple name-based login stored in `localStorage`.

- *Quiz Questions* 
  Questions are fetched dynamically from the Open Trivia Database API.

- *Timer* 
  Countdown timer to limit quiz duration.

- *Progress Indicator*  
  Shows how many questions have been answered during the quiz.

- *One Question per Page*
  Each question is displayed individually for better focus.

- *Result Summary*  
  Displays total score along with correct, incorrect, and answered questions.

- *Session Persistence*  
  Quiz progress is saved so users can continue after refreshing the page.

- *Responsive Layout*  
  Works on desktop and mobile screens.

---

## Tech Stack

| Technology | Description |
|----------|------------|
| **React 18** | Front-end library using functional components |
| **Vite** | Development server and build tool |
| **Open Trivia DB API** | Public API for quiz questions |
| **localStorage** | Stores user session and quiz progress |
| **CSS** | Custom styling without external frameworks |

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
npm run dev