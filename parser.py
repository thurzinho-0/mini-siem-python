def parse_log_line(line):
    line = line.strip()

    if "Failed password" in line:
        parts = line.split(" from ")
        if len(parts) < 2:
            return None

        left = parts[0]
        ip = parts[1].strip()

        user = left.split("for ")[1].strip()

        return {
            "type": "failed_login",
            "user": user,
            "ip": ip,
            "raw": line
        }

    if "Accepted password" in line:
        parts = line.split(" from ")
        if len(parts) < 2:
            return None

        left = parts[0]
        ip = parts[1].strip()

        user = left.split("for ")[1].strip()

        return {
            "type": "successful_login",
            "user": user,
            "ip": ip,
            "raw": line
        }

    return None