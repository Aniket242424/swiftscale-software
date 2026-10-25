import os
import cv2
import numpy as np
from PIL import Image, ImageDraw

def create_all_assets():
    # 1. Base image
    base_img_path = 'Swift_scale_logo.jpeg'
    im = Image.open(base_img_path).convert('RGB')
    arr = np.array(im)

    # Letter crop boxes from original
    letters_info = [
        ('S', 458, 489),
        ('O', 526, 566),
        ('F', 605, 634),
        ('T', 671, 703),
        ('W', 739, 795),
        ('A', 830, 869),
        ('R', 907, 940),
        ('E', 979, 1009),
    ]

    letter_patches = []
    for name, x1, x2 in letters_info:
        patch = im.crop((x1, 730, x2, 780))
        letter_patches.append((name, patch, x2 - x1))

    # Background color in the subtitle region
    bg_color = (253, 254, 249)

    # Create the updated full JPEG with "SOFTWARE" centered
    gaps = [37, 39, 37, 37, 36, 38, 38]
    total_w = sum(w for _, _, w in letter_patches) + sum(gaps)
    start_x = int(round(767.0 - total_w / 2.0))
    
    clean_im = im.copy()
    draw = ImageDraw.Draw(clean_im)
    draw.rectangle([300, 725, 1200, 785], fill=bg_color)
    
    curr_x = start_x
    for i, (name, patch, w) in enumerate(letter_patches):
        clean_im.paste(patch, (curr_x, 730))
        if i < len(gaps):
            curr_x += w + gaps[i]

    # Save the updated source JPEG
    clean_im.save('Swift_scale_logo.jpeg', quality=95)
    clean_im.save('public/swiftscale-logo.jpeg', quality=95)
    print("Updated Swift_scale_logo.jpeg and public/swiftscale-logo.jpeg")

    # 2. Generate Transparent Full Logo (tight crop)
    tight_box = (335, 215, 1200, 785)
    tight_crop = clean_im.crop(tight_box)
    t_arr = np.array(tight_crop, dtype=np.float32)
    bg = np.array([253.0, 254.0, 249.0], dtype=np.float32)

    ratio = np.clip(t_arr / bg, 0.0, 1.0)
    alpha = 1.0 - np.min(ratio, axis=2)
    alpha = np.clip((alpha - 0.03) / (1.0 - 0.03), 0.0, 1.0)

    fg = np.zeros_like(t_arr)
    valid = alpha > 0.005
    for c in range(3):
        fg[..., c] = np.where(
            valid,
            np.clip((t_arr[..., c] - (1.0 - alpha) * bg[c]) / np.maximum(alpha, 0.001), 0.0, 255.0),
            0.0
        )

    out_arr = np.dstack([fg, alpha * 255.0]).astype(np.uint8)
    transparent_logo = Image.fromarray(out_arr, 'RGBA')
    transparent_logo.save('public/swiftscale-logo.png')
    transparent_logo.save('public/swiftscale-logo-llp.png')
    print("Saved public/swiftscale-logo.png and updated swiftscale-logo-llp.png")

    # 3. Create White version for Dark Backgrounds
    # In this version, navy pixels become white, while orange stays orange
    logo_data = np.array(transparent_logo).astype(np.float32)
    # Identify navy vs orange
    is_navy = (logo_data[..., 0] < 80) & (logo_data[..., 1] < 120) & (logo_data[..., 3] > 20)
    white_logo_data = logo_data.copy()
    white_logo_data[is_navy, 0] = 255
    white_logo_data[is_navy, 1] = 255
    white_logo_data[is_navy, 2] = 255
    white_logo = Image.fromarray(white_logo_data.astype(np.uint8), 'RGBA')
    white_logo.save('public/swiftscale-logo-white.png')
    print("Saved public/swiftscale-logo-white.png")

    # 4. Generate Mark Only (Bird + Bars)
    mark_box = (170, 12, 696, 286)
    mark_img = transparent_logo.crop(mark_box)
    mark_img.save('public/swiftscale-mark.png')

    mark_white_img = white_logo.crop(mark_box)
    mark_white_img.save('public/swiftscale-mark-white.png')
    print("Saved public/swiftscale-mark.png and mark-white.png")

    # 5. Generate Favicon SVG & Mark SVG with smooth tracing
    mark_cv = cv2.imread('public/swiftscale-mark.png', cv2.IMREAD_UNCHANGED)
    m_alpha = mark_cv[:, :, 3]
    m_b, m_g, m_r = mark_cv[:, :, 0], mark_cv[:, :, 1], mark_cv[:, :, 2]

    is_orange = ((m_r > 150) & (m_b < 100) & (m_alpha > 50)).astype(np.uint8) * 255
    is_navy = ((m_r < 60) & (m_g < 100) & (m_alpha > 50)).astype(np.uint8) * 255

    def mask_to_svg_paths(mask, eps=0.6):
        contours, _ = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_TC89_KCOS)
        paths = []
        for cnt in contours:
            if cv2.contourArea(cnt) < 20:
                continue
            approx = cv2.approxPolyDP(cnt, eps, True)
            pts = approx.reshape(-1, 2)
            d = f"M {pts[0][0]} {pts[0][1]} "
            for pt in pts[1:]:
                d += f"L {pt[0]} {pt[1]} "
            d += "Z"
            paths.append(d)
        return " ".join(paths)

    navy_path = mask_to_svg_paths(is_navy, eps=0.5)
    orange_path = mask_to_svg_paths(is_orange, eps=0.5)
    mh, mw = mark_cv.shape[:2]

    mark_svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {mw} {mh}" fill="none">
  <path d="{navy_path}" fill="currentColor" fill-rule="evenodd" />
  <path d="{orange_path}" fill="#FD6604" fill-rule="evenodd" />
</svg>'''

    with open('public/swiftscale-mark.svg', 'w') as f:
        f.write(mark_svg)
    print("Saved public/swiftscale-mark.svg")

    # Favicon square icon
    favicon_svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a192f" />
      <stop offset="100%" stop-color="#022448" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#bgGrad)" />
  <g transform="translate(14, 28) scale(0.19)">
    <path d="{navy_path}" fill="#FFFFFF" fill-rule="evenodd" />
    <path d="{orange_path}" fill="#FD6604" fill-rule="evenodd" />
  </g>
</svg>'''

    with open('public/swiftscale-ss-square.svg', 'w') as f:
        f.write(favicon_svg)
    with open('public/swiftscale-logo-simple.svg', 'w') as f:
        f.write(favicon_svg)
    with open('public/swiftscale-ss-logo.svg', 'w') as f:
        f.write(favicon_svg)
    print("Saved public/swiftscale-ss-square.svg and favicon variants")

if __name__ == '__main__':
    create_all_assets()
