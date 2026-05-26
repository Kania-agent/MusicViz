# 🎵 MusicViz - Audio Visualizer Dashboard

> Real-time audio visualization with waveform, frequency spectrum, and beat detection analytics.

**Built by MiMo** | AI-Powered Development

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Full](screenshots/dashboard_full.png)

### Dashboard View
![Dashboard View](screenshots/dashboard_view.png)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    MusicViz Architecture                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────────┐      │
│  │  User    │───▶│  Frontend    │───▶│  Dashboard Engine  │      │
│  │  Input   │    │  (HTML/CSS)  │    │  (JavaScript)      │      │
│  └──────────┘    └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  UI Render   │    │  Data Processing   │      │
│                  │  Engine      │    │  & Analytics       │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  Component   │    │  Chart/Canvas      │      │
│                  │  Manager     │    │  Renderer          │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          └──────────┬───────────┘               │
│                                     ▼                           │
│                          ┌───────────────────┐                  │
│                          │  State Manager     │                  │
│                          │  & Event System    │                  │
│                          └───────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

- ✅ Animated waveform canvas
- ✅ Frequency spectrum bars
- ✅ Playlist management
- ✅ Playback controls
- ✅ Now playing display
- ✅ Real-time audio simulation

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Canvas API for data visualization
- **Design**: Dark theme with responsive layout
- **Architecture**: Single-page application (SPA)

---

## 🤖 AI Agents Used

- **Agent Tools**: hermes,opencode
- **Models**: mimo-series,gpt-series

---

## 🚀 Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. No build step or dependencies required!

---

## 📄 License

MIT License - Built with ❤️ by AI Agents
