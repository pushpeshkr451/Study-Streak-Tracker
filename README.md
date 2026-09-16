# 🚀 Study Streak Tracker (Study & Test Matrix Engine)

A high-performance, gamified client-side workspace designed for Computer Science graduates and engineering aspirants tracking rigorous syllabus streams. Inspired by the sleek, slate-grey developer aesthetics of GitHub, this engine implements real-time dynamic analytics, weighted target logging, automated performance scaling, and a fail-safe consistency protection mechanism.

---   

## 🛠️ Core Engineering Highlights

### 📚 Syllabus Node Weighting

Integrated dynamic multipliers across specific CS core domains ensuring precision XP calculations that map directly to academic workload.

| Subject Group                              | XP Multiplier |
| ------------------------------------------ | ------------: |
| Algorithms, COA, TOC                       |      **1.5×** |
| DBMS, Operating Systems, Computer Networks |      **1.2×** |
| Remaining Subjects                         |      **1.0×** |

---

### 🛡️ Fail-Safe Streak Freeze Shield

* Fully automated streak continuity handler
* 2-slot backup freeze bubble system
* Freeze slots recharge automatically after every **10 consecutive study days**
* Prevents accidental streak loss

---

### 📈 Advanced Analytical Matrix

* Live study analytics
* Daily and cumulative XP tracking
* Subject-wise progress monitoring
* Full Syllabus Mock Test analytics
* Historical performance visualization

---

### 🖼️ Base64 Canvas Compression Layer

Native client-side image upload engine that:

* Compresses profile images
* Resizes high-resolution uploads
* Processes everything locally
* Requires no backend server

---

### 🟩 GitHub-Style Contribution Heatmap

Custom SVG contribution matrix inspired by GitHub.

Color progression:

```
#21262d  →  #0e4429  →  #006d32  →  #26a641  →  #39d353
```

representing increasing study intensity.

---

# 🏗️ Tech Stack

| Category         | Technology               |
| ---------------- | ------------------------ |
| Frontend         | React.js                 |
| Styling          | CSS3                     |
| State Management | React Hooks              |
| Storage          | Browser localStorage     |
| Heatmap          | react-calendar-heatmap   |
| Backend          | None (Fully Client Side) |

---

# 📥 Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/study-tracker.git
```

Move into the project folder

```bash
cd study-tracker
```

Install dependencies

```bash
npm install
npm install react-calendar-heatmap
```

Start the development server

```bash
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

# 📊 Feature Walkthrough

## 🏠 Home Dashboard

Displays:

* Total XP
* Current Level
* Study Streak
* Tests Completed
* Highest Scoring Subject
* GitHub-style contribution graph

---

## 📖 Study Mode

Study sessions can be logged by:

* Selecting subject
* Entering study duration
* Automatic XP calculation
* Level progression updates
* Activity history recording

---

## 📝 Test Analytics

Supports:

* Subject Tests
* Mock Tests
* Full Syllabus Tests (100 Marks)

Features include:

* Average Score
* Best Score
* Performance Trends
* Historical Records

---

# ⚙️ XP Progression Formula

The application promotes users using the following level progression:

```text
Current Level = floor(Total XP / 500) + 1
```

Every **500 XP** automatically unlocks the next level.

---

# ✨ Key Features

* ✅ Weighted XP System
* ✅ GitHub-style Heatmap
* ✅ Daily Study Logging
* ✅ Mock Test Analytics
* ✅ Automatic Level Progression
* ✅ Streak Freeze Protection
* ✅ Local Storage Persistence
* ✅ Fully Responsive UI
* ✅ Zero Backend Required

---

# 📂 Project Structure

```
Study-Streak-Tracker/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── styles/
│   └── App.jsx
│
├── package.json
├── README.md
└── vite.config.js
```

---

# 🎯 Future Improvements

* Cloud Sync
* User Authentication
* Leaderboards
* Daily Challenges
* AI Study Planner
* Export Analytics
* Mobile App
* PWA Support

---

## 📜 License

This project is intended for educational and personal productivity purposes.

---

### ⭐ If you like this project, consider giving it a star on GitHub!
