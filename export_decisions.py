"""Generate the public simulator's finite decision grid with the desktop controller."""
import argparse
import json
from pathlib import Path

from ai.tesla_brain import TeslaBrain

DEST = Path(__file__).with_name("decisions.json")


def generate():
    brain = TeslaBrain()
    result = {}
    for event in ("slow", "pedestrian", "stopped", "flow"):
        for left in (0, 1):
            for right in (0, 1):
                for gap in range(20, 321, 5):
                    speed = {"flow": 10, "stopped": 0, "slow": 3, "pedestrian": 10}[event]
                    state = {
                        "front_distance": gap, "current_lane": 1, "speed": 8,
                        "car_directly_ahead": event != "pedestrian",
                        "car_ahead_speed": speed, "car_ahead_distance": gap,
                        "car_ahead_slow": event == "slow", "car_ahead_halted": event == "stopped",
                        "pedestrian_detected": event == "pedestrian", "pedestrian_distance": gap,
                        "left_lane_clear": bool(left), "right_lane_clear": bool(right),
                        "left_distance": 300 if left else 20, "right_distance": 300 if right else 20,
                    }
                    # Advance the controller's own decision interval for every sensor snapshot.
                    for _ in range(brain.update_interval):
                        action = brain.update(state)
                    result[f"{event}-{left}{right}-{gap}"] = [
                        action.value, brain.decision_source, brain.decision_explanation]
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check the published grid without writing")
    grid = generate()
    assert len(grid) == 976
    assert grid["pedestrian-11-40"][0] == "emergency_stop"
    assert grid["stopped-00-120"][0] == "brake"
    assert grid["slow-11-140"][0] == "steer_left"
    assert grid["slow-01-140"][0] == "steer_right"
    if parser.parse_args().check:
        assert grid == json.loads(DEST.read_text(encoding="utf-8")), "Run python export_decisions.py"
    else:
        DEST.write_text(json.dumps(grid, indent=1) + "\n", encoding="utf-8")
    print(f"{len(grid)} controller decisions verified.")

