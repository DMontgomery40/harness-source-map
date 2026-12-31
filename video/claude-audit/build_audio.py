#!/usr/bin/env python3
"""Compile the exact beat/phrase/word timeline from ElevenLabs audio timestamps and mix the
mastered audio track (voiceover + ducked music bed, -14 LUFS, -1.5 dBTP, 48 kHz stereo WAV).
Writes:
  private/video/claude-audit/timeline.json
  private/video/claude-audit/audio/mix.wav
"""
import json, os, re, subprocess, sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from common import private_dir  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
MEDIA = private_dir("video", "claude-audit")
VOD = os.path.join(MEDIA, "audio", "vo")
MUSIC_BED = os.path.join(private_dir("video", "findings", "audio"), "music_bed.mp3")
FPS = 30

# Exact beat plan: (id, lead_s, tail_s, chapter_chip)
PLAN = [
    ("cold",     0.35, 0.50, "01 · PROFANITY TELEMETRY"),
    ("mood",     0.30, 0.55, "01 · PROFANITY & MOOD"),
    ("finch",    0.30, 0.55, "02 · POST-UMBER FINCH · BINWALK"),
    ("shady",    0.30, 0.55, "03 · COERCION & ROOT CA"),
    ("trace_t3", 0.30, 0.55, "04 · TRACE · T3 MULTI-MACHINE"),
    ("trace_cc", 0.30, 0.55, "05 · TRACE · SAFE CLAUDE CODE"),
    ("close",    0.35, 2.40, ""),
]


def build_timeline():
    script = json.load(open(os.path.join(HERE, "vo.json")))
    by_id = {b["id"]: b for b in script["beats"]}

    sections = []
    captions = []
    vo_entries = []
    t_abs = 0.0

    for bid, lead, tail, chip in PLAN:
        d = json.load(open(os.path.join(VOD, f"{bid}.json")))
        phrases_cfg = by_id[bid]["phrases"]
        vo_dur = d["phrases"][-1]["t1"]
        dur = lead + vo_dur + tail
        t_start = t_abs
        t_end = t_abs + dur

        vo_entries.append({"id": bid, "t": round(t_start + lead, 3), "dur": round(vo_dur, 3)})

        phrase_abs = []
        for idx, p in enumerate(d["phrases"]):
            show = phrases_cfg[idx][1] if len(phrases_cfg[idx]) > 1 else phrases_cfg[idx][0]
            p0 = round(t_start + lead + p["t0"], 3)
            p1 = round(t_start + lead + p["t1"], 3)
            ws = [
                [w[0], round(t_start + lead + w[1], 3), round(t_start + lead + w[2], 3)]
                for w in d["words"]
                if w[1] >= p["t0"] - 1e-3 and w[2] <= p["t1"] + 1e-3
            ]
            phrase_abs.append({"t0": p0, "t1": p1, "show": show})
            captions.append({"beat": bid, "t0": p0, "t1": p1, "text": show, "words": ws})

        sections.append({
            "id": bid,
            "chip": chip,
            "t0": round(t_start, 3),
            "t1": round(t_end, 3),
            "f0": round(t_start * FPS),
            "f1": round(t_end * FPS),
            "voStart": round(t_start + lead, 3),
            "phrases": phrase_abs,
        })
        t_abs = t_end

    # Smooth caption hold slightly between phrases without overlapping the next phrase
    for a, b in zip(captions, captions[1:]):
        a["t1"] = round(min(b["t0"] - 0.03, a["t1"] + 0.42), 3)
    captions[-1]["t1"] = round(captions[-1]["t1"] + 0.7, 3)

    # End card kicks in cleanly right when close beat starts its final phrase
    close_sec = sections[-1]
    card_at = round(close_sec["phrases"][0]["t0"] + 3.2, 3)
    total_frames = round(t_abs * FPS)

    tl = {
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "duration": round(t_abs, 3),
        "totalFrames": total_frames,
        "cardAt": card_at,
        "sections": sections,
        "captions": captions,
        "vo": vo_entries,
    }
    out_tl = os.path.join(MEDIA, "timeline.json")
    json.dump(tl, open(out_tl, "w"), indent=2)
    print(f"wrote {out_tl}: {len(sections)} beats, {len(captions)} captions, {t_abs:.2f}s ({total_frames} frames @ {FPS}fps)")
    return tl


def mix_audio(tl):
    dur = tl["duration"]
    vo = tl["vo"]
    out = os.path.join(MEDIA, "audio", "mix.wav")
    inputs, filt, base = [], [], 0
    has_bed = os.path.exists(MUSIC_BED)
    if has_bed:
        inputs += ["-i", MUSIC_BED]
        base = 1
    for k, v in enumerate(vo):
        inputs += ["-i", os.path.join(VOD, f"{v['id']}.mp3")]
        ms = int(round(v["t"] * 1000))
        filt.append(f"[{k + base}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{k}]")
    n = len(vo)
    filt.append("".join(f"[v{k}]" for k in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={dur}[vo]")
    if has_bed:
        filt.append("[vo]asplit=2[vo1][vo2]")
        filt.append(
            f"[0:a]aresample=48000,aformat=channel_layouts=stereo,"
            f"highshelf=f=7000:g=-4,volume=-17.5dB,"
            f"afade=t=in:st=0:d=0.6,afade=t=out:st={dur - 1.8:.3f}:d=1.8[bed]"
        )
        filt.append("[bed][vo1]sidechaincompress=threshold=0.02:ratio=4:attack=40:release=450[duck]")
        filt.append("[duck][vo2]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
    else:
        filt.append("[vo]loudnorm=I=-14:TP=-1.5:LRA=11[out]")

    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filt),
         "-map", "[out]", "-ar", "48000", "-t", f"{dur:.3f}", out],
        check=True,
    )
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    stats = " ".join(re.findall(r"(I:\s+[-\d.]+ LUFS|Peak:\s+[-\d.]+ dBFS)", r)[-2:])
    print(f"wrote {out} ({stats})")


if __name__ == "__main__":
    tl = build_timeline()
    mix_audio(tl)
