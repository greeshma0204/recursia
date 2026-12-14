# Recursia — Interactive Recursion Tree Visualizer

Recursia is a web-based learning tool that makes recursion visible. It animates every recursive call as a growing tree, shows the call stack in real time and traces each return value back to its caller, helping students understand how recursive solutions work and why memoization matters.

🔗 **Live Demo:** https://greeshma0204.github.io/recursia/

---

## 📸 Screenshots

### Home

![Recursia home page](screenshots/home.png)

### Recursion Lab

![Animated recursion tree and call stack](screenshots/tree.png)

### Memoization Comparison

![Call count with and without memoization](screenshots/comparison.png)

---

## 🚀 Key Features

- **Animated Recursion Tree:** Watch each call branch out and each return value travel back to its parent.
- **Live Call Stack:** See which calls are active and which are waiting.
- **Playback Controls:** Play, pause, step forward, step backward and adjust the speed, with keyboard shortcuts.
- **Six Classic Problems:** Fibonacci, Factorial, Climbing Stairs, Fast Power, Subsets and Permutations.
- **Memoization Mode:** See reused results highlighted in Fibonacci and Climbing Stairs.
- **Performance Comparison:** Compare the number of calls with and without memoization.
- **Responsive Design:** Works on desktop and mobile screens.

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES2022)
- **Visualization:** SVG
- **Animation:** GSAP (ScrollTrigger, SplitText, DrawSVG)
- **Smooth Scrolling:** Lenis
- **Background Effects:** Vanta.js with three.js
- **Typography:** Google Fonts (Space Grotesk, JetBrains Mono)

---

## 📁 Repository Structure

```
recursia/
├── index.html          # Page layout and library imports
├── README.md           # Project documentation
├── css/
│   └── style.css       # Theme and responsive styling
└── js/
    ├── problems.js     # Recursive problem definitions
    ├── recorder.js     # Records every call and return
    ├── tree.js         # Draws and animates the SVG tree
    ├── effects.js      # Background, scrolling and page animations
    └── app.js          # Controls and playback logic
```

---

## ⚙️ Installation & Development

### 1. Prerequisites

- A modern web browser (Chrome, Edge or Firefox)
- Git
- An internet connection to load the libraries

### 2. Clone the Repository

```bash
git clone https://github.com/greeshma0204/recursia.git
cd recursia
```

### 3. Run the Application

Open `index.html` in your browser. No installation or build step is required.

### 4. How It Works

`recorder.js` runs the chosen recursive function once and saves each call and return as an event. `app.js` replays these events and `tree.js` animates them, which makes stepping backward simple.

---

## 🤝 Acknowledgements

Developed with help from an AI assistant (Claude).

## 👤 Author

**Greeshma** — [@greeshma0204](https://github.com/greeshma0204)
