#!/usr/bin/env python3
"""Make the photo files of the printed A5 book.

    uv run --no-project --with numpy --with opencv-python-headless scripts/print-photos.py LARGE_DIR [LIST]

LARGE_DIR holds larger copies of files in photos/, under the same names. LIST is a JSON object {name: "opening"|"wide"|"column"}.
An opening fills the top of a chapter, a wide photo runs across the page and a column photo is 57.5 mm wide. Dark photos are lightened, because
toner prints darker than a screen. photos/print.js lists the results for booklet.js.
"""
import json, os, sys
import cv2, numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "photos")
OUT = os.path.join(ROOT, "print")
WIDTH = {"opening": 1400, "wide": 1200, "column": 900}
GRAIN = {"audio-deseos.jpg", "audio-domes-cuenca.jpg", "audio-salt-dome.jpg"}
LIGHT = 112  # the mean lightness wanted on paper, 0 to 255


def lighten(image):
    """Raise the shadows and leave the bright areas alone."""
    lab = cv2.cvtColor(image.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    L = lab[:, :, 0] / 100
    mean = L.mean() * 255
    if mean >= LIGHT - 6:
        return image
    gamma = max(.45, np.log(LIGHT / 255) / np.log(max(mean, 1) / 255))
    raised = np.power(np.clip(L, 1e-4, 1), gamma)
    dark = np.clip((.75 - cv2.GaussianBlur(L, (0, 0), image.shape[1] / 40)) / .75, 0, 1)
    new = L + (raised - L) * (.35 + .65 * dark)
    lab[:, :, 1:] *= np.clip(new / np.maximum(L, .02), 1, 1.35)[..., None]
    lab[:, :, 0] = new * 100
    return (np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2BGR), 0, 1) * 255).round().astype(np.uint8)


def main(large, chosen):
    os.makedirs(OUT, exist_ok=True)
    sizes = {}
    for name, use in sorted(chosen.items()):
        source = next(p for p in (os.path.join(large, name), os.path.join(ROOT, name)) if os.path.exists(p))
        image = cv2.imread(source)
        width = min(WIDTH[use], image.shape[1])
        image = cv2.resize(image, (width, round(image.shape[0] * width / image.shape[1])), interpolation=cv2.INTER_AREA)
        if name in GRAIN:
            image = cv2.fastNlMeansDenoisingColored(image, None, 6, 10, 7, 21)
        cv2.imwrite(os.path.join(OUT, name), lighten(image), [cv2.IMWRITE_JPEG_QUALITY, 82, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
        sizes[name] = [width, image.shape[0]]
    for old in set(os.listdir(OUT)) - set(sizes):
        os.remove(os.path.join(OUT, old))
    rows = ",\n".join(f'  "{n}": [{w}, {h}]' for n, (w, h) in sizes.items())
    with open(os.path.join(ROOT, "print.js"), "w") as f:
        f.write("// Larger or lighter copies for the printed A5 book, in photos/print/. Made by scripts/print-photos.py.\n"
                f"const PRINT_PHOTOS = {{\n{rows}\n}};\n")
    print(len(sizes), "photos,", round(sum(os.path.getsize(os.path.join(OUT, n)) for n in sizes) / 1e6, 1), "MB")


if __name__ == "__main__":
    main(sys.argv[1], json.load(open(sys.argv[2])))
