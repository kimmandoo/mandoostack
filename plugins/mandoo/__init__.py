import json
import re
from pathlib import Path


def _description(skill_md: Path) -> str:
    text = skill_md.read_text(encoding="utf-8").replace("\r\n", "\n")
    if not text.startswith("---\n"):
        return ""
    end = text.find("\n---\n", 4)
    if end < 0:
        return ""
    lines = text[4:end].splitlines()
    for idx, line in enumerate(lines):
        key, sep, raw = line.partition(":")
        if not sep or key.strip() != "description":
            continue
        value = raw.strip()
        if re.fullmatch(r"[>|][+-]?", value):
            block: list[str] = []
            j = idx + 1
            while j < len(lines) and (not lines[j] or lines[j][0].isspace()):
                block.append(lines[j])
                j += 1
            non_empty = [b for b in block if b.strip()]
            if not non_empty:
                return ""
            indent = min(len(b) - len(b.lstrip()) for b in non_empty)
            stripped = "\n".join(b[indent:] for b in block)
            if value.startswith(">"):
                stripped = re.sub(r"([^\n])\n([^\n])", r"\1 \2", stripped)
            return stripped.rstrip("\n") if value.endswith("-") else stripped.rstrip("\n") + "\n"
        if len(value) >= 2 and value[0] == value[-1] == "'":
            return value[1:-1].replace("''", "'")
        if len(value) >= 2 and value[0] == value[-1] == '"':
            return json.loads(value)
        return value
    return ""


def register(ctx) -> None:
    for skill_dir in sorted((Path(__file__).parent / "skills").iterdir()):
        skill_md = skill_dir / "SKILL.md"
        if skill_md.is_file():
            ctx.register_skill(skill_dir.name, skill_md, _description(skill_md))
