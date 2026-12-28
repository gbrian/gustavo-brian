#!/usr/bin/env python3
"""Tiny self-hosted visit counter for gustavo-brian.codx-junior.ai.

The service binds to loopback and is exposed by nginx at /api/visits.
State is a single JSON file; updates are serialised and written atomically.
"""

from __future__ import annotations

import json
import os
import tempfile
import threading
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


HOST = os.environ.get("VISITS_HOST", "127.0.0.1")
PORT = int(os.environ.get("VISITS_PORT", "8099"))
STATE_FILE = Path(os.environ.get("VISITS_STATE", "/var/lib/cj-visits/visits.json"))
ENDPOINT = "/api/visits"
WRITE_LOCK = threading.Lock()


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def load_state() -> dict:
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return {
            "visits": max(0, int(data.get("visits", 0))),
            "started": str(data.get("started") or utc_now()),
        }
    except (FileNotFoundError, ValueError, TypeError):
        return {"visits": 0, "started": utc_now()}


def save_state(state: dict) -> None:
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(
        prefix=".visits-", dir=str(STATE_FILE.parent), text=True
    )
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            json.dump(state, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, STATE_FILE)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def bump_state() -> dict:
    with WRITE_LOCK:
        state = load_state()
        state["visits"] += 1
        save_state(state)
        return state


class VisitsHandler(BaseHTTPRequestHandler):
    server_version = "cj-visits/1.0"

    def _json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def _is_endpoint(self) -> bool:
        return self.path.split("?", 1)[0] == ENDPOINT

    def do_GET(self) -> None:  # noqa: N802 (stdlib naming)
        if not self._is_endpoint():
            self._json(404, {"error": "not_found"})
            return
        self._json(200, load_state())

    def do_POST(self) -> None:  # noqa: N802 (stdlib naming)
        if not self._is_endpoint():
            self._json(404, {"error": "not_found"})
            return
        state = bump_state()
        self._json(200, state)
        print(f"{utc_now()} visit {state['visits']}", flush=True)

    def log_message(self, fmt: str, *args: object) -> None:
        # Keep the systemd journal for errors only; requests are summarised above.
        pass


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), VisitsHandler)
    print(
        f"{utc_now()} cj-visits listening on http://{HOST}:{PORT} (state {STATE_FILE})",
        flush=True,
    )
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
