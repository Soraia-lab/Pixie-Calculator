from pathlib import Path
from PIL import Image, ImageDraw

size = 256
img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Outer pink calculator body
draw.rounded_rectangle([32, 16, 224, 240], radius=36, fill="#ff81c0", outline="#ff4d94", width=8)

# Pastel display screen
draw.rounded_rectangle([54, 40, 202, 92], radius=12, fill="#fff4f7")

# 4x4 grid of cute keypad buttons
colors = ["#ffe6f2", "#ffd1e8", "#ffb3d9", "#ff4d94"]
for row in range(4):
    for col in range(4):
        x0 = 54 + col * 40
        y0 = 114 + row * 30
        x1 = x0 + 28
        y1 = y0 + 20
        draw.rounded_rectangle([x0, y0, x1, y1], radius=7, fill=colors[(row + col) % len(colors)])

out_path = Path(__file__).resolve().parent / "pixie-calc.ico"
img.save(
    out_path,
    format="ICO",
    sizes=[(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)],
)
print("Saved:", out_path)