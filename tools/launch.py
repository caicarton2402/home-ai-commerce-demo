from __future__ import annotations

import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time
from urllib.request import urlopen
import webbrowser


ROOT = Path(__file__).resolve().parents[1]
STATE_PATH = ROOT / "tmp" / "server.json"
LOG_PATH = ROOT / "tmp" / "server.log"
BUNDLED_NODE = Path(
    r"C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
)


def read_state() -> dict[str, object] | None:
    try:
        return json.loads(STATE_PATH.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def healthy(state: dict[str, object] | None) -> bool:
    if not state or not state.get("url"):
        return False
    try:
        with urlopen(f"{state['url']}api/health", timeout=1.2) as response:
            payload = json.loads(response.read().decode("utf-8"))
            return response.status == 200 and payload.get("ok") is True
    except (OSError, ValueError):
        return False


def creation_flags(*, allow_breakaway: bool = True) -> int:
    flags = (
        getattr(subprocess, "DETACHED_PROCESS", 0x00000008)
        | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0x00000200)
        | getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000)
    )
    if allow_breakaway:
        flags |= getattr(subprocess, "CREATE_BREAKAWAY_FROM_JOB", 0x01000000)
    return flags


def main() -> int:
    wants_open = "--open" in sys.argv[1:]
    state = read_state()
    if healthy(state):
        url = str(state["url"])
        print(f"REUSED: {url}")
        if wants_open:
            webbrowser.open(url)
        return 0

    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    try:
        STATE_PATH.unlink()
    except FileNotFoundError:
        pass

    node = str(BUNDLED_NODE) if BUNDLED_NODE.exists() else shutil.which("node.exe")
    if not node:
        print("ERROR: Node.js 20+ was not found.")
        return 2

    command = [node, str(ROOT / "tools" / "serve.mjs")]
    options: dict[str, object] = {
        "cwd": str(ROOT),
        "stdin": subprocess.DEVNULL,
        "stderr": subprocess.STDOUT,
        "close_fds": True,
    }
    flags = creation_flags()
    if os.name == "nt":
        options["creationflags"] = flags
    else:
        options["start_new_session"] = True

    with LOG_PATH.open("ab") as log:
        try:
            subprocess.Popen(command, stdout=log, **options)
        except OSError as exc:
            breakaway = getattr(subprocess, "CREATE_BREAKAWAY_FROM_JOB", 0x01000000)
            if os.name != "nt" or getattr(exc, "winerror", None) != 5 or not flags & breakaway:
                raise
            options["creationflags"] = creation_flags(allow_breakaway=False)
            subprocess.Popen(command, stdout=log, **options)

    deadline = time.monotonic() + 9
    while time.monotonic() < deadline:
        time.sleep(0.25)
        state = read_state()
        if healthy(state):
            url = str(state["url"])
            print(f"STARTED: {url}")
            print(f"PID: {state['pid']}")
            if wants_open:
                webbrowser.open(url)
            return 0

    print("ERROR: Demo server did not become healthy within 9 seconds.")
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
