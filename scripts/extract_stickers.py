"""Cut individual doodles out of the sticker sheet as smooth transparent PNGs."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

SOURCE = Path(
    r"C:\Users\AmirHosein\.cursor\projects\d-projects-personal-portfolio\assets\image-3d8d95ca-6c19-4e5c-8441-2c07f7be12d8.png"
)
OUT = Path(r"D:\projects\personal-portfolio\public\stickers")
NEUTRAL = (214, 208, 198)
MAX_STICKER = 36


def label(mask: np.ndarray) -> tuple[np.ndarray, int]:
    h, w = mask.shape
    labels = np.zeros((h, w), dtype=np.int32)
    current = 0
    parent = [0]

    def find(n: int) -> int:
        while parent[n] != n:
            parent[n] = parent[parent[n]]
            n = parent[n]
        return n

    def union(a: int, b: int) -> None:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra

    for y in range(h):
        for x in range(w):
            if not mask[y, x]:
                continue
            left = labels[y, x - 1] if x else 0
            up = labels[y - 1, x] if y else 0
            if left and up:
                labels[y, x] = left
                union(left, up)
            elif left or up:
                labels[y, x] = left or up
            else:
                current += 1
                parent.append(current)
                labels[y, x] = current

    remap: dict[int, int] = {}
    next_id = 1
    for y in range(h):
        for x in range(w):
            lab = labels[y, x]
            if not lab:
                continue
            root = find(lab)
            if root not in remap:
                remap[root] = next_id
                next_id += 1
            labels[y, x] = remap[root]
    return labels, next_id - 1


def boxes_of(labels: np.ndarray, count: int) -> list[list[int]]:
    found: list[list[int] | None] = [None] * (count + 1)
    h, w = labels.shape
    for y in range(h):
        for x in range(w):
            lab = int(labels[y, x])
            if not lab:
                continue
            box = found[lab]
            if box is None:
                found[lab] = [x, y, x, y, 1]
            else:
                box[0] = min(box[0], x)
                box[1] = min(box[1], y)
                box[2] = max(box[2], x)
                box[3] = max(box[3], y)
                box[4] += 1
    return [box for box in found if box and box[4] >= 8]


def can_merge(a: list[int], b: list[int]) -> bool:
    gap = 2
    ax0, ay0, ax1, ay1 = a[:4]
    bx0, by0, bx1, by1 = b[:4]
    separated = ax1 < bx0 - gap or bx1 < ax0 - gap or ay1 < by0 - gap or by1 < ay0 - gap
    if separated:
        return False
    x0, y0 = min(ax0, bx0), min(ay0, by0)
    x1, y1 = max(ax1, bx1), max(ay1, by1)
    return (x1 - x0) <= MAX_STICKER and (y1 - y0) <= MAX_STICKER


def cluster(parts: list[list[int]]) -> list[list[int]]:
    groups = [part[:] for part in parts]
    changed = True
    while changed:
        changed = False
        for i in range(len(groups)):
            for j in range(i + 1, len(groups)):
                if not can_merge(groups[i], groups[j]):
                    continue
                a, b = groups[i], groups[j]
                groups[i] = [
                    min(a[0], b[0]),
                    min(a[1], b[1]),
                    max(a[2], b[2]),
                    max(a[3], b[3]),
                    a[4] + b[4],
                ]
                groups.pop(j)
                changed = True
                break
            if changed:
                break
    return groups


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.png"):
        old.unlink()

    base = Image.open(SOURCE).convert("L")
    sharp = ImageEnhance.Contrast(
        base.filter(ImageFilter.UnsharpMask(radius=1.3, percent=260, threshold=1))
    ).enhance(1.7)
    lum = np.asarray(sharp)
    labels, count = label(lum < 105)
    groups = cluster(boxes_of(labels, count))
    stickers = []
    for box in groups:
        x0, y0, x1, y1, ink = box
        width, height = x1 - x0 + 1, y1 - y0 + 1
        if width < 10 or height < 10 or ink < 10:
            continue
        if ink / (width * height) > 0.55:
            continue
        if width > MAX_STICKER or height > MAX_STICKER:
            continue
        stickers.append((ink, x0, y0, x1, y1))

    stickers.sort(key=lambda item: item[0], reverse=True)
    chosen = stickers[:16]
    height, width = lum.shape
    scale = 8

    for index, (_, x0, y0, x1, y1) in enumerate(chosen, start=1):
        pad = 3
        x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
        x1, y1 = min(width - 1, x1 + pad), min(height - 1, y1 + pad)
        crop = lum[y0 : y1 + 1, x0 : x1 + 1]
        gray = Image.fromarray(crop.astype(np.uint8), mode="L")
        gray = gray.resize((crop.shape[1] * scale, crop.shape[0] * scale), Image.Resampling.LANCZOS)
        gray = Image.eval(gray, lambda pixel: int(max(0, min(255, (pixel - 128) * 1.8 + 128))))
        mask = np.clip((196 - np.asarray(gray, dtype=np.float32)) * 2.4, 0, 255).astype(np.uint8)
        canvas = np.zeros((mask.shape[0], mask.shape[1], 4), dtype=np.uint8)
        canvas[:, :, 0] = NEUTRAL[0]
        canvas[:, :, 1] = NEUTRAL[1]
        canvas[:, :, 2] = NEUTRAL[2]
        canvas[:, :, 3] = mask
        Image.fromarray(canvas, mode="RGBA").save(OUT / f"{index:02d}.png")

    print(f"wrote {len(chosen)} stickers from {len(stickers)} candidates")


if __name__ == "__main__":
    main()
