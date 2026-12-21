"""Re-export the exact social image and favicon using local Chromium and Pillow."""
import asyncio
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        await page.goto((ROOT / "scripts/og-preview.html").as_uri())
        await page.evaluate("document.fonts.ready")
        loaded = await page.evaluate("document.fonts.check('800 88px \"Plus Jakarta Sans\"')")
        if not loaded:
            raise RuntimeError("Brand font did not load; refusing to export a fallback font.")
        with TemporaryDirectory(prefix="lurddesk-social-") as temporary:
            screenshot = Path(temporary) / "preview.png"
            await page.screenshot(path=str(screenshot))
            with Image.open(screenshot) as image:
                image.convert("RGB").save(ROOT / "public/og-preview.png", optimize=True)
            await page.set_viewport_size({"width": 256, "height": 256})
            svg = (ROOT / "public/favicon.svg").read_text()
            await page.set_content('<html><body style="margin:0">' + svg.replace('width="160" height="160"', 'width="256" height="256"') + '</body></html>')
            icon = Path(temporary) / "favicon.png"
            await page.screenshot(path=str(icon), omit_background=True)
            with Image.open(icon) as image:
                image.save(ROOT / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
        await browser.close()
    with Image.open(ROOT / "public/og-preview.png") as image:
        print(f"Social preview: {image.size}, {image.mode}, {(ROOT / 'public/og-preview.png').stat().st_size:,} bytes")


if __name__ == "__main__":
    asyncio.run(main())