from flask import Flask, render_template, jsonify
from pathlib import Path
import json
from parser import parse_log_line
from detector import detect_alerts

BASE_DIR = Path(__file__).resolve().parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "static")
)


def load_rules():
    rules_path = BASE_DIR / "rules.json"
    with open(rules_path, "r", encoding="utf-8") as file:
        return json.load(file)


def load_logs():
    logs_path = BASE_DIR / "logs.txt"
    with open(logs_path, "r", encoding="utf-8") as file:
        return file.readlines()


def process_events():
    rules = load_rules()
    raw_logs = load_logs()

    print("RAW_LOGS:", raw_logs)

    events = []
    for line in raw_logs:
        parsed = parse_log_line(line)
        print("LINHA:", repr(line), "=> PARSED:", parsed)
        if parsed:
            events.append(parsed)

    alerts = detect_alerts(events, rules)

    print("EVENTS:", events)
    print("ALERTS:", alerts)

    return {
        "events": events,
        "alerts": alerts,
        "rules": rules
    }


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/data")
def api_data():
    return jsonify(process_events())


if __name__ == "__main__":
    app.run(debug=True)