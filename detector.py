from collections import defaultdict


def detect_alerts(events, rules):
    failed_attempts = defaultdict(int)
    alerts = []

    threshold = rules.get("failed_login_threshold", 3)

    for event in events:
        ip = event["ip"]

        if event["type"] == "failed_login":
            failed_attempts[ip] += 1

            if failed_attempts[ip] == threshold:
                alerts.append({
                    "title": "Possível brute force",
                    "ip": ip,
                    "details": f"{failed_attempts[ip]} tentativas falhadas",
                    "severity": "alta"
                })

        elif event["type"] == "successful_login":
            if failed_attempts[ip] >= threshold:
                alerts.append({
                    "title": "Login suspeito após falhas",
                    "ip": ip,
                    "details": "Login bem-sucedido após múltiplas falhas",
                    "severity": "crítica"
                })

    return alerts