import math
import random
import struct
import wave
from array import array
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'apps' / 'opera-sidebar' / 'src' / 'assets' / 'audio' / 'violet-moon.wav'
SAMPLE_RATE = 22_050
BAR_SECONDS = 8
CHORDS = (
    (146.83, 174.61, 220.00, 293.66),
    (116.54, 146.83, 174.61, 233.08),
    (130.81, 174.61, 220.00, 261.63),
    (130.81, 164.81, 196.00, 261.63),
    (98.00, 146.83, 196.00, 233.08),
    (110.00, 146.83, 220.00, 261.63),
    (116.54, 146.83, 174.61, 233.08),
    (110.00, 138.59, 164.81, 220.00),
)


def add_pluck(samples: array, start: float, frequency: float, duration: float, amplitude: float, seed: int) -> None:
    rng = random.Random(seed)
    delay = max(2, round(SAMPLE_RATE / frequency))
    ring = [rng.uniform(-1.0, 1.0) for _ in range(delay)]
    start_index = round(start * SAMPLE_RATE)
    length = min(round(duration * SAMPLE_RATE), len(samples) - start_index)
    for offset in range(max(0, length)):
        ring_index = offset % delay
        value = ring[ring_index]
        ring[ring_index] = 0.498 * (value + ring[(ring_index + 1) % delay])
        time = offset / SAMPLE_RATE
        attack = min(1.0, time / 0.012)
        envelope = attack * math.exp(-2.8 * time / duration)
        samples[start_index + offset] += value * amplitude * envelope


def add_soft_tone(samples: array, start: float, frequency: float, duration: float, amplitude: float) -> None:
    start_index = round(start * SAMPLE_RATE)
    length = min(round(duration * SAMPLE_RATE), len(samples) - start_index)
    phase = 0.0
    step = 2 * math.pi * frequency / SAMPLE_RATE
    for offset in range(max(0, length)):
        time = offset / SAMPLE_RATE
        envelope = math.sin(math.pi * min(1.0, time / duration)) ** 2
        shimmer = math.sin(phase) + 0.22 * math.sin(phase * 2.01)
        samples[start_index + offset] += shimmer * amplitude * envelope
        phase += step


def main() -> None:
    duration = BAR_SECONDS * len(CHORDS)
    samples = array('f', [0.0]) * (duration * SAMPLE_RATE)
    pattern = (0, 2, 1, 3, 2, 0, 1, 2, 0, 3, 1, 2, 0, 2, 1, 3)

    for bar, chord in enumerate(CHORDS):
        bar_start = bar * BAR_SECONDS
        add_soft_tone(samples, bar_start, chord[0] / 2, BAR_SECONDS, 0.035)
        add_soft_tone(samples, bar_start, chord[1] / 2, BAR_SECONDS, 0.025)
        for step, note_index in enumerate(pattern):
            start = bar_start + step * 0.5
            octave = 2 if step in (3, 7, 11, 15) else 1
            add_pluck(samples, start, chord[note_index] * octave, 1.45, 0.16, bar * 100 + step)
            if step % 4 == 2:
                add_soft_tone(samples, start, chord[note_index] * 4, 0.8, 0.025)

    delay = round(0.29 * SAMPLE_RATE)
    for index in range(delay, len(samples)):
        samples[index] += samples[index - delay] * 0.13

    fade = SAMPLE_RATE
    for index in range(fade):
        samples[index] *= index / fade
        samples[-1 - index] *= index / fade

    peak = max(abs(value) for value in samples) or 1.0
    gain = 0.78 / peak
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUTPUT), 'wb') as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        for value in samples:
            pcm = max(-32767, min(32767, round(value * gain * 32767)))
            output.writeframesraw(struct.pack('<h', pcm))

    print(f'Generated original offline ambience: {OUTPUT} ({duration}s)')


if __name__ == '__main__':
    main()
