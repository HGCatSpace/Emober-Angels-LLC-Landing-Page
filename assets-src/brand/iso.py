"""Emober Angels isotype (option 1, refined). Geometry in a 100x100 box:
an A whose legs are the two edges of a road converging on the vanishing point;
the counter is the road, with three perspective dashes; a four-point spark sits just above."""
BODY = "M4 100 48.94 25.75 34.8 76h30.4L51.06 25.75 96 100H72l-4.5-16h-35L28 100z"
DASHES = "M48.2 72h3.6l-.4-8h-2.8zM48.6 57h2.8l-.3-7h-2.2zM49 44h2l-.2-5h-1.6z"
SPARK = "M50 4c.8 6 1.6 8 7 9-5.4 1-6.2 3-7 9-.8-6-1.6-8-7-9 5.4-1 6.2-3 7-9z"

def iso(size, body="#13213A", accent="#B0613A", dash=None, label=None):
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" {a}>'
            f'<path d="{BODY}" fill="{body}"/><path d="{DASHES}" fill="{dash or accent}"/><path d="{SPARK}" fill="{accent}"/></svg>')

def seal(size, ring="#13213A", body="#F6F5F1", accent="#B0613A", label=None):
    a = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" {a}><circle cx="50" cy="50" r="50" fill="{ring}"/>'
            f'<g transform="translate(20 17) scale(.6)"><path d="{BODY}" fill="{body}"/><path d="{DASHES}" fill="{accent}"/><path d="{SPARK}" fill="{accent}"/></g></svg>')

if __name__ == "__main__":
    import pathlib, sys
    out = pathlib.Path(sys.argv[1]); x = 'xmlns="http://www.w3.org/2000/svg" '
    files = {"isotype.svg": iso(512), "isotype-navy.svg": iso(512, accent="#13213A"),
             "isotype-reverse.svg": iso(512, body="#F6F5F1"), "favicon.svg": seal(512)}
    for n, s in files.items():
        (out / n).write_text(s.replace("<svg ", "<svg " + x, 1).replace(' width="512" height="512"', "") + "\n")
    assert "M4 100" in files["isotype.svg"]
    print("wrote", ", ".join(files))
