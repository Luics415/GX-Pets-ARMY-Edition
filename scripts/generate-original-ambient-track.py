import math
import random
import struct
import wave
from array import array
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / 'apps' / 'opera-sidebar' / 'src' / 'assets' / 'audio'
SAMPLE_RATE = 22_050
BAR_SECONDS = 8

TRACKS = (
    {
        'file': 'ambient-park.wav',
        'chords': (
            (146.83, 196.00, 246.94, 293.66), (130.81, 164.81, 196.00, 261.63),
            (174.61, 220.00, 261.63, 329.63), (146.83, 196.00, 246.94, 293.66),
            (164.81, 207.65, 246.94, 329.63), (130.81, 174.61, 220.00, 261.63),
            (146.83, 185.00, 220.00, 293.66), (146.83, 196.00, 246.94, 293.66),
        ),
        'pattern': (0, 2, 1, 3, 1, 2, 0, 2, 1, 3, 2, 1, 0, 2, 1, 3),
        'pluck_amp': 0.145, 'pluck_duration': 1.2, 'pad_amp': 0.03,
        'shimmer_amp': 0.032, 'echo_seconds': 0.37, 'echo_mix': 0.1, 'seed': 1_000,
    },
    {
        'file': 'ambient-rooftop.wav',
        'chords': (
            (110.00, 138.59, 164.81, 220.00), (98.00, 123.47, 146.83, 196.00),
            (116.54, 146.83, 174.61, 233.08), (103.83, 130.81, 164.81, 207.65),
            (110.00, 138.59, 174.61, 220.00), (92.50, 116.54, 146.83, 185.00),
            (98.00, 123.47, 164.81, 196.00), (110.00, 138.59, 164.81, 220.00),
        ),
        'pattern': (0, 1, 3, 2, 0, 2, 1, 3, 0, 1, 2, 3, 1, 2, 0, 3),
        'pluck_amp': 0.13, 'pluck_duration': 1.75, 'pad_amp': 0.042,
        'shimmer_amp': 0.02, 'echo_seconds': 0.43, 'echo_mix': 0.16, 'seed': 2_000,
    },
    {
        'file': 'ambient-forest.wav',
        'chords': (
            (130.81, 164.81, 196.00, 261.63), (146.83, 185.00, 220.00, 293.66),
            (164.81, 196.00, 246.94, 329.63), (123.47, 164.81, 196.00, 246.94),
            (130.81, 174.61, 220.00, 261.63), (146.83, 196.00, 246.94, 293.66),
            (123.47, 155.56, 196.00, 246.94), (130.81, 164.81, 196.00, 261.63),
        ),
        'pattern': (0, 2, 3, 1, 2, 0, 3, 1, 0, 3, 2, 1, 2, 0, 1, 3),
        'pluck_amp': 0.12, 'pluck_duration': 1.35, 'pad_amp': 0.035,
        'shimmer_amp': 0.04, 'echo_seconds': 0.31, 'echo_mix': 0.12, 'seed': 3_000,
    },
    {
        'file': 'ambient-cozy.wav',
        'chords': (
            (130.81, 164.81, 196.00, 261.63), (110.00, 138.59, 164.81, 220.00),
            (146.83, 174.61, 220.00, 293.66), (98.00, 130.81, 164.81, 196.00),
            (116.54, 146.83, 174.61, 233.08), (130.81, 164.81, 207.65, 261.63),
            (110.00, 146.83, 174.61, 220.00), (130.81, 164.81, 196.00, 261.63),
        ),
        'pattern': (0, 1, 2, 1, 3, 1, 2, 0, 0, 2, 1, 3, 2, 1, 0, 2),
        'pluck_amp': 0.11, 'pluck_duration': 1.9, 'pad_amp': 0.045,
        'shimmer_amp': 0.018, 'echo_seconds': 0.34, 'echo_mix': 0.11, 'seed': 4_000,
    },
    {
        'file': 'violet-moon.wav',
        'chords': (
            (146.83, 174.61, 220.00, 293.66), (116.54, 146.83, 174.61, 233.08),
            (130.81, 174.61, 220.00, 261.63), (130.81, 164.81, 196.00, 261.63),
            (98.00, 146.83, 196.00, 233.08), (110.00, 146.83, 220.00, 261.63),
            (116.54, 146.83, 174.61, 233.08), (110.00, 138.59, 164.81, 220.00),
        ),
        'pattern': (0, 2, 1, 3, 2, 0, 1, 2, 0, 3, 1, 2, 0, 2, 1, 3),
        'pluck_amp': 0.16, 'pluck_duration': 1.45, 'pad_amp': 0.035,
        'pad_secondary_amp': 0.025, 'shimmer_amp': 0.025,
        'echo_seconds': 0.29, 'echo_mix': 0.13, 'seed': 0,
    },
    {
        'file': 'ambient-stadium.wav',
        'chords': (
            (146.83, 185.00, 220.00, 293.66), (164.81, 207.65, 246.94, 329.63),
            (110.00, 146.83, 220.00, 293.66), (130.81, 164.81, 196.00, 261.63),
            (146.83, 196.00, 246.94, 293.66), (174.61, 220.00, 261.63, 349.23),
            (130.81, 174.61, 220.00, 261.63), (146.83, 185.00, 220.00, 293.66),
        ),
        'pattern': (0, 3, 2, 3, 1, 3, 2, 0, 0, 2, 3, 1, 2, 3, 1, 3),
        'pluck_amp': 0.17, 'pluck_duration': 1.05, 'pad_amp': 0.028,
        'shimmer_amp': 0.05, 'echo_seconds': 0.25, 'echo_mix': 0.14, 'seed': 5_000,
    },
    {
        'file': 'ambient-gx-city.wav',
        'chords': (
            (103.83, 130.81, 155.56, 207.65), (116.54, 146.83, 174.61, 233.08),
            (98.00, 123.47, 164.81, 196.00), (130.81, 164.81, 207.65, 261.63),
            (103.83, 138.59, 164.81, 207.65), (110.00, 146.83, 185.00, 220.00),
            (116.54, 155.56, 196.00, 233.08), (103.83, 130.81, 155.56, 207.65),
        ),
        'pattern': (0, 2, 3, 1, 0, 3, 1, 2, 0, 2, 1, 3, 0, 3, 2, 1),
        'pluck_amp': 0.14, 'pluck_duration': 1.25, 'pad_amp': 0.034,
        'shimmer_amp': 0.045, 'echo_seconds': 0.22, 'echo_mix': 0.17, 'seed': 6_000,
    },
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


def render_track(track: dict) -> Path:
    chords = track['chords']
    duration = BAR_SECONDS * len(chords)
    samples = array('f', [0.0]) * (duration * SAMPLE_RATE)

    for bar, chord in enumerate(chords):
        bar_start = bar * BAR_SECONDS
        add_soft_tone(samples, bar_start, chord[0] / 2, BAR_SECONDS, track['pad_amp'])
        add_soft_tone(
            samples, bar_start, chord[1] / 2, BAR_SECONDS,
            track.get('pad_secondary_amp', track['pad_amp'] * 0.72),
        )
        for step, note_index in enumerate(track['pattern']):
            start = bar_start + step * 0.5
            octave = 2 if step in (3, 7, 11, 15) else 1
            add_pluck(
                samples, start, chord[note_index] * octave, track['pluck_duration'],
                track['pluck_amp'], track['seed'] + bar * 100 + step,
            )
            if step % 4 == 2:
                add_soft_tone(samples, start, chord[note_index] * 4, 0.8, track['shimmer_amp'])

    delay = round(track['echo_seconds'] * SAMPLE_RATE)
    for index in range(delay, len(samples)):
        samples[index] += samples[index - delay] * track['echo_mix']

    fade = SAMPLE_RATE
    for index in range(fade):
        samples[index] *= index / fade
        samples[-1 - index] *= index / fade

    peak = max(abs(value) for value in samples) or 1.0
    gain = 0.78 / peak
    output_path = OUTPUT_DIR / track['file']
    with wave.open(str(output_path), 'wb') as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        for value in samples:
            pcm = max(-32767, min(32767, round(value * gain * 32767)))
            output.writeframesraw(struct.pack('<h', pcm))
    return output_path


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for track in TRACKS:
        output_path = render_track(track)
        print(f'Generated original offline ambience: {output_path} (64s)')


if __name__ == '__main__':
    main()
