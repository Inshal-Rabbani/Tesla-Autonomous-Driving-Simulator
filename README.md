<div align="center">

# 🚗 TESLA – Autonomous Driving Simulator

**An AI-controlled car that drives itself through traffic, obstacles and pedestrians, built with Python and Pygame.**

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![Pygame](https://img.shields.io/badge/Pygame-2.x-green)
![OpenCV](https://img.shields.io/badge/OpenCV-video%20intro-5C3EE8?logo=opencv&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

</div>

The simulator recreates a dynamic multi-lane road where a virtual Tesla navigates automatically. A sensor system
detects obstacles, traffic, pedestrians and crossings, and an AI brain decides each moment whether to accelerate,
brake, stop or change lanes, combining **Prolog-style logic rules** with search-based decisions and a safety override.

## ✨ Features

- **Autonomous driving AI** – accelerate, brake, emergency stop, lane changes and safe-distance keeping
- **Rule-based reasoning** – driving rules live in [`ai/prolog_rules.pl`](ai/prolog_rules.pl) and are evaluated by a
  built-in Prolog engine, so behaviour can be changed without touching Python
- **Sensor simulation** – distance sensing of cars, obstacles, pedestrians and road crossings
- **Dynamic environment** – traffic, pedestrians and obstacles generated in real time
- **Collision detection and driving statistics** – distance travelled, smooth driving, lane changes, crashes
- **Learning memory** – the AI keeps a memory of past runs in `ai/memory.json`
- **Animated start screen and live dashboard**

## 🧠 How it works

![Architecture](docs/architecture.png)

Each frame: **sensors** scan the road → the **brain** queries the logic rules with the sensor data → a **safety
override** can force an emergency stop → the chosen **action** moves the car → the **dashboard** shows the decision and
why it was taken. More detail and flowcharts: [`docs/`](docs/Readme.md).

## 🚀 Getting started

```bash
git clone https://github.com/Inshal-Rabbani/Tesla-Autonomous-Driving-Simulator.git
cd Tesla-Autonomous-Driving-Simulator
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

### Controls

| Key | Action |
|---|---|
| `SPACE` | Pause / resume |
| `R` | Reset the simulation |
| `S` | Toggle sensor visualisation |
| `D` | Toggle debug mode |
| `ESC` | Exit |

## 📁 Project structure

```
Tesla-Autonomous-Driving-Simulator
├── main.py                 # simulation controller and game loop
├── config.py               # screen, physics and AI parameters
├── ai/
│   ├── tesla_brain.py      # decision making (logic rules, search, safety override)
│   ├── prolog_engine.py    # small Prolog rule engine
│   ├── prolog_rules.pl     # the driving rules
│   ├── sensors.py          # sensor system
│   └── memory.json         # AI memory between runs
├── environment/            # road, traffic, obstacles, pedestrians, crossings
├── ui/                     # start screen, dashboard, animations
├── assets/                 # car, houses, trees, intro video
└── docs/                   # architecture, flowcharts, design notes
```

## 🛠️ Tech stack

Python · Pygame · NumPy · OpenCV (intro video) · rule-based AI (Prolog-style) · real-time simulation

## 🔭 Roadmap

- Machine-learning and reinforcement-learning driving policies
- Traffic lights, intersections and road rules
- Weather and night driving
- A larger map

## 👤 Author

**Inshal Raza Rabbani** – AI student · [GitHub](https://github.com/Inshal-Rabbani)

## 📄 License

[MIT](LICENSE)
