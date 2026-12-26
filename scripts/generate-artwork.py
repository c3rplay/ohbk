#!/usr/bin/env python3
"""Render OG and cover artwork from HTML templates with headless Chrome."""

from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHROME = (
    shutil.which("google-chrome")
    or shutil.which("google-chrome-stable")
    or shutil.which("chromium")
)

JOBS = (
    {
        "html": ROOT / "scripts" / "artwork-og.html",
        "out": ROOT / "public" / "og.png",
        "width": 1200,
        "height": 630,
    },
    {
        "html": ROOT / "scripts" / "artwork-og-prive.html",
        "out": ROOT / "public" / "og-prive.png",
        "width": 1200,
        "height": 630,
    },
    {
        "html": ROOT / "scripts" / "artwork-og-house-party.html",
        "out": ROOT / "public" / "og-house-party.png",
        "width": 1200,
        "height": 630,
    },
    {
        "html": ROOT / "scripts" / "artwork-cover.html",
        "out": ROOT / "public" / "cover.png",
        "width": 1024,
        "height": 1024,
    },
)


def screenshot(html: Path, dest: Path, width: int, height: int) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        shot = Path(tmp) / "shot.png"
        cmd = [
            CHROME,
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--disable-dev-shm-usage",
            "--hide-scrollbars",
            "--force-device-scale-factor=1",
            "--default-background-color=FF09090A",
            f"--window-size={width},{height}",
            "--virtual-time-budget=4000",
            f"--screenshot={shot}",
            html.resolve().as_uri(),
        ]
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        deadline = time.time() + 20
        try:
            while time.time() < deadline:
                if shot.exists() and shot.stat().st_size > 0:
                    time.sleep(0.35)
                    break
                if proc.poll() is not None:
                    break
                time.sleep(0.1)
            if not shot.exists() or shot.stat().st_size == 0:
                stderr = proc.stderr.read().decode("utf-8", "replace") if proc.stderr else ""
                raise SystemExit(f"Chrome did not write {shot}\n{stderr}")
            shutil.copyfile(shot, dest)
        finally:
            if proc.poll() is None:
                proc.kill()
                proc.wait(timeout=5)


def main() -> None:
    if not CHROME:
        raise SystemExit("Headless Chrome is required to render artwork.")
    selected = set(sys.argv[1:])
    jobs = JOBS
    if selected:
        jobs = tuple(job for job in JOBS if job["out"].name in selected or job["html"].stem in selected)
        if not jobs:
            names = ", ".join(job["out"].name for job in JOBS)
            raise SystemExit(f"Unknown artwork job. Choose from: {names}")
    for job in jobs:
        screenshot(job["html"], job["out"], job["width"], job["height"])
        print(f"Wrote {job['out']} ({job['width']}x{job['height']})")


if __name__ == "__main__":
    main()
