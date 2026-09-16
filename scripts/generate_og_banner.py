import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_banner():
    WIDTH = 1200
    HEIGHT = 630
    
    # 1. Base dark background - Deep premium dark theme (#0C0F17)
    img = Image.new('RGBA', (WIDTH, HEIGHT), (12, 15, 23, 255))
    
    # 2. Ambient atmospheric glows - Soft & smooth, luxury tech feel
    glow_layer = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow_layer)
    
    # Large soft Discord blurple aura behind title
    glow_draw.ellipse(
        [WIDTH//2 - 380, HEIGHT//2 - 200, WIDTH//2 + 380, HEIGHT//2 + 180],
        fill=(88, 101, 242, 45)
    )
    # Subtle purple accent on top-right
    glow_draw.ellipse(
        [WIDTH - 420, 0, WIDTH + 80, 420],
        fill=(139, 92, 246, 35)
    )
    # Subtle cyan-indigo accent on bottom-left
    glow_draw.ellipse(
        [-100, HEIGHT - 350, 400, HEIGHT + 100],
        fill=(59, 130, 246, 30)
    )
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(100))
    img = Image.alpha_composite(img, glow_layer)
    
    # 3. Outer aesthetic frame border (clean, sleek 1px rounded border)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle(
        [24, 24, WIDTH - 24, HEIGHT - 24],
        radius=24,
        outline=(255, 255, 255, 18),
        width=1
    )
    draw.rounded_rectangle(
        [25, 25, WIDTH - 25, HEIGHT - 25],
        radius=23,
        outline=(88, 101, 242, 28),
        width=1
    )

    # 4. Fonts setup
    font_main_bold = "C:/Windows/Fonts/segoeuib.ttf"
    font_kr_bold = "C:/Windows/Fonts/malgunbd.ttf"
    
    font_badge = ImageFont.truetype(font_main_bold, 14)
    font_title = ImageFont.truetype(font_main_bold, 114)
    font_sub = ImageFont.truetype(font_kr_bold, 26)
    font_domain = ImageFont.truetype(font_main_bold, 18)
    font_footer_kr = ImageFont.truetype(font_kr_bold, 16)

    # 5. Top Pill Badge: "DISCORD WEB PARTY GAMES"
    badge_text = "DISCORD WEB PARTY GAMES"
    bbox_b = font_badge.getbbox(badge_text)
    bw = bbox_b[2] - bbox_b[0]
    bh = bbox_b[3] - bbox_b[1]
    
    badge_w = bw + 64
    badge_h = 38
    bx = (WIDTH - badge_w) // 2
    by = 92
    
    # Badge backdrop (dark solid glass with subtle blurple border)
    draw.rounded_rectangle(
        [bx, by, bx + badge_w, by + badge_h],
        radius=19,
        fill=(20, 25, 40, 220),
        outline=(99, 102, 241, 100),
        width=1
    )
    # Glowing emerald dot (Active / Live status)
    dot_x = bx + 22
    dot_y = by + badge_h // 2
    draw.ellipse([dot_x - 4, dot_y - 4, dot_x + 4, dot_y + 4], fill=(52, 211, 153, 255))
    draw.ellipse([dot_x - 6, dot_y - 6, dot_x + 6, dot_y + 6], outline=(52, 211, 153, 90), width=1)
    
    # Badge text
    draw.text((dot_x + 14, by + (badge_h - bh) // 2 - 2), badge_text, font=font_badge, fill=(199, 210, 254, 255))

    # 6. Brand Title: "Discord Party"
    text1 = "Discord"
    text2 = "Party"
    gap = 26
    
    bb1 = font_title.getbbox(text1)
    w1 = bb1[2] - bb1[0]
    h1 = bb1[3] - bb1[1]
    
    bb2 = font_title.getbbox(text2)
    w2 = bb2[2] - bb2[0]
    h2 = bb2[3] - bb2[1]
    
    total_w = w1 + gap + w2
    title_x = (WIDTH - total_w) // 2
    title_y = 170
    
    # Soft drop shadow behind letters for razor sharp legibility
    shadow_layer = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow_layer)
    sdraw.text((title_x, title_y + 5), text1, font=font_title, fill=(0, 0, 0, 180))
    sdraw.text((title_x + w1 + gap, title_y + 5), text2, font=font_title, fill=(0, 0, 0, 180))
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(10))
    img = Image.alpha_composite(img, shadow_layer)
    draw = ImageDraw.Draw(img)

    # Draw "Discord" in crisp, brilliant white
    draw.text((title_x, title_y), text1, font=font_title, fill=(255, 255, 255, 255))
    
    # Draw "Party" with ultra-smooth vibrant gradient (Discord Blurple #5865F2 -> Lavender #A78BFA -> Soft Fuchsia #F472B6)
    pad = 20
    party_w = w2 + pad * 2
    party_h = h2 + pad * 2 + 20
    party_mask = Image.new('RGBA', (party_w, party_h), (0, 0, 0, 0))
    party_draw = ImageDraw.Draw(party_mask)
    party_draw.text((pad, pad), text2, font=font_title, fill=(255, 255, 255, 255))
    
    grad_img = Image.new('RGBA', (party_w, party_h), (0, 0, 0, 0))
    c1 = (99, 102, 241)   # #6366F1
    c2 = (168, 85, 247)  # #A855F7
    c3 = (244, 114, 182) # #F472B6
    
    for px in range(party_w):
        t = px / max(1, party_w - 1)
        if t < 0.5:
            lt = t / 0.5
            r = int(c1[0] + (c2[0] - c1[0]) * lt)
            g = int(c1[1] + (c2[1] - c1[1]) * lt)
            b = int(c1[2] + (c2[2] - c1[2]) * lt)
        else:
            lt = (t - 0.5) / 0.5
            r = int(c2[0] + (c3[0] - c2[0]) * lt)
            g = int(c2[1] + (c3[1] - c2[1]) * lt)
            b = int(c2[2] + (c3[2] - c2[2]) * lt)
        for py in range(party_h):
            grad_img.putpixel((px, py), (r, g, b, 255))
            
    _, _, _, a_ch = party_mask.split()
    grad_img.putalpha(a_ch)
    img.paste(grad_img, (title_x + w1 + gap - pad, title_y - pad), grad_img)
    draw = ImageDraw.Draw(img)

    # 7. Korean Subtitle (clean, crisp, elegant)
    sub_text = "친구들과 링크 하나로 바로 즐기는 실시간 웹 파티게임 플랫폼"
    sub_bb = font_sub.getbbox(sub_text)
    sub_w = sub_bb[2] - sub_bb[0]
    sub_x = (WIDTH - sub_w) // 2
    sub_y = 336
    draw.text((sub_x, sub_y), sub_text, font=font_sub, fill=(203, 213, 225, 255))

    # 8. Bottom bar with pill styling
    bot_w = 680
    bot_h = 54
    bot_x = (WIDTH - bot_w) // 2
    bot_y = 438
    
    # Frosted glass background
    pill_bg = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    pdraw = ImageDraw.Draw(pill_bg)
    pdraw.rounded_rectangle(
        [bot_x, bot_y, bot_x + bot_w, bot_y + bot_h],
        radius=27,
        fill=(20, 25, 40, 200),
        outline=(255, 255, 255, 28),
        width=1
    )
    img = Image.alpha_composite(img, pill_bg)
    draw = ImageDraw.Draw(img)
    
    # Items inside pill
    dom_text = "discordparty.com"
    item1_text = "무설치 원클릭 플레이"
    item2_text = "22종 파티게임"
    dot = "•"
    
    dom_bb = font_domain.getbbox(dom_text)
    dw = dom_bb[2] - dom_bb[0]
    
    i1_bb = font_footer_kr.getbbox(item1_text)
    i1w = i1_bb[2] - i1_bb[0]
    
    i2_bb = font_footer_kr.getbbox(item2_text)
    i2w = i2_bb[2] - i2_bb[0]
    
    dot_bb = font_footer_kr.getbbox(dot)
    dotw = dot_bb[2] - dot_bb[0]
    
    spacing = 18
    content_w = dw + spacing + dotw + spacing + i1w + spacing + dotw + spacing + i2w
    cx = bot_x + (bot_w - content_w) // 2
    cy_offset = bot_y + 16
    
    # Domain
    draw.text((cx, cy_offset - 1), dom_text, font=font_domain, fill=(248, 250, 252, 255))
    cx += dw + spacing
    
    # Dot 1
    draw.text((cx, cy_offset), dot, font=font_footer_kr, fill=(100, 116, 139, 255))
    cx += dotw + spacing
    
    # Item 1
    draw.text((cx, cy_offset), item1_text, font=font_footer_kr, fill=(148, 163, 184, 255))
    cx += i1w + spacing
    
    # Dot 2
    draw.text((cx, cy_offset), dot, font=font_footer_kr, fill=(100, 116, 139, 255))
    cx += dotw + spacing
    
    # Item 2
    draw.text((cx, cy_offset), item2_text, font=font_footer_kr, fill=(148, 163, 184, 255))

    # Convert to RGB and save
    final_img = img.convert('RGB')
    final_img.save("c:/Users/user/Desktop/discord party/client/public/og-image.png", quality=95, optimize=True)
    final_img.save("c:/Users/user/Desktop/discord party/client/public/og-image-v2.png", quality=95, optimize=True)
    print("Clean banner og-image.png generated successfully without grid lines!")

if __name__ == "__main__":
    create_banner()
