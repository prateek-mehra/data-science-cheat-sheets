"""Transcribe an interview recording locally with mlx-whisper (Apple silicon).

Setup (once):
    brew install ffmpeg python@3.12
    python3.12 -m venv tools/.venv-whisper
    tools/.venv-whisper/bin/pip install mlx-whisper

Usage:
    tools/.venv-whisper/bin/python tools/transcribe_interview.py ~/Downloads/round1.mp3 company-r1

Writes interviews/<slug>/transcript.txt ([hh:mm:ss] per segment) and
transcript.json (raw segments). interviews/ is git-ignored: recordings and
transcripts stay private; only learnings go on the cheat sheet.
"""
import json
import sys
from pathlib import Path

import mlx_whisper

MODEL = "mlx-community/whisper-large-v3-turbo"
# Biases the decoder toward technical spellings.
PROMPT = (
    "Backend system design interview. API, REST, gRPC, database, SQL, NoSQL, "
    "sharding, replication, cache, Redis, Kafka, queue, load balancer, "
    "microservices, CAP theorem, consistency, availability, latency, QPS."
)


def stamp(seconds: float) -> str:
    s = int(seconds)
    return f"{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}"


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    audio, slug = Path(sys.argv[1]).expanduser(), sys.argv[2]
    out = Path(__file__).resolve().parent.parent / "interviews" / slug
    out.mkdir(parents=True, exist_ok=True)

    result = mlx_whisper.transcribe(
        str(audio),
        path_or_hf_repo=MODEL,
        language="en",
        initial_prompt=PROMPT,
        condition_on_previous_text=False,  # avoids repetition loops on long audio
        verbose=False,
    )
    segments = [
        {"start": round(s["start"], 2), "end": round(s["end"], 2), "text": s["text"].strip()}
        for s in result["segments"]
    ]
    (out / "transcript.json").write_text(json.dumps(segments, indent=1))
    (out / "transcript.txt").write_text(
        "\n".join(f"[{stamp(s['start'])}] {s['text']}" for s in segments) + "\n"
    )
    print(f"{len(segments)} segments -> {out / 'transcript.txt'}")


if __name__ == "__main__":
    main()
