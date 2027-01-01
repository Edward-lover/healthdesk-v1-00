"""Generate the HealthDesk app icons using only the Python standard library."""
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def color_at(x, y):
    # Keep the white clinic mark within the central maskable safe area.
    cross = (0.43 <= x <= 0.57 and 0.25 <= y <= 0.65) or (0.30 <= x <= 0.70 and 0.38 <= y <= 0.52)
    desk = 0.30 <= x <= 0.70 and 0.70 <= y <= 0.75
    return (255, 255, 255) if cross or desk else (20, 101, 78)

def chunk(kind, data):
    return struct.pack('!I', len(data)) + kind + data + struct.pack('!I', zlib.crc32(kind + data) & 0xffffffff)

for size in (192, 512):
    rows = bytearray()
    for y in range(size):
        rows.append(0)
        for x in range(size):
            samples = [color_at((x + dx) / size, (y + dy) / size)
                       for dx in (0.25, 0.75) for dy in (0.25, 0.75)]
            rows.extend(round(sum(c[i] for c in samples) / 4) for i in range(3))
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('!2I5B', size, size, 8, 2, 0, 0, 0))
    png += chunk(b'IDAT', zlib.compress(bytes(rows), 9)) + chunk(b'IEND', b'')
    (ROOT / f'icon-{size}.png').write_bytes(png)
