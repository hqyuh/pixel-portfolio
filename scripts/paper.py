"""Seamlessly tiling paper grain and ink speckle.

Run from the project root: python scripts/paper.py
"""

import numpy as np
from PIL import Image

rng = np.random.default_rng(7)


def blur(noise, sigma_x, sigma_y=None):
    """Gaussian blur in the frequency domain, so the result wraps at the edges."""
    sigma_y = sigma_y or sigma_x
    height, width = noise.shape
    fy = np.fft.fftfreq(height)[:, None]
    fx = np.fft.fftfreq(width)[None]
    kernel = np.exp(-2 * np.pi**2 * ((fx * sigma_x) ** 2 + (fy * sigma_y) ** 2))
    blurred = np.fft.ifft2(np.fft.fft2(noise) * kernel).real
    return blurred / blurred.std()


def save(path, color, alpha, alpha_quality):
    """Save a single-colour image whose texture lives in the alpha channel."""
    pixels = np.zeros((*alpha.shape, 4), "uint8")
    pixels[..., :3] = color
    pixels[..., 3] = alpha
    Image.fromarray(pixels).save(path, quality=40, alpha_quality=alpha_quality)


# paper grain: fine dots, short horizontal fibres and soft blotches
size = (480, 480)
grain = (
    blur(rng.normal(size=size), 0.7) * 0.5
    + blur(rng.normal(size=size), 2.6, 0.8) * 0.5
    + blur(rng.normal(size=size), 14) * 0.5
)
save("src/img/paper.webp", (96, 78, 48), np.clip(grain * 4 + 3, 0, 15), alpha_quality=60)

# ink speckle: sparse light spots
size = (360, 360)
spots = blur(rng.normal(size=size), 1.1) + blur(rng.normal(size=size), 26) * 0.75
alpha = np.clip((spots - 2.55) * 330, 0, 210)
save("src/img/speck.webp", (246, 243, 230), alpha, alpha_quality=70)
print((alpha > 60).mean())
