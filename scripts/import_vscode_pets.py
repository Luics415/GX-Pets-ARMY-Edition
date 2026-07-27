#!/usr/bin/env python3
"""Generate GX Pets species definitions from a local vscode-pets checkout.

This deliberately imports metadata and behavior only. It does not copy graphics.
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

SPEED_VALUES = {
    "still": 0,
    "verySlow": 1,
    "slow": 2,
    "normal": 3,
    "fast": 4,
    "veryFast": 5,
}

DEFAULT_EMOJI = {
    "bunny": "🐰", "cat": "🐱", "chicken": "🐔", "clippy": "📎",
    "cockatiel": "🦜", "crab": "🦀", "deno": "🦕", "dog": "🐶",
    "fox": "🦊", "frog": "🐸", "horse": "🐴", "mod": "🤖",
    "monkey": "🐒", "morph": "🟣", "panda": "🐼", "raccoon": "🦝",
    "rat": "🐀", "rocky": "💎", "rubber-duck": "🐥", "skeleton": "💀",
    "snail": "🐌", "snake": "🐍", "squirrel": "🐿️", "totoro": "🐾",
    "turtle": "🐢", "zappy": "⚡",
}

DEFAULT_GREETING = {
    "bunny": "Hop hop!", "cat": "brrr... Meow!", "chicken": "Puk puk!",
    "clippy": "Would you like some assistance?", "cockatiel": "I'm a good bird!",
    "crab": "Crabsolutely clawsome!", "deno": "I ❤️ TS", "dog": "Woof!",
    "fox": "Fox says hello", "frog": "Ribbit!", "horse": "Neigh!",
    "mod": "What are you building today?", "monkey": "Ooh ooh aah aah!",
    "morph": "Spider psycho. 🕷️", "panda": "Zzzz bamboo", "raccoon": "BANZAAAIII",
    "rat": "Rat noises...", "rocky": "I always rock!", "rubber-duck": "Quack!",
    "skeleton": "Bone to be Wild!", "snail": "Hello!", "snake": "Sss... I'm a snake!",
    "squirrel": "Got any nuts?!", "totoro": "Try laughing.",
    "turtle": "Slow and steady wins the race!", "zappy": "Hello, this is Zappy!",
}


def balanced_block(text: str, start: int, open_char: str = "{", close_char: str = "}") -> str:
    depth = 0
    quote: str | None = None
    escaped = False
    for index in range(start, len(text)):
        char = text[index]
        if quote:
            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == quote:
                quote = None
            continue
        if char in "'\"`":
            quote = char
            continue
        if char == open_char:
            depth += 1
        elif char == close_char:
            depth -= 1
            if depth == 0:
                return text[start:index + 1]
    raise ValueError("Unbalanced source block")


def enum_values(text: str, enum_name: str) -> dict[str, str]:
    match = re.search(rf"(?:const\s+)?enum\s+{enum_name}\s*\{{", text)
    if not match:
        raise ValueError(f"Could not find enum {enum_name}")
    block = balanced_block(text, text.index("{", match.start()))
    return dict(re.findall(r"(\w+)\s*=\s*'([^']+)'", block))


def parse_strings(array_block: str) -> list[str]:
    values: list[str] = []
    token = re.compile(r"'((?:\\.|[^'\\])*)'|\"((?:\\.|[^\"\\])*)\"")
    for match in token.finditer(array_block):
        raw = match.group(1) if match.group(1) is not None else match.group(2)
        values.append(bytes(raw, "utf-8").decode("unicode_escape") if "\\" in raw else raw)
    return values


def parse_speed_map(pets_text: str, pet_type_values: dict[str, str]) -> dict[str, int]:
    result: dict[str, int] = {}
    pattern = re.compile(
        r"case\s+PetType\.(\w+):\s*return\s+new\s+\w+\(\.\.\.standardPetArguments,\s*PetSpeed\.(\w+)\)",
        re.S,
    )
    for pet_type_key, speed_key in pattern.findall(pets_text):
        result[pet_type_values[pet_type_key]] = SPEED_VALUES[speed_key]
    return result


def parse_species(path: Path, color_values: dict[str, str], state_values: dict[str, str], speeds: dict[str, int]) -> dict:
    text = path.read_text(encoding="utf-8")
    label_match = re.search(r"label\s*=\s*'([^']+)'", text)
    if not label_match:
        raise ValueError(f"No label in {path}")
    species_id = label_match.group(1)

    colors_start = re.search(r"static\s+possibleColors\s*=\s*\[", text)
    if not colors_start:
        raise ValueError(f"No colors in {path}")
    colors_block = balanced_block(text, text.index("[", colors_start.start()), "[", "]")
    color_keys = re.findall(r"PetColor\.(\w+)", colors_block)
    colors = [color_values[key] for key in color_keys]

    sequence_start = re.search(r"sequence\s*=\s*\{", text)
    if not sequence_start:
        raise ValueError(f"No sequence in {path}")
    sequence_block = balanced_block(text, text.index("{", sequence_start.start()))
    starting_key = re.search(r"startingState\s*:\s*States\.(\w+)", sequence_block).group(1)
    nodes = []
    for node_match in re.finditer(r"state\s*:\s*States\.(\w+)\s*,", sequence_block):
        node_start = sequence_block.rfind("{", 0, node_match.start())
        node_block = balanced_block(sequence_block, node_start)
        possible = re.search(r"possibleNextStates\s*:\s*\[", node_block)
        if not possible:
            continue
        possible_block = balanced_block(node_block, node_block.index("[", possible.start()), "[", "]")
        target_keys = re.findall(r"States\.(\w+)", possible_block)
        nodes.append({
            "state": state_values[node_match.group(1)],
            "possibleNextStates": [state_values[key] for key in target_keys],
        })

    text_without_comments = re.sub(r"//.*", "", text)
    names_match = re.search(r"export\s+const\s+\w+_NAMES[^=]*=\s*\[", text_without_comments)
    names = []
    if names_match:
        names_start = text_without_comments.index("[", names_match.start())
        names_block = balanced_block(text_without_comments, names_start, "[", "]")
        names = parse_strings(names_block)

    movement = {"baseSpeed": speeds[species_id]}
    if species_id == "squirrel":
        movement.update({
            "speedMultiplier": 1.15,
            "climbSpeed": 7,
            "fallSpeed": 15,
            "adaptiveClimbHeight": True,
        })

    return {
        "id": species_id,
        "emoji": DEFAULT_EMOJI[species_id],
        "defaultGreeting": DEFAULT_GREETING[species_id],
        "colors": colors,
        "names": names,
        "movement": movement,
        "legacyBehavior": {
            "startingState": state_values[starting_key],
            "sequenceStates": nodes,
        },
        "assetDirectory": species_id,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path, help="Path to the vscode-pets repository")
    parser.add_argument("output", type=Path, help="Generated TypeScript file")
    args = parser.parse_args()

    types_text = (args.source / "src/common/types.ts").read_text(encoding="utf-8")
    states_text = (args.source / "src/panel/states.ts").read_text(encoding="utf-8")
    pets_text = (args.source / "src/panel/pets.ts").read_text(encoding="utf-8")
    colors = enum_values(types_text, "PetColor")
    pet_types = enum_values(types_text, "PetType")
    states = enum_values(states_text, "States")
    speeds = parse_speed_map(pets_text, pet_types)

    definitions = [
        parse_species(path, colors, states, speeds)
        for path in sorted((args.source / "src/panel/pets").glob("*.ts"))
        if path.stem != "cat"
    ]

    serialized = json.dumps(definitions, ensure_ascii=False, indent=4)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        "// Generated from vscode-pets species metadata. Do not edit by hand.\n"
        "import type { SpeciesDefinition } from '../pet/species';\n\n"
        f"export const BUILT_IN_SPECIES = {serialized} as const satisfies readonly SpeciesDefinition[];\n",
        encoding="utf-8",
    )
    print(f"Generated {len(definitions)} species in {args.output}")


if __name__ == "__main__":
    main()
