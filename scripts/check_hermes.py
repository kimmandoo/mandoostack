"""Load the generated Hermes entry point with a stub context and check what it registers."""
import importlib.util
import sys
from pathlib import Path

sys.dont_write_bytecode = True

PLUGIN = Path(__file__).resolve().parent.parent / "plugins" / "mandoo"


class StubContext:
    def __init__(self):
        self.skills = []

    def register_skill(self, name, path, description):
        self.skills.append((name, Path(path), description))


def main():
    spec = importlib.util.spec_from_file_location("mandoo_hermes_entry", PLUGIN / "__init__.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    ctx = StubContext()
    module.register(ctx)

    on_disk = sorted(p.name for p in (PLUGIN / "skills").iterdir() if p.is_dir())
    registered = sorted(name for name, _, _ in ctx.skills)
    errors = []
    if registered != on_disk:
        errors.append(f"registered {registered}, folders {on_disk}")
    for name, path, description in ctx.skills:
        if not path.is_file():
            errors.append(f"{name}: {path} is not a file")
        if not description.strip():
            errors.append(f"{name}: empty description")

    if errors:
        print("Hermes entry point check failed:\n  " + "\n  ".join(errors), file=sys.stderr)
        return 1
    print(f"Hermes entry point registers {len(ctx.skills)} skills.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
