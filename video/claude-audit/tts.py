#!/usr/bin/env python3
"""Record voiceover beats for the Claude Code 2.1.358 & Safe Trace Demo via ElevenLabs /with-timestamps.
Writes private/video/claude-audit/audio/vo/<id>.mp3 and <id>.json.
"""
import base64, json, os, re, subprocess, sys, urllib.error, urllib.parse, urllib.request
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from common import private_dir, elevenlabs_key  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = private_dir("video", "claude-audit", "audio", "vo")
cfg = json.load(open(os.path.join(HERE, "vo.json")))
texts = [" ".join(p[0] for p in b["phrases"]) for b in cfg["beats"]]


def api_headers():
    key = elevenlabs_key()
    if not key:
        raise SystemExit("ELEVENLABS_API_KEY missing from env or .env")
    return {
        "xi-api-key": key,
        "Content-Type": "application/json",
        "Accept": "application/json",
    }


def post_json(url, payload, timeout=180):
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=api_headers(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8")), None
    except urllib.error.HTTPError as e:
        err_text = e.read().decode("utf-8", errors="replace")
        return e.code, None, err_text


def words_of(al, t0, t1):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    out, cur, cs, prev_end = [], "", None, 0
    for c, a, b in zip(chars, st, en):
        if a < t0 - 1e-3 or a > t1 + 1e-3:
            continue
        if c.isspace():
            if cur:
                out.append([cur, cs, prev_end])
                cur = ""
            continue
        if not cur:
            cs = a
        cur += c
        prev_end = b
    if cur:
        out.append([cur, cs, prev_end])
    return out


def write_beat(i, b, al):
    raw = os.path.join(OUT, b["id"] + ".raw.mp3")
    tempo = cfg.get("tempo", 1.0)
    al = {k: (list(v) if not k.endswith("seconds") else [x / tempo for x in v]) for k, v in al.items()}
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-filter:a", f"atempo={tempo}", "-b:a", "192k", os.path.join(OUT, b["id"] + ".mp3")],
        check=True,
    )
    spans, pos = [], 0
    for p in b["phrases"]:
        s = texts[i].index(p[0], pos)
        e = s + len(p[0])
        pos = e
        spans.append({
            "say": p[0],
            "show": p[1] if len(p) > 1 else p[0],
            "t0": al["character_start_times_seconds"][s],
            "t1": al["character_end_times_seconds"][e - 1],
        })
    words = words_of(al, 0, 1e9)
    json.dump(
        {"text": texts[i], "model": cfg["model"], "tempo": tempo, "alignment": al, "phrases": spans, "words": words},
        open(os.path.join(OUT, b["id"] + ".json"), "w"),
        indent=1,
    )
    print(f"{b['id']:10s} {spans[-1]['t1']:.2f}s")


def main():
    only = set(a for a in sys.argv[1:] if not a.startswith("-"))
    model = cfg["model"]
    for i, b in enumerate(cfg["beats"]):
        if only and b["id"] not in only:
            continue
        body = {"text": texts[i], "model_id": model, "voice_settings": cfg["settings"]}
        ctx = {"previous_text": texts[i - 1] if i else None, "next_text": texts[i + 1] if i + 1 < len(texts) else None}
        url = (
            f"https://api.elevenlabs.io/v1/text-to-speech/{cfg['voice']}/with-timestamps"
            f"?{urllib.parse.urlencode({'output_format': 'mp3_44100_192'})}"
        )
        d = None
        last_err = None
        for attempt in (dict(body, **{k: v for k, v in ctx.items() if v}), body):
            status, data, err = post_json(url, attempt, timeout=180)
            if status == 200 and data is not None:
                d = data
                break
            last_err = f"{status} {(err or '')[:200]}"
            print("  retry without context:", last_err)
        if d is None:
            raise SystemExit(f"ElevenLabs failed for {b['id']}: {last_err}")
        open(os.path.join(OUT, b["id"] + ".raw.mp3"), "wb").write(base64.b64decode(d["audio_base64"]))
        json.dump(d["alignment"], open(os.path.join(OUT, b["id"] + ".raw.json"), "w"))
        write_beat(i, b, d["alignment"])


if __name__ == "__main__":
    main()
