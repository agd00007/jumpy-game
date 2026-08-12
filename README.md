# 🎮 Jumpy Game

Jumpy Game is a 2D browser game developed with HTML, CSS and vanilla JavaScript using the HTML5 Canvas API.

The player controls a character that moves and jumps around the game area collecting stars before the timer runs out.

Some stars trigger temporary gameplay effects, such as reduced movement speed or inverted controls, adding an extra challenge to the game.

## 🎯 Features

- Keyboard-based character movement
- Jumping and gravity system
- Star collection system
- Collision detection
- Score counter
- Countdown timer
- Multiple difficulty levels
- Difficulty selection stored with localStorage
- Temporary speed reduction effects
- Temporary inverted controls
- Game reset functionality
- Canvas-based rendering and animation

## 🛠️ Technologies

- **JavaScript** - Game logic, movement, collision detection and gameplay mechanics
- **HTML5** - Game structure and Canvas element
- **CSS3** - Game interface and visual styling
- **Canvas API** - 2D rendering of the game
- **LocalStorage** - Storage of the selected difficulty level
- **RequestAnimationFrame** - Game loop and continuous rendering


## 🎮 How to Play

The objective is to collect as many stars as possible before the timer runs out.

### Controls

- **⬅️ Left Arrow** - Move left
- **➡️ Right Arrow** - Move right
- **⬆️ Up Arrow** - Jump

### Gameplay

Collect stars by jumping into them.

Some stars trigger temporary effects that increase the difficulty:

- 🐌 **Speed reduction** - Temporarily reduces the player's movement speed.
- 🔄 **Inverted controls** - Temporarily reverses the movement controls.

The game includes different difficulty levels that can be selected before starting.


## 📁 Project Structure

```text
jumpy-game/
│
├── Game/
│   ├── game.js          # Main game logic
│   └── game.css         # Game styles
│
├── Menu/
│   ├── menu.js          # Menu logic and game configuration
│   └── menu.css         # Menu styles
│
├── assets/              # Images and game resources
│
├── index.html           # Main application entry point
└── README.md            # Project documentation
```
## ⚙️ Difficulty System

The game includes three difficulty levels:

- **Easy**
- **Medium**
- **Hard**

The selected difficulty is stored in the browser using `localStorage`, allowing the game configuration to persist between interactions.

The difficulty level is applied when the game starts and affects gameplay behavior.


## ▶️ Running the Game

This project runs directly in the browser.

1. Clone or download the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Select a difficulty level and start the game.
