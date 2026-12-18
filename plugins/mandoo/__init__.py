from pathlib import Path


def _description(skill_md: Path) -> str:
    text = skill_md.read_text(encoding="utf-8").replace("\r\n", "\n")
    if not text.startswith("---\n"):
        return ""
    header = text[4 : text.find("\n---", 4)]
    for line in header.splitlines():
        key, _, raw = line.partition(":")
        if key.strip() == "description":
            value = raw.strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "'\"":
                value = value[1:-1].replace("''", "'")
            return value
    return ""


def register(ctx) -> None:
    for skill_dir in sorted((Path(__file__).parent / "skills").iterdir()):
        skill_md = skill_dir / "SKILL.md"
        if skill_md.is_file():
            ctx.register_skill(skill_dir.name, skill_md, _description(skill_md))
