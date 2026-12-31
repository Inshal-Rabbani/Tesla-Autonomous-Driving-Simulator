![Tesla Autonomous Driving Simulator · Virtual sensors · Logic rules · Pygame](overview.png)

[**Try the controller replay ↗**](https://inshal-rabbani.github.io/Tesla-Autonomous-Driving-Simulator/) · [Controls](#run-locally) · [Controller](ai/tesla_brain.py) · [Sensor model](ai/sensors.py)

A Python and Pygame simulation of a car negotiating traffic, pedestrians and obstacles. The controller combines Prolog-style rules with a search routine that scores possible actions. The dashboard shows which decision the controller made.

[Run the simulation](#run-locally) · [Driving rules](ai/prolog_rules.pl) · [Flowcharts](docs/Readme.md) · [MIT license](LICENSE)

## Browser demo

[![Controller replay showing a left lane change around a slower car](preview.jpg)](https://inshal-rabbani.github.io/Tesla-Autonomous-Driving-Simulator/)

Change the lane availability, obstacle and distance in the browser to explore 976 states from [TeslaBrain.update](ai/tesla_brain.py). The replay illustrates individual controller decisions with the car in the middle lane. Run `python export_decisions.py --check` to compare every state with the Python code and check four key decisions. After changing the controller, run `python export_decisions.py` to rebuild the table. Use Pygame below for full vehicle motion.

## Watch a decision

Press **S** to display the sensors and **D** to toggle debugging. Watch what happens as a pedestrian enters the road. Compare that response with the car approaching a slower vehicle in its lane.

![How the sensors, controller and simulation interact](docs/architecture.png)

| Stage | Code | What to look for |
| :--- | :--- | :--- |
| Observe | [Sensors](ai/sensors.py) | Distances to traffic, obstacles and pedestrians. |
| Check rules | [Rule engine](ai/prolog_engine.py) | The engine reads [the rule file](ai/prolog_rules.pl) and proposes an action. |
| Choose | [Controller](ai/tesla_brain.py#L296) | Pedestrians and braking take priority. The controller can also evaluate lane changes and score alternatives. |
| Act | [Main loop](main.py) | The simulation updates the vehicle, checks collisions and redraws the scene. |

## Run locally

Use Python 3.10 or newer in a desktop environment. Pygame runs the simulation, NumPy supports the calculations and OpenCV handles the video intro.

```sh
git clone https://github.com/Inshal-Rabbani/Tesla-Autonomous-Driving-Simulator.git
cd Tesla-Autonomous-Driving-Simulator
python -m venv .venv
```

Activate the environment with `source .venv/bin/activate` on Linux or macOS, or `.venv\Scripts\activate.bat` in Windows Command Prompt.

```sh
python -m pip install -r requirements.txt
python main.py
```

| Space | R | S | D | Esc |
| :--- | :--- | :--- | :--- | :--- |
| Pause or resume | Reset | Show sensors | Debug mode | Exit |

## Experiment with the controller

Start with the [simulation settings](config.py) and inspect [the action evaluator](ai/tesla_brain.py#L187-L293). Change one setting per run and watch how braking or lane changes vary. The simulator can update [its memory file](ai/memory.json) between sessions.

This is an independent educational simulation. It does not control a real vehicle. Reinforcement learning, intersections and weather effects are possible extensions.

[Inshal Raza Rabbani](https://github.com/Inshal-Rabbani) · [MIT license](LICENSE)
